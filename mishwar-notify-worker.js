/**
 * Mishwar notifications Worker
 * Author: built for Ahmed Salah (Mishwar project)
 *
 * Endpoints
 *   GET  /                 -> health + number of stored subscriptions
 *   GET  /health           -> same
 *   GET  /vapid-public     -> { publicKey, subject } for pushManager.subscribe
 *   POST /subscribe        -> save a Web Push subscription; body { endpoint, keys, role, uid }
 *                             role "admin" (default) or "rider" (rider needs uid)
 *   POST /notify           -> send an alert; body { kind, to, uid, ... }
 *                             kind "paywait"     -> admins only (Vodafone Cash waiting for confirmation)
 *                             kind "riderorder"  -> the one rider whose uid matches
 *                             to "admins" (default) or "rider"
 *   POST /unsubscribe      -> remove one subscription by endpoint
 *
 * Auth: header "X-Mishwar-Token: <token>" or "Authorization: Bearer <token>".
 * Secrets: ADMIN_TOKEN, VAPID_PRIVATE_JWK (both set in the dashboard, never in code).
 * Storage: KV binding SUBS (namespace mishwar-push-subs).
 */

const ADMIN_URL = 'https://ahmedelsherif0635-hue.github.io/Mishwar-v3/#/admin';
/* إيميل الأدمن الوحيد - بيستخدم للتحقق من اشتراك إشعارات الأدمن (H4) */
const ADMIN_EMAIL = 'ahmedelsherif0635@gmail.com';
const RIDER_URL = 'https://ahmedelsherif0635-hue.github.io/Mishwar-v3/#/rider';
const DEFAULT_ADMIN_URL = ADMIN_URL;
const SITE_ORIGIN = 'https://ahmedelsherif0635-hue.github.io';
const ALLOWED_ORIGINS = [
  'https://ahmedelsherif0635-hue.github.io',
  'http://localhost:8080',
  'http://localhost:5500',
  'http://127.0.0.1:5500',
];
const SUB_PREFIX = 'sub:';
const FIREBASE_PROJECT = 'mishwar-70598';
const FIREBASE_ISS = 'https://securetoken.google.com/' + FIREBASE_PROJECT;
const JWKS_URL = 'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com';
// The admin Telegram chat. The TELEGRAM_CHAT_ID secret overrides this.
const DEFAULT_TELEGRAM_CHAT = '6552303083';
const MAX_SUBS = 500;                 /* السقف الكلي للاشتراكات (صحة الخدمة) */
const MAX_SUBS_PER_UID = 10;          /* سقف كل مستخدم لوحده - كان السقف عام */
const SUBIDX_PREFIX = 'subidx:';      /* فهرس: subidx:<uid>:<subId> عشان نقرا اشتراكات مستخدم واحد بس */

const EXPAND_AFTER_MS = 60 * 1000; /* بعد دقيقة من غير قبول: وسّع لكل المناديب */
const ALERT_AFTER_MS = 120 * 1000; /* بعد دقيقتين: نبّه الأدمن */
const EXPAND_MAX_RIDERS = 20; /* سقف عدد المناديب في offeredTo */

/* كل الأوردرات اللي لسه محدش قبلها */
/* فحص تكرار رقم عملية فودافون كاش: بيدور على أوردر تاني مؤكد بنفس الرقم.
   بيرجع آي دي الأوردر التاني أو '' لو مفيش. */
async function fsFindConfirmedTxn(env, token, txn, selfId) {
  if (!txn) return '';
  let res;
  try {
    res = await fetch(FS_BASE + ':runQuery', {
      method: 'POST',
      headers: { authorization: 'Bearer ' + token, 'content-type': 'application/json' },
      body: JSON.stringify({
        structuredQuery: {
          from: [{ collectionId: 'orders' }],
          where: {
            compositeFilter: {
              op: 'AND',
              filters: [
                { fieldFilter: { field: { fieldPath: 'payTxn' }, op: 'EQUAL', value: { stringValue: String(txn) } } },
                { fieldFilter: { field: { fieldPath: 'paymentStatus' }, op: 'EQUAL', value: { stringValue: 'confirmed' } } },
              ],
            },
          },
          limit: 5,
        },
      }),
    });
  } catch {
    return '';
  }
  if (!res.ok) return '';
  let rows = [];
  try {
    rows = await res.json();
  } catch {
    return '';
  }
  for (const r of rows || []) {
    if (!r || !r.document) continue;
    const id = String(r.document.name || '').split('/').pop();
    if (id && id !== selfId) return id;
  }
  return '';
}

async function fsOpenOrders(env, token) {
  const res = await fetch(FS_BASE + ':runQuery', {
    method: 'POST',
    headers: { authorization: 'Bearer ' + token, 'content-type': 'application/json' },
    body: JSON.stringify({
      structuredQuery: {
        from: [{ collectionId: 'orders' }],
        where: {
          compositeFilter: {
            op: 'AND',
            filters: [
              {
                fieldFilter: {
                  field: { fieldPath: 'status' },
                  op: 'IN',
                  value: { arrayValue: { values: [{ stringValue: 'offered' }, { stringValue: 'waiting' }] } },
                },
              },
            ],
          },
        },
        limit: 200, /* رفعنا السقف من 50: الأوردرات المفتوحة ممكن تعدّي 50 */
      },
    }),
  });
  if (!res.ok) return [];
  let rows = [];
  try {
    rows = await res.json();
  } catch {
    return [];
  }
  return (rows || [])
    .filter((r) => r && r.document)
    .map((r) => {
      const name = String(r.document.name || '');
      return { id: name.split('/').pop(), o: fsFields(r.document.fields || {}) };
    })
    .filter((x) => x.id && !x.o.riderId);
}

/* المناديب المعتمدين الأونلاين (من rider_pool) */
async function fsPoolApproved(env, token) {
  const res = await fetch(FS_BASE + '/rider_pool?pageSize=300', {
    headers: { authorization: 'Bearer ' + token },
  });
  if (!res.ok) return [];
  let j = {};
  try {
    j = await res.json();
  } catch {
    return [];
  }
  return (j.documents || [])
    .map((d) => {
      const name = String(d.name || '');
      return { uid: name.split('/').pop(), x: fsFields(d.fields || {}) };
    })
    .filter((r) => r.uid && r.x.approved === true);
}

/* ------------------------------------------------------------------ حماية التجارب
   طلب أحمد (26 ديسمبر): أي أوردر أو حساب تجريبي ما يوصلش لأحمد أي إشعار خالص.
   القائمة محفوظة في KV تحت testuid:<uid> (العميل التجريبي والمناديب التجريبيين).
   الفحص محدود: بيوقف الإشعار بس، ومش بيفتح أي صلاحية ولا بيغيّر أي بيانات. */
async function isTestUid(env, uid) {
  const v = String(uid || '');
  if (!v) return false;
  try {
    return (await env.SUBS.get('testuid:' + v)) === '1';
  } catch {
    return false;
  }
}

/* المسافة بالكيلومتر بين نقطتين - عشان اختيار أقرب مناديب (M9). */
function kmBetween(aLat, aLng, bLat, bLng) {
  const r = Math.PI / 180;
  const dLat = (bLat - aLat) * r;
  const dLng = (bLng - aLng) * r;
  const s = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(aLat * r) * Math.cos(bLat * r) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  return 6371 * 2 * Math.asin(Math.min(1, Math.sqrt(s)));
}

/* وقت بيفهم كل الأشكال: رقم، أو نص ISO (اللي يرجع من REST لـtimestamp)، أو {seconds}. */
function tsMs(v) {
  if (v == null) return 0;
  if (typeof v === 'number') return v > 0 ? v : 0;
  if (typeof v === 'string') {
    const n = Number(v);
    if (Number.isFinite(n) && n > 0) return n;
    const p = Date.parse(v);
    return Number.isFinite(p) ? p : 0;
  }
  if (typeof v === 'object') {
    const s = Number(v.seconds != null ? v.seconds : v._seconds);
    if (Number.isFinite(s) && s > 0) return s * 1000;
  }
  return 0;
}

/* إشعار المندوب الجديد بعد التوسيع: يروح للمندوب نفسه بس - بوش لحسابه،
   وتليجرام على شات المندوب لو مربوط. ممنوع يروح لشات الأدمن نهائيًا. */
async function notifyNewRider(env, orderId, o, uid, idToken) {
  const target = { audience: 'rider', uid: uid };
  if ((await isTestUid(env, uid)) || (await isTestUid(env, o.customerId))) return { push: 0, telegram: 'skipped_test' };
  const note = composeFromOrder('riderorder', o, target, orderId);
  const payload = JSON.stringify({
    title: note.title,
    body: note.body,
    url: note.url,
    kind: 'riderorder',
    orderId: orderId,
    amount: note.amount,
    txn: '',
    sender: '',
    at: Date.now(),
  });
  const subs = (await listSubs(env)).filter((rec) => matchesTarget(rec, target));
  let sent = 0;
  for (const rec of subs) {
    try {
      const r = await pushTo(rec, payload, env);
      if (r.ok) sent++;
    } catch {
      /* ignore one bad subscription */
    }
  }
  let telegram = 'skipped';
  if (riderBotToken(env)) telegram = await riderOrderTelegram(env, o, orderId, target, idToken);
  return { push: sent, telegram: telegram };
}

async function cronSweep(env) {
  const auth = await opsAuth(env);
  if (!auth || !auth.ok) return { ok: false, reason: 'ops_auth' };
  const token = auth.token;

  const orders = await fsOpenOrders(env, token);
  if (!orders.length) return { ok: true, checked: 0 };

  const pool = await fsPoolApproved(env, token);
  const approved = pool.map((r) => r.uid);
  const now = Date.now();
  let expanded = 0;
  let alerted = 0;

  for (const it of orders) {
    const o = it.o;
    /* أوردر تابع لحساب تجريبي: الوركر ما يبعتش عنه أي إشعار ولا يعدّله. */
    if (await isTestUid(env, o.customerId)) continue;
    const offered = Array.isArray(o.offeredTo) ? o.offeredTo : [];
    const declined = Array.isArray(o.declined) ? o.declined : [];
    /* التوسيع بيتحسب من آخر عرض (offeredAt)، والتنبيه بيتحسب من وقت إنشاء الأوردر
       (createdAt) عشان يوصل بعد دقيقتين من الإنشاء فعلاً، مش بعد ما التوسيع يجدّد offeredAt. */
    const offAt = Number(o.offeredAt || 0) || tsMs(o.createdAt);
    const createdMs = tsMs(o.createdAt) || offAt;

    /* 1) التوسيع: بعد 60 ثانية، لكل المناديب المعتمدين اللي لسه متعرضش عليهم */
    if (now - offAt > EXPAND_AFTER_MS && offered.length < approved.length) {
      const next = offered.slice();
      for (const uid of approved) {
        if (next.length >= EXPAND_MAX_RIDERS) break;
        if (next.indexOf(uid) >= 0) continue;
        if (declined.indexOf(uid) >= 0) continue;
        next.push(uid);
      }
      if (next.length > offered.length) {
        const fields = { status: 'offered', offeredTo: next, offeredAt: now };
        const w = await fsCommit(env, token, [
          {
            update: {
              name: 'projects/mishwar-70598/databases/(default)/documents/orders/' + it.id,
              fields: toFsFields(fields),
            },
            updateMask: { fieldPaths: ['status', 'offeredTo', 'offeredAt'] },
          },
        ]);
        if (w && w.ok) {
          expanded++;
          for (const uid of next) if (offered.indexOf(uid) < 0) await notifyNewRider(env, it.id, o, uid, token);
        }
      }
      continue;
    }

    /* 2) تنبيه الأدمن: عدّى دقيقتين ولسه محدش قبل */
    if (now - createdMs > ALERT_AFTER_MS && !o.adminAlertAt) {
      /* طلب أحمد (26 ديسمبر): التنبيه يبقى فيه تفاصيل الأوردر عشان يقدر يكلم أي مندوب. */
      const chat = tgChat(env);
      const itemsTxt = (Array.isArray(o.items) ? o.items : [])
        .slice(0, 3)
        .map(function (x) {
          const n = String((x && (x.name || x.title)) || '').trim();
          const q = Number((x && (x.qty || x.quantity)) || 1) || 1;
          return (n ? q + '× ' + n : '');
        })
        .filter(Boolean)
        .join('، ');
      const more = (Array.isArray(o.items) ? o.items : []).length > 3 ? ' وغيرهم' : '';
      try {
        await tgCall(env, 'sendMessage', {
          chat_id: chat,
          text:
            '⚠️ أوردر مستني مندوب أكتر من دقيقتين\n#' +
            String(it.id).slice(-5) +
            ' · ' +
            String(o.shopName || '') +
            (itemsTxt ? '\n' + itemsTxt + more : '') +
            '\n' +
            String(o.address || '') +
            (o.phone ? ' · ' + String(o.phone) : '') +
            '\nالإجمالي ' +
            (Number(o.total) || 0) +
            ' + رسوم ' +
            (Number(o.appFee) || 0) +
            ' · ' +
            String(o.payMethod || ''),
        });
      } catch {
        /* ignore */
      }
      await fsCommit(env, token, [
        {
          update: {
            name: 'projects/mishwar-70598/databases/(default)/documents/orders/' + it.id,
            fields: toFsFields({ adminAlertAt: now }),
          },
          updateMask: { fieldPaths: ['adminAlertAt'] },
        },
      ]);
      alerted++;
    }
  }

  return { ok: true, checked: orders.length, expanded: expanded, alerted: alerted };
}


export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const cors = corsHeaders(request);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: cors });
    }

    try {
      if (url.pathname === '/' || url.pathname === '/health') {
        const subs = await listSubs(env);
        return json(
          {
            ok: true,
            service: 'mishwar-notify',
            subscriptions: subs.length,
            vapidPublicKey: await publicKey(env),
            telegram: Boolean(env.TELEGRAM_BOT_TOKEN && (env.TELEGRAM_CHAT_ID || DEFAULT_TELEGRAM_CHAT)),
          },
          200,
          cors
        );
      }

      if (url.pathname === '/vapid-public') {
        return json({ publicKey: await publicKey(env), subject: subject(env) }, 200, cors);
      }

      if (url.pathname === '/subscribe') {
        if (request.method !== 'POST') return methodNotAllowed(cors);
        if (!authorized(request, env)) return json({ ok: false, error: 'unauthorized' }, 401, cors);

        const body = await readJson(request);
        if (!body) return json({ ok: false, error: 'invalid_json' }, 400, cors);

        const sub = normalizeSubscription(body);
        if (!sub) return json({ ok: false, error: 'invalid_subscription' }, 400, cors);

        let who = normalizeWho(body);
        if (!who) return json({ ok: false, error: 'invalid_target' }, 400, cors);
        if (who.role === 'rider') {
          const rider = await callerFromRequest(request);
          if (!rider) return json({ ok: false, error: 'unauthorized', reason: 'id_token_required' }, 401, cors);
          who = { role: 'rider', uid: rider.uid };
        } else {
          /* H4: اشتراك الأدمن مابقاش يكفيه هيدر الموقع - لازم توكن فايربيز
             لإيميل أحمد نفسه، عشان محدش يزوّر Origin ويسجّل جهازه كأدمن. */
          const adm = await callerFromRequest(request);
          if (!adm || String(adm.email || '').toLowerCase() !== ADMIN_EMAIL || adm.email_verified !== true) {
            return json({ ok: false, error: 'unauthorized', reason: 'admin_id_token_required' }, 401, cors);
          }
          who = { role: 'admin', uid: adm.uid };
        }

        const id = await subId(sub.endpoint);
        const key = SUB_PREFIX + id;
        const known = await env.SUBS.get(key);
        if (!known) {
          const rl = await rateLimit(env, 'subscribe', 10, who.uid);
          if (!rl.ok) return json({ ok: false, error: 'rate_limited', limit: rl.limit, window: '1h' }, 429, cors);
        }
        const existing = await listSubs(env);
        if (!known && existing.length >= MAX_SUBS) {
          return json({ ok: false, error: 'too_many_subscriptions' }, 507, cors);
        }
        /* سقف لكل مستخدم لوحده بدل السقف العام */
        if (!known) {
          const mine = await listSubsFor(env, who.uid);
          if (mine.length >= MAX_SUBS_PER_UID) {
            return json({ ok: false, error: 'too_many_subscriptions', limit: MAX_SUBS_PER_UID }, 507, cors);
          }
        }

        const record = {
          endpoint: sub.endpoint,
          p256dh: sub.p256dh,
          auth: sub.auth,
          role: who.role,
          uid: who.uid,
          ua: (request.headers.get('user-agent') || '').slice(0, 180),
          createdAt: known ? JSON.parse(known).createdAt : new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        await env.SUBS.put(key, JSON.stringify(record));
        if (who.uid) await env.SUBS.put(SUBIDX_PREFIX + who.uid + ':' + id, '1');

        return json({ ok: true, id, created: !known, total: (await listSubs(env)).length }, 200, cors);
      }

      if (url.pathname === '/notify') {
        if (request.method !== 'POST') return methodNotAllowed(cors);
        const caller = await callerFromRequest(request);
        if (!caller) return json({ ok: false, error: 'unauthorized', reason: 'id_token_required' }, 401, cors);
        const idToken = bearerToken(request);

        const body = await readJson(request);
        if (!body) return json({ ok: false, error: 'invalid_json' }, 400, cors);

        const kind = typeof body.kind === 'string' ? body.kind.trim().slice(0, 40) : '';
        const orderId = typeof body.orderId === 'string' ? body.orderId.trim().slice(0, 80) : '';
        if (!orderId) return json({ ok: false, error: 'invalid_order' }, 400, cors);
        if (kind !== 'paywait' && kind !== 'riderorder') return json({ ok: false, error: 'invalid_kind' }, 400, cors);

        const target = normalizeTarget(body);
        if (!target) return json({ ok: false, error: 'invalid_target' }, 400, cors);

        /* الحد لكل مستخدم لوحده (M8) - والأدمن له سقف أعلى لأنه بيأكد دفعات كتير */
        const isAdminCaller = String(caller.email || '').toLowerCase() === ADMIN_EMAIL;
        const rl = await rateLimit(env, 'notify', isAdminCaller ? 300 : 30, caller.uid);
        if (!rl.ok) return json({ ok: false, error: 'rate_limited', limit: rl.limit, window: '1h' }, 429, cors);

        /* The order document is the only source of truth for every value in the
           notification. The request body carries nothing but the order id, the
           event kind and the audience. */
        const fetched = await fsGetOrder(env, orderId, idToken);
        if (!fetched.ok) {
          const code = fetched.reason === 'order_not_found' ? 404 : fetched.reason === 'order_forbidden' ? 403 : 502;
          return json({ ok: false, error: fetched.reason }, code, cors);
        }
        const order = fetched.order;
        /* حساب تجريبي (عميل أو مندوب): مفيش أي إرسال خالص، بنرجع رد واضح بس. */
        if ((await isTestUid(env, order.customerId)) || (target.audience === 'rider' && (await isTestUid(env, target.uid)))) {
          return json({ ok: true, skipped: 'test', kind: kind, audience: target.audience, orderId: orderId }, 200, cors);
        }
        const eligible = orderEligible(kind, order, target);
        if (!eligible.ok) return json({ ok: false, error: eligible.reason }, 409, cors);

        const note = composeFromOrder(kind, order, target, orderId);
        /* بنقرا اشتراكات صاحب الإشعار بس (فهرس) بدل كل الاشتراكات */
        const subs = (await listSubsFor(env, target.uid)).filter((rec) => matchesTarget(rec, target));
        const payload = JSON.stringify({
          title: note.title,
          body: note.body,
          url: note.url,
          kind,
          orderId,
          amount: note.amount,
          txn: order.payTxn || '',
          sender: order.paySender || '',
          at: Date.now(),
        });

        let sent = 0;
        let failed = 0;
        let removed = 0;
        const errors = [];

        for (const rec of subs) {
          try {
            const result = await pushTo(rec, payload, env);
            if (result.ok) {
              sent++;
            } else {
              failed++;
              if (result.gone) {
                await env.SUBS.delete(SUB_PREFIX + (await subId(rec.endpoint)));
                removed++;
              } else if (errors.length < 5) {
                errors.push({ id: await subId(rec.endpoint), status: result.status, error: result.error });
              }
            }
          } catch (err) {
            failed++;
            if (errors.length < 5) errors.push({ error: String(err && err.message ? err.message : err) });
          }
        }

        let telegram = 'skipped';
        if (target.audience === 'admins') {
          telegram = kind === 'paywait' ? await telegramPaywait(env, order, orderId) : await telegramSend(env, note);
        } else if (target.audience === 'rider') {
          telegram = await riderOrderTelegram(env, order, orderId, target, idToken);
        }

        return json(
          {
            ok: true,
            kind,
            audience: target.audience,
            orderId,
            total: subs.length,
            sent,
            failed,
            removed,
            telegram,
            errors,
          },
          200,
          cors
        );
      }

      if (url.pathname === '/notify-account') {
        if (request.method !== 'POST') return methodNotAllowed(cors);
        const caller = await callerFromRequest(request);
        if (!caller) return json({ ok: false, error: 'unauthorized', reason: 'id_token_required' }, 401, cors);
        const idToken = bearerToken(request);
        const body = await readJson(request);
        if (!body) return json({ ok: false, error: 'invalid_json' }, 400, cors);
        const uid = typeof body.uid === 'string' ? body.uid.trim().slice(0, 120) : '';
        if (!uid) return json({ ok: false, error: 'invalid_uid' }, 400, cors);
        /* CHANGED: أي مستخدم مسجل كان يقدر ينبّه الأدمن باسم أي مندوب. دلوقتي
           الطلب لازم يكون من صاحب الحساب نفسه. */
        if (caller.uid !== uid) return json({ ok: false, error: 'forbidden' }, 403, cors);
        const rl = await rateLimit(env, 'notify', 30, caller.uid);
        if (!rl.ok) return json({ ok: false, error: 'rate_limited', limit: rl.limit, window: '1h' }, 429, cors);

        /* The rider documents are the source of truth; the body only names them. */
        const ops = await opsAuth(env);
        if (!ops.ok) return json({ ok: false, error: 'ops_unavailable', reason: ops.reason }, 502, cors);
        const rec = await fsGetRider(env, uid, ops.token);
        if (!rec.ok) {
          const code = rec.reason === 'not_found' ? 404 : rec.reason === 'forbidden' ? 403 : 502;
          return json({ ok: false, error: rec.reason }, code, cors);
        }
        const rider = rec.rider;
        if (rider.approved === true) return json({ ok: true, skipped: 'already_approved' }, 200, cors);

        /* FIX (باج من المراجعة): كان بيقرا riders_private بتوكن ops والقواعد بتمنعه،
           فالإشعار كان بيطلع من غير اسم ولا رقم. بقى بياخد الاسم من riders نفسه
           (ops مسموح له يقراه) والرقم من users اللي بقى ops مسموح له يقراه كمان.
           ومفيش أي قراءة لبيانات الرقم القومي أو الصور. */
        const usr = await fsGetDoc(env, 'users/' + uid, ops.token);
        const name = String((rider && rider.name) || (usr.ok && usr.doc.name) || 'مندوب جديد');
        const phone = String((rider && rider.phone) || (usr.ok && usr.doc.phone) || '');
        const area = String((usr.ok && (usr.doc.district || usr.doc.area)) || rider.district || rider.area || '');
        const lines = ['🙋 حساب مندوب جديد مستني موافقتك', '', 'الاسم: ' + name];
        if (phone) lines.push('الموبايل: ' + phone);
        if (area) lines.push('المنطقة: ' + area);
        lines.push('', 'المندوب #' + uid.slice(-6));

        if (await isTestUid(env, uid)) return json({ ok: true, skipped: 'test' }, 200, cors);

        const note = {
          title: 'حساب مندوب جديد مستني موافقتك',
          body: [name, phone, area].filter(Boolean).join(' • '),
          url: ADMIN_URL,
        };
        const payload = JSON.stringify({ title: note.title, body: note.body, url: note.url, kind: 'newaccount', uid, at: Date.now() });
        const target = { audience: 'admins' };
        const subs = (await listSubsFor(env, target.uid)).filter((s) => matchesTarget(s, target));
        let sent = 0;
        for (const sub of subs) {
          try {
            const r = await pushTo(sub, payload, env);
            if (r.ok) sent++;
          } catch {
            /* ignore one bad subscription */
          }
        }
        const chat = tgChat(env);
        let telegram = 'not_configured';
        if (env.TELEGRAM_BOT_TOKEN && chat) {
          const res = await tgCall(env, 'sendMessage', {
            chat_id: chat,
            text: lines.join('\n'),
            disable_web_page_preview: true,
            reply_markup: {
              inline_keyboard: [
                [
                  { text: '✅ موافقة', callback_data: 'rd:ok:' + uid },
                  { text: '❌ رفض', callback_data: 'rd:no:' + uid },
                ],
              ],
            },
          });
          telegram = res.ok ? 'sent' : 'error';
        }
        return json({ ok: true, kind: 'newaccount', uid, sent, total: subs.length, telegram }, 200, cors);
      }

      if (url.pathname === '/unsubscribe') {
        if (request.method !== 'POST') return methodNotAllowed(cors);
        /* إلغاء الاشتراك بقى محتاج توكن حقيقي: صاحب الجهاز نفسه أو الأدمن.
           قبل كده كان أي حد يعرف اللينك يسكّت إشعارات الأدمن. */
        const caller = await callerFromRequest(request);
        if (!caller) return json({ ok: false, error: 'unauthorized', reason: 'id_token_required' }, 401, cors);
        const body = await readJson(request);
        if (!body || typeof body.endpoint !== 'string' || !body.endpoint) {
          return json({ ok: false, error: 'invalid_subscription' }, 400, cors);
        }
        const id = await subId(body.endpoint);
        const raw = await env.SUBS.get(SUB_PREFIX + id);
        let owner = '';
        if (raw) {
          try {
            owner = String(JSON.parse(raw).uid || '');
          } catch {
            owner = '';
          }
        }
        const isAdmin = String(caller.email || '').toLowerCase() === ADMIN_EMAIL && caller.email_verified === true;
        if (!isAdmin && (!owner || owner !== caller.uid)) {
          return json({ ok: false, error: 'forbidden' }, 403, cors);
        }
        await env.SUBS.delete(SUB_PREFIX + id);
        if (owner) await env.SUBS.delete(SUBIDX_PREFIX + owner + ':' + id);
        return json({ ok: true, removed: 1 }, 200, cors);
      }

      if (url.pathname === '/tg-setup') {
        /* إعداد الويب هوك بيغيّر مسار إشعارات الأدمن - محتاج توكن أدمن حقيقي */
        const setAuth = await settingsAuth(request, env);
        if (!setAuth.ok) return json({ ok: false, error: 'unauthorized', reason: 'admin_required' }, 401, cors);
        if (!env.TELEGRAM_BOT_TOKEN) return json({ ok: false, error: 'no_bot_token' }, 500, cors);
        const secret = crypto.randomUUID().replace(/-/g, '');
        const hookUrl = new URL(request.url).origin + '/tg';
        const res = await fetch('https://api.telegram.org/bot' + env.TELEGRAM_BOT_TOKEN + '/setWebhook', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ url: hookUrl, secret_token: secret, allowed_updates: ['callback_query'] }),
        });
        let detail = null;
        try {
          detail = await res.json();
        } catch {
          detail = null;
        }
        if (!res.ok || !detail || detail.ok !== true) {
          return json({ ok: false, error: 'set_webhook_failed', detail }, 502, cors);
        }
        await env.SUBS.put('tg:secret', secret);
        return json({ ok: true, url: hookUrl }, 200, cors);
      }

      if (url.pathname === '/tg') {
        if (request.method !== 'POST') return methodNotAllowed(cors);
        /* إصلاح أمني (26 ديسمبر): كان لو 'tg:secret' مش متخزن في KV مفيش أي تحقق خالص،
           فأي حد يقدر يبعت callback مزيّف ويأكد دفع من غير فلوس. بقى fail closed:
           لو السيكرت مش موجود نرفض الطلب كله بدل ما نعدّيه. */
        const secret = await env.SUBS.get('tg:secret');
        if (!secret) return json({ ok: false, error: 'secret_not_configured' }, 403, cors);
        const got = request.headers.get('x-telegram-bot-api-secret-token') || '';
        if (got !== secret) return json({ ok: false, error: 'bad_secret' }, 403, cors);
        const update = await readJson(request);
        if (!update) return json({ ok: true, ignored: true }, 200, cors);
        if (update.callback_query) {
          const out = await handleCallback(env, update.callback_query);
          return json(out, 200, cors);
        }
        return json({ ok: true, ignored: true }, 200, cors);
      }

      if (url.pathname === '/rider-link') {
        if (request.method !== 'POST') return methodNotAllowed(cors);
        const caller = await callerFromRequest(request);
        if (!caller) return json({ ok: false, error: 'unauthorized', reason: 'id_token_required' }, 401, cors);
        if (!riderBotToken(env) || !riderBotName(env)) return json({ ok: false, error: 'rider_bot_not_ready' }, 503, cors);
        /* CHANGED: الحد بقى لكل مستخدم لوحده بدل ما يكون عالمي */
        const rl = await rateLimit(env, 'riderlink', 20, caller.uid);
        if (!rl.ok) return json({ ok: false, error: 'rate_limited', limit: rl.limit, window: '1h' }, 429, cors);
        const code = riderCode(6);
        await env.SUBS.put('tglink:' + code, JSON.stringify({ uid: caller.uid, at: Date.now() }), { expirationTtl: 900 });
        return json(
          { ok: true, code, bot: riderBotName(env), link: 'https://t.me/' + riderBotName(env) + '?start=' + code, expiresInMinutes: 15 },
          200,
          cors
        );
      }

      if (url.pathname === '/rider-status') {
        if (request.method !== 'POST') return methodNotAllowed(cors);
        const caller = await callerFromRequest(request);
        if (!caller) return json({ ok: false, error: 'unauthorized', reason: 'id_token_required' }, 401, cors);
        const chat = await riderChatId(env, caller.uid, bearerToken(request));
        return json(
          { ok: true, ready: !!(riderBotToken(env) && riderBotName(env)), linked: !!chat, bot: riderBotName(env) },
          200,
          cors
        );
      }

      if (url.pathname === '/tg-rider-setup') {
        const setAuth2 = await settingsAuth(request, env);
        if (!setAuth2.ok) return json({ ok: false, error: 'unauthorized', reason: 'admin_required' }, 401, cors);
        if (!riderBotToken(env)) return json({ ok: false, error: 'no_rider_bot_token' }, 503, cors);
        const secret = crypto.randomUUID().replace(/-/g, '');
        const hookUrl = new URL(request.url).origin + '/tg-rider';
        const res = await fetch('https://api.telegram.org/bot' + riderBotToken(env) + '/setWebhook', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ url: hookUrl, secret_token: secret, allowed_updates: ['message'] }),
        });
        let detail = null;
        try {
          detail = await res.json();
        } catch {
          detail = null;
        }
        if (!res.ok || !detail || detail.ok !== true) return json({ ok: false, error: 'set_webhook_failed', detail }, 502, cors);
        await env.SUBS.put('tgrider:secret', secret);
        return json({ ok: true, url: hookUrl }, 200, cors);
      }

      if (url.pathname === '/tg-rider') {
        if (request.method !== 'POST') return methodNotAllowed(cors);
        const secret = await env.SUBS.get('tgrider:secret');
        if (!secret) return json({ ok: false, error: 'not_setup' }, 403, cors);
        const got = request.headers.get('x-telegram-bot-api-secret-token') || '';
        if (got !== secret) return json({ ok: false, error: 'bad_secret' }, 403, cors);
        const update = await readJson(request);
        if (!update) return json({ ok: true, ignored: true }, 200, cors);
        const out = await handleRiderUpdate(env, update);
        return json(out, 200, cors);
      }

      return json({ ok: false, error: 'not_found' }, 404, cors);
    } catch (err) {
      return json({ ok: false, error: 'server_error', message: String(err && err.message ? err.message : err) }, 500, cors);
    }
  },

  /* إضافة (26 ديسمبر): توسيع عرض الأوردر بعد 60 ثانية + تنبيه الأدمن بعد دقيقتين.
     بيشتغل من cron trigger كل دقيقة، ومش بيلمس مسار الإشعارات الحالي. */
  async scheduled(event, env, ctx) {
    ctx.waitUntil(cronSweep(env));
  },
};

/* --------------------------------------------------- Firebase ID tokens */

let jwksCache = { keys: null, at: 0 };

async function firebaseKeys() {
  if (jwksCache.keys && Date.now() - jwksCache.at < 3600000) return jwksCache.keys;
  const res = await fetch(JWKS_URL);
  if (!res.ok) throw new Error('jwks ' + res.status);
  const body = await res.json();
  jwksCache = { keys: body.keys || [], at: Date.now() };
  return jwksCache.keys;
}

function bearerToken(request) {
  const raw = request.headers.get('authorization') || '';
  const m = raw.match(/^Bearer\s+(.+)$/i);
  return m ? m[1].trim() : '';
}

async function verifyFirebaseToken(token) {
  const parts = String(token || '').split('.');
  if (parts.length !== 3) return null;
  let header, payload;
  try {
    header = JSON.parse(new TextDecoder().decode(b64uDecode(parts[0])));
    payload = JSON.parse(new TextDecoder().decode(b64uDecode(parts[1])));
  } catch {
    return null;
  }
  if (header.alg !== 'RS256' || !header.kid) return null;
  const keys = await firebaseKeys();
  const jwk = keys.find((k) => k.kid === header.kid);
  if (!jwk) return null;
  const key = await crypto.subtle.importKey(
    'jwk',
    { kty: jwk.kty, n: jwk.n, e: jwk.e, alg: 'RS256', ext: true },
    { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
    false,
    ['verify']
  );
  const signed = new TextEncoder().encode(parts[0] + '.' + parts[1]);
  const ok = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, b64uDecode(parts[2]), signed);
  if (!ok) return null;
  const now = Math.floor(Date.now() / 1000);
  if (!payload.exp || payload.exp <= now) return null;
  if (payload.aud !== FIREBASE_PROJECT) return null;
  if (payload.iss !== FIREBASE_ISS) return null;
  if (!payload.sub) return null;
  return { uid: payload.sub, email: payload.email || '', email_verified: payload.email_verified === true };
}

async function callerFromRequest(request) {
  const token = bearerToken(request);
  if (!token) return null;
  try {
    return await verifyFirebaseToken(token);
  } catch {
    return null;
  }
}

/* ---------------------------------------------------------------- helpers */

function json(data, status, cors) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...cors },
  });
}

function methodNotAllowed(cors) {
  return json({ ok: false, error: 'method_not_allowed' }, 405, cors);
}

function corsHeaders(request) {
  const origin = request.headers.get('origin') || '';
  const allowed = ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0];
  return {
    'access-control-allow-origin': allowed,
    'access-control-allow-methods': 'GET, POST, OPTIONS',
    'access-control-allow-headers': 'content-type, x-mishwar-token, authorization',
    'access-control-max-age': '86400',
    vary: 'Origin',
  };
}

async function readJson(request) {
  try {
    const text = await request.text();
    if (!text) return null;
    return JSON.parse(text);
  } catch {
    return null;
  }
}

// A request is allowed when it comes from the Mishwar site (Origin/Referer)
// or when it carries the admin token. Either one is enough.
function fromMishwarSite(request) {
  const origin = request.headers.get('origin') || '';
  const referer = request.headers.get('referer') || '';
  return isMishwarUrl(origin) || isMishwarUrl(referer);
}

function isMishwarUrl(value) {
  if (!value) return false;
  return value === SITE_ORIGIN || value.indexOf(SITE_ORIGIN + '/') === 0;
}

function hasValidToken(request, env) {
  const expected = env.ADMIN_TOKEN;
  if (!expected) return false;
  const header = request.headers.get('x-mishwar-token') || '';
  const bearer = (request.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
  return constantTimeEqual(header, expected) || constantTimeEqual(bearer, expected);
}

function authorized(request, env) {
  return fromMishwarSite(request) || hasValidToken(request, env);
}

// Simple hourly rate limit kept in KV: 20 notifications, 10 new subscriptions.
/* الحد بقى لكل مستخدم لوحده (M8): مفتاح فيه الـuid، فمستخدم واحد مايقدرش
   يستنفد حصة كل المستخدمين. لو مفيش uid بيرجع للمفتاح العام القديم. */
async function rateLimit(env, name, limit, who) {
  const bucket = new Date().toISOString().slice(0, 13);
  const whoKey = String(who || '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 60);
  const key = 'rl:' + name + ':' + (whoKey || 'all') + ':' + bucket;
  const raw = await env.SUBS.get(key);
  const used = parseInt(raw || '0', 10) || 0;
  if (used >= limit) return { ok: false, used, limit };
  await env.SUBS.put(key, String(used + 1), { expirationTtl: 7200 });
  return { ok: true, used: used + 1, limit };
}

function constantTimeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  if (a.length !== b.length || a.length === 0) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

function normalizeSubscription(body) {
  const endpoint = typeof body.endpoint === 'string' ? body.endpoint.trim() : '';
  const keys = body.keys || {};
  const p256dh = typeof keys.p256dh === 'string' ? keys.p256dh.trim() : '';
  const auth = typeof keys.auth === 'string' ? keys.auth.trim() : '';
  if (!endpoint.startsWith('https://')) return null;
  if (!p256dh || !auth) return null;
  return { endpoint, p256dh, auth };
}

function normalizeOrder(body, env) {
  const str = (v, max) => (v === 0 || v ? String(v).slice(0, max || 200) : '');
  return {
    amount: str(body.amount, 40),
    orderId: str(body.orderId, 80),
    txn: str(body.txn, 60),
    sender: str(body.sender, 60),
    kind: str(body.kind, 40),
    shop: str(body.shop, 120),
    district: str(body.district, 120),
    title: str(body.title, 160),
    text: str(body.body, 500),
    at: str(body.at, 40) || new Date().toISOString(),
    url: typeof body.url === 'string' && body.url ? body.url : '',
  };
}

// Who is allowed to receive this alert.
// "rider" needs the rider's own uid; anything else means the admin devices.
function normalizeTarget(body) {
  const to = typeof body.to === 'string' ? body.to.trim() : '';
  const uid = typeof body.uid === 'string' ? body.uid.trim() : '';
  if (to === 'rider') {
    if (!uid || uid.length > 128) return null;
    return { audience: 'rider', uid };
  }
  return { audience: 'admins', uid: '' };
}

// Who is this subscription for. Old records have no role, so they stay admin.
function normalizeWho(body) {
  const role = typeof body.role === 'string' ? body.role.trim() : '';
  const uid = typeof body.uid === 'string' ? body.uid.trim() : '';
  if (role === 'rider') {
    if (!uid || uid.length > 128) return null;
    return { role: 'rider', uid };
  }
  return { role: 'admin', uid: '' };
}

function matchesTarget(rec, target) {
  const role = rec && rec.role === 'rider' ? 'rider' : 'admin';
  if (target.audience === 'rider') return role === 'rider' && rec.uid === target.uid;
  return role === 'admin';
}

// Title, body and tap-through link for each kind of alert.
function composeNotification(order, target) {
  const money = (v) => String(Math.round(Number(v) || 0));
  const short = order.orderId ? '#' + order.orderId.slice(-5) : '';
  if (order.kind === 'paywait') {
    const parts = [];
    if (order.amount) parts.push(money(order.amount) + ' ج.م');
    if (order.sender) parts.push('من ' + order.sender);
    if (order.txn) parts.push('عملية ' + order.txn);
    if (short) parts.push('طلب ' + short);
    return {
      title: 'دفعة فودافون كاش محتاجة تأكيدك',
      body: parts.join(' • ') || 'افتح لوحة الإدارة وأكّد الدفع',
      url: order.url || ADMIN_URL,
    };
  }
  if (order.kind === 'riderorder') {
    const parts = [];
    if (order.shop) parts.push(order.shop);
    if (order.district) parts.push(order.district);
    if (order.amount) parts.push('تحصيل ' + money(order.amount) + ' ج.م');
    if (short) parts.push('طلب ' + short);
    return {
      title: 'أوردر جديد متاح ليك',
      body: parts.join(' • ') || 'افتح التطبيق واقبل الأوردر',
      url: order.url || RIDER_URL,
    };
  }
  return {
    title: order.title || 'مشوار',
    body: order.text || buildText(order),
    url: order.url || (target.audience === 'rider' ? RIDER_URL : ADMIN_URL),
  };
}

// Telegram is the free backup channel for the admin. Silently skipped when the
// TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID secrets are not set.
async function telegramSend(env, note) {
  const token = env.TELEGRAM_BOT_TOKEN;
  const chat = env.TELEGRAM_CHAT_ID || DEFAULT_TELEGRAM_CHAT;
  if (!token || !chat) return 'not_configured';
  try {
    const res = await fetch('https://api.telegram.org/bot' + token + '/sendMessage', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        chat_id: chat,
        text: note.title + '\n' + note.body,
        disable_web_page_preview: true,
      }),
    });
    return res.ok ? 'sent' : 'error';
  } catch {
    return 'error';
  }
}

function buildText(order) {
  const parts = [];
  if (order.amount) parts.push(order.amount + ' ج.م');
  if (order.sender) parts.push(order.sender);
  if (order.txn) parts.push('عملية ' + order.txn);
  if (order.orderId) parts.push('طلب ' + order.orderId);
  return parts.join(' • ') || 'وصل طلب جديد';
}

async function subId(endpoint) {
  const data = new TextEncoder().encode(endpoint);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(digest)].slice(0, 16).map((b) => b.toString(16).padStart(2, '0')).join('');
}

async function listSubs(env) {
  const out = [];
  let cursor;
  do {
    const page = await env.SUBS.list({ prefix: SUB_PREFIX, cursor });
    for (const k of page.keys) {
      const raw = await env.SUBS.get(k.name);
      if (!raw) continue;
      try {
        out.push(JSON.parse(raw));
      } catch {
        /* skip corrupt entry */
      }
    }
    cursor = page.list_complete ? undefined : page.cursor;
  } while (cursor);
  return out;
}

/* اشتراكات مستخدم واحد بس - بدل ما نقرا كل الاشتراكات في كل إشعار */
async function listSubsFor(env, uid) {
  const out = [];
  const who = String(uid || '');
  if (!who) return out;
  let cursor;
  do {
    const page = await env.SUBS.list({ prefix: SUBIDX_PREFIX + who + ':', cursor });
    for (const k of page.keys) {
      const id = k.name.slice((SUBIDX_PREFIX + who + ':').length);
      const raw = await env.SUBS.get(SUB_PREFIX + id);
      if (!raw) continue;
      try {
        out.push(JSON.parse(raw));
      } catch {
        /* skip corrupt entry */
      }
    }
    cursor = page.list_complete ? undefined : page.cursor;
  } while (cursor);
  return out;
}

/* المسارات اللي بتغيّر إعدادات أو تشيل اشتراك: لازم ADMIN_TOKEN حقيقي أو توكن
   فايربيز لإيميل الأدمن - هيدر الموقع لوحده مابقاش يكفي. */
async function settingsAuth(request, env) {
  if (hasValidToken(request, env)) return { ok: true, via: 'admin_token' };
  const caller = await callerFromRequest(request);
  if (caller && String(caller.email || '').toLowerCase() === ADMIN_EMAIL && caller.email_verified === true) {
    return { ok: true, via: 'id_token', uid: caller.uid };
  }
  return { ok: false };
}

/* ------------------------------------------------------------- VAPID keys */

let cachedPublic = null;

async function privateJwk(env) {
  const raw = env.VAPID_PRIVATE_JWK;
  if (!raw) throw new Error('VAPID_PRIVATE_JWK secret is missing');
  return typeof raw === 'string' ? JSON.parse(raw) : raw;
}

async function publicKey(env) {
  if (cachedPublic) return cachedPublic;
  const jwk = await privateJwk(env);
  const pub = { kty: 'EC', crv: 'P-256', x: jwk.x, y: jwk.y, ext: true };
  const key = await crypto.subtle.importKey('jwk', pub, { name: 'ECDSA', namedCurve: 'P-256' }, true, ['verify']);
  const raw = new Uint8Array(await crypto.subtle.exportKey('raw', key));
  cachedPublic = b64u(raw);
  return cachedPublic;
}

function subject(env) {
  return env.VAPID_SUBJECT || 'mailto:ahmedelsherif0635@gmail.com';
}

async function vapidAuthorization(endpoint, env) {
  const aud = new URL(endpoint).origin;
  const header = { typ: 'JWT', alg: 'ES256' };
  const payload = {
    aud,
    exp: Math.floor(Date.now() / 1000) + 12 * 3600,
    sub: subject(env),
  };
  const encoder = new TextEncoder();
  const signingInput =
    b64u(encoder.encode(JSON.stringify(header))) + '.' + b64u(encoder.encode(JSON.stringify(payload)));
  const jwk = await privateJwk(env);
  const key = await crypto.subtle.importKey(
    'jwk',
    { kty: 'EC', crv: 'P-256', x: jwk.x, y: jwk.y, d: jwk.d, ext: true },
    { name: 'ECDSA', namedCurve: 'P-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, encoder.encode(signingInput));
  const jwt = signingInput + '.' + b64u(new Uint8Array(sig));
  return 'vapid t=' + jwt + ', k=' + (await publicKey(env));
}

/* ---------------------------------------------------------- Web Push send */

async function pushTo(record, payloadText, env) {
  const body = await encryptPayload(payloadText, record.p256dh, record.auth);
  const authorization = await vapidAuthorization(record.endpoint, env);
  const res = await fetch(record.endpoint, {
    method: 'POST',
    headers: {
      authorization,
      'content-encoding': 'aes128gcm',
      'content-type': 'application/octet-stream',
      ttl: '86400',
      urgency: 'high',
    },
    body,
  });
  if (res.ok) return { ok: true, status: res.status };
  const gone = res.status === 404 || res.status === 410;
  let text = '';
  try {
    text = (await res.text()).slice(0, 200);
  } catch {
    /* ignore */
  }
  return { ok: false, status: res.status, gone, error: text };
}

async function encryptPayload(payloadText, p256dhB64u, authB64u) {
  const uaPublic = b64uDecode(p256dhB64u);
  const authSecret = b64uDecode(authB64u);
  const encoder = new TextEncoder();

  const eph = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']);
  const asPublic = new Uint8Array(await crypto.subtle.exportKey('raw', eph.publicKey));
  const uaKey = await crypto.subtle.importKey(
    'raw',
    uaPublic,
    { name: 'ECDH', namedCurve: 'P-256' },
    false,
    []
  );
  const shared = new Uint8Array(await crypto.subtle.deriveBits({ name: 'ECDH', public: uaKey }, eph.privateKey, 256));

  const keyInfo = concat(encoder.encode('WebPush: info\u0000'), uaPublic, asPublic);
  const ikm = await hkdf(authSecret, shared, keyInfo, 32);

  const salt = crypto.getRandomValues(new Uint8Array(16));
  const cek = await hkdf(salt, ikm, encoder.encode('Content-Encoding: aes128gcm\u0000'), 16);
  const nonce = await hkdf(salt, ikm, encoder.encode('Content-Encoding: nonce\u0000'), 12);

  const plaintext = concat(encoder.encode(payloadText), new Uint8Array([2]));
  const aesKey = await crypto.subtle.importKey('raw', cek, 'AES-GCM', false, ['encrypt']);
  const cipher = new Uint8Array(
    await crypto.subtle.encrypt({ name: 'AES-GCM', iv: nonce, tagLength: 128 }, aesKey, plaintext)
  );

  const rs = new Uint8Array(4);
  new DataView(rs.buffer).setUint32(0, 4096);
  const header = concat(salt, rs, new Uint8Array([asPublic.length]), asPublic);
  return concat(header, cipher);
}

async function hkdf(salt, ikm, info, length) {
  const key = await crypto.subtle.importKey('raw', ikm, 'HKDF', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt, info }, key, length * 8);
  return new Uint8Array(bits);
}

function concat(...arrays) {
  let total = 0;
  for (const a of arrays) total += a.length;
  const out = new Uint8Array(total);
  let offset = 0;
  for (const a of arrays) {
    out.set(a, offset);
    offset += a.length;
  }
  return out;
}

function b64u(bytes) {
  const b = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  let bin = '';
  for (let i = 0; i < b.length; i++) bin += String.fromCharCode(b[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function b64uDecode(str) {
  const s = str.replace(/-/g, '+').replace(/_/g, '/');
  const pad = '='.repeat((4 - (s.length % 4)) % 4);
  const bin = atob(s + pad);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

/* ------------------------------------------------ Firestore (REST) helpers */

const FS_BASE = 'https://firestore.googleapis.com/v1/projects/mishwar-70598/databases/(default)/documents';

function fsVal(v) {
  if (v == null) return null;
  if ('stringValue' in v) return v.stringValue;
  if ('integerValue' in v) return Number(v.integerValue);
  if ('doubleValue' in v) return Number(v.doubleValue);
  if ('booleanValue' in v) return v.booleanValue;
  if ('timestampValue' in v) return v.timestampValue;
  if ('nullValue' in v) return null;
  if ('arrayValue' in v) return (v.arrayValue.values || []).map(fsVal);
  if ('mapValue' in v) return fsFields(v.mapValue.fields || {});
  return null;
}
function fsFields(fields) {
  const out = {};
  for (const k of Object.keys(fields || {})) out[k] = fsVal(fields[k]);
  return out;
}
function toFsValue(v) {
  if (v === null || v === undefined) return { nullValue: null };
  if (typeof v === 'string') return { stringValue: v };
  if (typeof v === 'boolean') return { booleanValue: v };
  if (typeof v === 'number') return Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v };
  if (Array.isArray(v)) return { arrayValue: { values: v.map(toFsValue) } };
  if (typeof v === 'object') return { mapValue: { fields: toFsFields(v) } };
  return { stringValue: String(v) };
}
function toFsFields(obj) {
  const out = {};
  for (const k of Object.keys(obj || {})) out[k] = toFsValue(obj[k]);
  return out;
}

async function fsGetOrder(env, orderId, idToken) {
  if (!idToken) return { ok: false, reason: 'id_token_required' };
  let res;
  try {
    res = await fetch(FS_BASE + '/orders/' + encodeURIComponent(orderId), {
      headers: { authorization: 'Bearer ' + idToken },
    });
  } catch {
    return { ok: false, reason: 'firestore_unreachable' };
  }
  if (res.status === 404) return { ok: false, reason: 'order_not_found' };
  if (res.status === 401 || res.status === 403) return { ok: false, reason: 'order_forbidden' };
  if (!res.ok) return { ok: false, reason: 'firestore_error', status: res.status };
  let j;
  try {
    j = await res.json();
  } catch {
    return { ok: false, reason: 'firestore_bad_json' };
  }
  return { ok: true, order: fsFields(j.fields || {}), name: j.name };
}

async function fsCommit(env, idToken, writes) {
  try {
    const res = await fetch(FS_BASE + ':commit', {
      method: 'POST',
      headers: { authorization: 'Bearer ' + idToken, 'content-type': 'application/json' },
      body: JSON.stringify({ writes }),
    });
    if (res.ok) return { ok: true };
    let text = '';
    try {
      text = (await res.text()).slice(0, 300);
    } catch {
      /* ignore */
    }
    return { ok: false, status: res.status, reason: 'commit_failed', detail: text };
  } catch {
    return { ok: false, reason: 'firestore_unreachable' };
  }
}

/* ------------------------------------------------- rider Telegram bot (v2) */

function riderBotToken(env) {
  return String(env.RIDER_BOT_TOKEN || '');
}

function riderBotName(env) {
  return String(env.RIDER_BOT_USERNAME || '').replace(/^@/, '').trim();
}

async function riderBotCall(env, method, body) {
  const token = riderBotToken(env);
  if (!token) return { ok: false, reason: 'no_rider_bot' };
  try {
    const res = await fetch('https://api.telegram.org/bot' + token + '/' + method, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    });
    let detail = null;
    try {
      detail = await res.json();
    } catch {
      detail = null;
    }
    if (res.ok && detail && detail.ok === true) return { ok: true, result: detail.result };
    return { ok: false, reason: 'telegram_error', status: res.status, detail };
  } catch {
    return { ok: false, reason: 'telegram_unreachable' };
  }
}

const RIDER_CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function riderCode(len) {
  const bytes = new Uint8Array(len || 6);
  crypto.getRandomValues(bytes);
  let out = '';
  for (let i = 0; i < bytes.length; i++) out += RIDER_CODE_ALPHABET[bytes[i] % RIDER_CODE_ALPHABET.length];
  return out;
}

/* Where a rider's chat id lives: riders/{uid}.tgChatId when the ops account is
   allowed to write it, and always in KV as riderchat:<uid>. Reads try the
   document first so a future rules change upgrades cleanly. */
async function riderChatId(env, uid, idToken) {
  if (idToken) {
    try {
      const res = await fetch(FS_BASE + '/riders/' + encodeURIComponent(uid), {
        headers: { authorization: 'Bearer ' + idToken },
      });
      if (res.ok) {
        const j = await res.json();
        const v = fsFields(j.fields || {}).tgChatId;
        if (v != null && v !== '') return String(v);
      }
    } catch {
      /* fall through to KV */
    }
  }
  const kv = await env.SUBS.get('riderchat:' + uid);
  return kv ? String(kv) : '';
}

async function fsGetDoc(env, path, idToken) {
  try {
    const res = await fetch(FS_BASE + '/' + path.split('/').map(encodeURIComponent).join('/'), {
      headers: { authorization: 'Bearer ' + idToken },
    });
    if (res.status === 404) return { ok: false, reason: 'not_found' };
    if (!res.ok) return { ok: false, reason: 'fetch_failed', status: res.status };
    const j = await res.json();
    return { ok: true, doc: fsFields(j.fields || {}) };
  } catch {
    return { ok: false, reason: 'fetch_failed' };
  }
}

async function fsGetRider(env, uid, idToken) {
  try {
    const res = await fetch(FS_BASE + '/riders/' + encodeURIComponent(uid), {
      headers: { authorization: 'Bearer ' + idToken },
    });
    if (res.status === 404) return { ok: false, reason: 'not_found' };
    if (res.status === 403) return { ok: false, reason: 'forbidden' };
    if (!res.ok) return { ok: false, reason: 'fetch_failed', status: res.status };
    const j = await res.json();
    return { ok: true, rider: fsFields(j.fields || {}) };
  } catch {
    return { ok: false, reason: 'fetch_failed' };
  }
}

async function riderChatSave(env, uid, chatId) {
  const fields = { tgChatId: chatId, tgLinkedAt: Date.now() };
  let where = 'kv';
  const ops = await opsAuth(env);
  if (ops.ok) {
    const writes = [
      {
        update: { name: 'projects/mishwar-70598/databases/(default)/documents/riders/' + uid, fields: toFsFields(fields) },
        updateMask: { fieldPaths: Object.keys(fields) },
      },
    ];
    const out = await fsCommit(env, ops.token, writes);
    if (out.ok) where = 'doc';
  }
  await env.SUBS.put('riderchat:' + uid, String(chatId));
  await env.SUBS.put('chatrider:' + chatId, String(uid));
  return where;
}

async function handleRiderUpdate(env, update) {
  const msg = update && update.message ? update.message : null;
  if (!msg) return { ok: true, ignored: true };
  const chatId = msg.chat && msg.chat.id != null ? msg.chat.id : null;
  if (chatId == null) return { ok: true, ignored: true };
  const text = String(msg.text || '').trim();
  const reply = (t) => riderBotCall(env, 'sendMessage', { chat_id: chatId, text: t, disable_web_page_preview: true });

  if (/^\/start\b/i.test(text)) {
    const code = (text.split(/\s+/)[1] || '').toUpperCase();
    if (!code) {
      await reply('أهلاً بيك في ميشوار للمناديب 👋\nافتح لوحة المندوب في التطبيق واضغط «اربط تليجرام»، وهتاخد كود ٦ حروف. ابعتهولي هنا.');
      return { ok: true, step: 'no_code' };
    }
    const raw = await env.SUBS.get('tglink:' + code);
    let rec = null;
    try {
      rec = raw ? JSON.parse(raw) : null;
    } catch {
      rec = null;
    }
    if (!rec || !rec.uid) {
      await reply('الكود ده مش صالح أو انتهت صلاحيته. افتح لوحة المندوب واضغط «اربط تليجرام» تاني.');
      return { ok: true, step: 'bad_code' };
    }
    const where = await riderChatSave(env, rec.uid, chatId);
    await env.SUBS.delete('tglink:' + code);
    await reply('تم الربط ✅\nمن دلوقتي أي أوردر يوصلك هنا على طول، وبتحصل عليه من التطبيق.');
    return { ok: true, step: 'linked', where };
  }

  if (/^\/(stop|unlink)\b/i.test(text)) {
    const uid = await env.SUBS.get('chatrider:' + chatId);
    if (uid) {
      await env.SUBS.delete('riderchat:' + uid);
      await env.SUBS.delete('chatrider:' + chatId);
    }
    await reply('تم فصل الربط. مش هيوصلك أوردرات على تليجرام لحد ما تربط تاني من لوحة المندوب.');
    return { ok: true, step: 'unlinked' };
  }

  await reply('ابعت /start والكود اللي في لوحة المندوب عشان نربط حسابك.');
  return { ok: true, step: 'unknown' };
}

async function riderOrderTelegram(env, order, orderId, target, idToken) {
  if (!riderBotToken(env)) return 'no_rider_bot';
  if (await isTestUid(env, target && target.uid)) return 'skipped_test';
  const chat = await riderChatId(env, target.uid, idToken);
  if (!chat) return 'rider_not_linked';
  const money = (v) => String(Math.round(Number(v) || 0));
  const short = orderId ? '#' + String(orderId).slice(-5) : '';
  const lines = ['🛵 أوردر جديد ' + short];
  if (order.shopName) lines.push('المحل: ' + String(order.shopName));
  if (order.address) lines.push('العنوان: ' + String(order.address));
  else if (order.district) lines.push('المنطقة: ' + String(order.district));
  if (order.customerPhone) lines.push('تليفون العميل: ' + String(order.customerPhone));
  const cash = String(order.payMethod || '') === 'cod' ? Number(order.total) || 0 : 0;
  if (cash) lines.push('تحصيل كاش: ' + money(cash) + ' ج.م');
  if (order.deliveryFee) lines.push('سعر التوصيل: ' + money(order.deliveryFee) + ' ج.م');
  const items = Array.isArray(order.items) ? order.items : [];
  const names = items
    .slice(0, 6)
    .map((it) => (it && (it.name || it.title) ? String(it.name || it.title) : ''))
    .filter(Boolean);
  if (names.length) lines.push('الطلب: ' + names.join('، '));
  const res = await riderBotCall(env, 'sendMessage', {
    chat_id: chat,
    text: lines.join('\n'),
    disable_web_page_preview: true,
    reply_markup: { inline_keyboard: [[{ text: 'افتح الأوردر في التطبيق', url: RIDER_URL }]] },
  });
  return res.ok ? 'sent_rider' : 'error_rider';
}

/* ---------------------------------------------------- notification content */

function orderEligible(kind, o, target) {
  const st = String(o.status || '');
  if (kind === 'paywait') {
    if (String(o.payMethod || '') !== 'vcash') return { ok: false, reason: 'order_not_vcash' };
    if (String(o.paymentStatus || '') !== 'pending') return { ok: false, reason: 'payment_not_pending' };
    if (st === 'canceled' || st === 'delivered' || st === 'payment_failed') return { ok: false, reason: 'order_not_open' };
    return { ok: true };
  }
  if (kind === 'riderorder') {
    if (st === 'canceled' || st === 'delivered') return { ok: false, reason: 'order_not_open' };
    if (['offered', 'waiting', 'unassigned', 'pending_payment'].indexOf(st) < 0) return { ok: false, reason: 'order_not_offered' };
    if (target.audience === 'rider') {
      const list = Array.isArray(o.offeredTo) ? o.offeredTo : [];
      if (list.indexOf(target.uid) < 0 && st !== 'waiting' && st !== 'unassigned') return { ok: false, reason: 'rider_not_offered' };
    }
    return { ok: true };
  }
  return { ok: false, reason: 'invalid_kind' };
}

function orderAmount(o) {
  const total = Number(o.total) || 0;
  const fee = Number(o.appFee) || 0;
  if (o.payAmount != null && o.payAmount !== '') return Number(o.payAmount) || 0;
  return total + fee;
}

function composeFromOrder(kind, o, target, orderId) {
  const money = (v) => String(Math.round(Number(v) || 0));
  const short = orderId ? '#' + String(orderId).slice(-5) : '';
  if (kind === 'paywait') {
    const amt = orderAmount(o);
    const parts = [];
    if (amt) parts.push(money(amt) + ' ج.م');
    if (o.paySender) parts.push('من ' + String(o.paySender));
    if (o.payTxn) parts.push('عملية ' + String(o.payTxn));
    if (short) parts.push('طلب ' + short);
    return {
      title: 'دفعة فودافون كاش محتاجة تأكيدك',
      body: parts.join(' • ') || 'افتح لوحة الإدارة وأكّد الدفع',
      url: ADMIN_URL,
      amount: amt,
    };
  }
  const amount = String(o.payMethod || '') === 'cod' ? Number(o.total) || 0 : 0;
  const parts = [];
  if (o.shopName) parts.push(String(o.shopName));
  if (o.district) parts.push(String(o.district));
  if (amount) parts.push('تحصيل ' + money(amount) + ' ج.م');
  if (short) parts.push('طلب ' + short);
  return {
    title: 'أوردر جديد متاح ليك',
    body: parts.join(' • ') || 'افتح التطبيق واقبل الأوردر',
    url: RIDER_URL,
    amount,
  };
}

/* -------------------------------------------------- Telegram money buttons */

function tgChat(env) {
  return String(env.TELEGRAM_CHAT_ID || DEFAULT_TELEGRAM_CHAT);
}

async function tgCall(env, method, body) {
  const token = env.TELEGRAM_BOT_TOKEN;
  if (!token) return { ok: false, error: 'no_bot_token' };
  try {
    const res = await fetch('https://api.telegram.org/bot' + token + '/' + method, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    });
    let j = null;
    try {
      j = await res.json();
    } catch {
      j = null;
    }
    return { ok: res.ok && !!j && j.ok === true, detail: j };
  } catch {
    return { ok: false, error: 'telegram_unreachable' };
  }
}

function orderName(o) {
  if (o.shopName) return String(o.shopName);
  const items = Array.isArray(o.items) ? o.items : [];
  for (const it of items) {
    if (it && (it.name || it.title)) return String(it.name || it.title);
  }
  return '';
}

async function telegramPaywait(env, o, orderId) {
  if (await isTestUid(env, o.customerId)) return 'skipped_test';
  const chat = tgChat(env);
  if (!env.TELEGRAM_BOT_TOKEN || !chat) return 'not_configured';
  const shown = (v) => (v === 0 || v ? String(v) : 'غير متاح');
  const total = Number(o.total) || 0;
  const fee = Number(o.appFee) || 0;
  const amt = o.payAmount != null && o.payAmount !== '' ? Number(o.payAmount) || 0 : total + fee;
  const money = (n) => String(Math.round(Number(n) || 0));
  const amountLine = amt ? money(amt) + ' جنيه (قيمة الطلب ' + money(total) + ' + رسوم التطبيق ' + money(fee) + ')' : 'غير متاح';
  const lines = [
    '💳 دفعة فودافون كاش محتاجة تأكيد',
    '',
    'رقم العملية: ' + shown(o.payTxn),
    'رقم الموبايل: ' + shown(o.paySender),
    'اسم الطلب: ' + shown(orderName(o)),
    'المبلغ: ' + amountLine,
    '',
    'طلب #' + String(orderId).slice(-6),
  ];
  const res = await tgCall(env, 'sendMessage', {
    chat_id: chat,
    text: lines.join('\n'),
    disable_web_page_preview: true,
    reply_markup: {
      inline_keyboard: [
        [
          { text: '✅ تأكيد', callback_data: 'vc:ok:' + orderId },
          { text: '❌ رفض', callback_data: 'vc:no:' + orderId },
        ],
      ],
    },
  });
  return res.ok ? 'sent' : 'error';
}

async function opsAuth(env) {
  const key = env.FIREBASE_API_KEY || 'AIzaSyB9myyBB31LECBGgdgUKyTYaSDLBWLUEJk';
  const cached = await env.SUBS.get('ops:tok');
  if (cached) {
    try {
      const c = JSON.parse(cached);
      if (c && c.token && c.exp > Date.now() + 60000) return { ok: true, token: c.token };
    } catch {
      /* ignore */
    }
  }
  let rt = await env.SUBS.get('ops:rt');
  if (!rt) rt = env.OPS_REFRESH_TOKEN;
  if (!rt) return { ok: false, reason: 'no_ops_credentials' };
  try {
    const res = await fetch('https://securetoken.googleapis.com/v1/token?key=' + key, {
      method: 'POST',
      headers: { 'content-type': 'application/x-www-form-urlencoded' },
      body: 'grant_type=refresh_token&refresh_token=' + encodeURIComponent(rt),
    });
    const j = await res.json();
    if (!res.ok || !j.id_token) return { ok: false, reason: 'ops_refresh_failed', status: res.status };
    if (j.refresh_token && j.refresh_token !== rt) await env.SUBS.put('ops:rt', j.refresh_token);
    const exp = Date.now() + (Number(j.expires_in || 3600) - 300) * 1000;
    await env.SUBS.put('ops:tok', JSON.stringify({ token: j.id_token, exp }));
    return { ok: true, token: j.id_token };
  } catch {
    return { ok: false, reason: 'ops_refresh_failed' };
  }
}

function resultLine(action, orderId, o) {
  const when = new Date().toLocaleString('en-GB', { timeZone: 'Africa/Cairo' });
  if (action === 'already') return '⚠️ الأوردر ده اتعالج قبل كده — الحالة الحالية: ' + String(o.paymentStatus || 'غير معروف');
  if (action === 'ok') return '✅ تم تأكيد الدفع — ' + when + ' (القاهرة)';
  return '❌ تم رفض الدفع — ' + when + ' (القاهرة)';
}

async function tgEditResult(env, q, text) {
  const msg = q && q.message ? q.message : null;
  if (!msg) return { ok: false, reason: 'no_message' };
  const chatId = msg.chat && msg.chat.id != null ? msg.chat.id : tgChat(env);
  return tgCall(env, 'editMessageText', {
    chat_id: chatId,
    message_id: msg.message_id,
    text,
    disable_web_page_preview: true,
    reply_markup: { inline_keyboard: [] },
  });
}

async function handleCallback(env, q) {
  const chat = tgChat(env);
  const fromId = String(q && q.from && q.from.id != null ? q.from.id : '');
  const data = String((q && q.data) || '');
  const answer = (text) => tgCall(env, 'answerCallbackQuery', { callback_query_id: q.id, text });

  if (!fromId || fromId !== chat) {
    try {
      await env.SUBS.put(
        'tg:denied:' + Date.now(),
        JSON.stringify({ from: fromId, data: data.slice(0, 80), at: new Date().toISOString() })
      );
    } catch {
      /* ignore */
    }
    await answer('غير مسموح');
    return { ok: true, refused: true };
  }

  const rd = /^rd:(ok|no):([A-Za-z0-9_-]{6,120})$/.exec(data);
  if (rd) {
    const act = rd[1];
    const uid = rd[2];
    const ops = await opsAuth(env);
    if (!ops.ok) {
      await answer('الأزرار لسه مش مفعّلة على السيرفر');
      return { ok: false, error: ops.reason };
    }
    /* FIX (من المراجعة): الرفض كان بيكتب approved:false و rejectedAt بس، فالمندوب
       كان يفضل ظاهر Pending في اللوحة. بقى بيكتب rejected:true كمان، والموافقة
       بتمسح rejected عشان القواعد ما ترفضش الحالة اللي فيها الاتنين صح. */
    const fields =
      act === 'ok'
        ? { approved: true, approvedAt: Date.now(), rejected: false }
        : { approved: false, rejected: true, rejectedAt: Date.now() };
    const w = await fsCommit(env, ops.token, [
      {
        update: {
          name: 'projects/mishwar-70598/databases/(default)/documents/riders/' + uid,
          fields: toFsFields(fields),
        },
        updateMask: { fieldPaths: Object.keys(fields) },
      },
    ]);
    if (!w.ok) {
      await answer('فشل الحفظ');
      return { ok: false, error: w.reason };
    }
    await answer(act === 'ok' ? 'تمت الموافقة' : 'تم الرفض');
    const when = new Date().toLocaleString('en-GB', { timeZone: 'Africa/Cairo' });
    await tgEditResult(
      env,
      q,
      (act === 'ok' ? '✅ تمت الموافقة على المندوب' : '❌ تم رفض المندوب') + '\nالمندوب #' + uid.slice(-6) + '\n' + when + ' (القاهرة)'
    );
    return { ok: true, action: act, uid };
  }

  const m = /^vc:(ok|no):([A-Za-z0-9_-]{6,80})$/.exec(data);
  if (!m) {
    await answer('طلب غير معروف');
    return { ok: true, error: 'bad_callback_data' };
  }
  const action = m[1];
  const orderId = m[2];

  const auth = await opsAuth(env);
  if (!auth.ok) {
    await answer('الأزرار لسه مش مفعّلة على السيرفر');
    return { ok: false, error: auth.reason };
  }

  const cur = await fsGetOrder(env, orderId, auth.token);
  if (!cur.ok) {
    await answer('الأوردر مش موجود');
    return { ok: false, error: cur.reason };
  }
  const o = cur.order;
  const originalText = q && q.message && q.message.text ? String(q.message.text) : 'دفعة فودافون كاش';

  if (String(o.paymentStatus || '') !== 'pending') {
    await answer('الأوردر اتعالج قبل كده');
    await tgEditResult(env, q, originalText + '\n\n' + resultLine('already', orderId, o));
    return { ok: true, already: true, paymentStatus: o.paymentStatus };
  }

  /* تأكيد الدفع من تليجرام لازم يفحص تكرار رقم العملية، زي التطبيق بالظبط:
     تحويل واحد مايأكدش أكتر من أوردر. */
  if (action === 'ok' && o.payTxn) {
    const other = await fsFindConfirmedTxn(env, auth.token, String(o.payTxn), orderId);
    if (other) {
      await answer('رقم العملية مستخدم في أوردر تاني');
      await tgEditResult(
        env,
        q,
        originalText +
          '\n\n⚠️ رقم العملية ' +
          String(o.payTxn) +
          ' متسجل قبل كده في أوردر #' +
          String(other).slice(-5) +
          ' — مفيش أي تغيير اتعمل. راجع كشف فودافون كاش.'
      );
      return { ok: true, skipped: 'duplicate_txn', other: other };
    }
  }

  /* M7: مايتأكدش دفع أوردر مش في انتظار الدفع (ملغي مثلًا) - كان بيرجّعه للحياة */
  if (String(o.status || '') !== 'pending_payment') {
    await answer('الأوردر مش في انتظار الدفع');
    await tgEditResult(
      env,
      q,
      originalText + '\n\n⚠️ الأوردر حالته «' + String(o.status || '') + '» مش في انتظار الدفع — مفيش أي تغيير اتعمل.'
    );
    return { ok: true, skipped: 'not_pending_payment', status: o.status };
  }

  const now = Date.now();
  const fields =
    action === 'ok'
      ? { paymentStatus: 'confirmed', payCheckedAt: now, status: 'waiting' }
      : { paymentStatus: 'rejected', payCheckedAt: now, status: 'payment_failed' };

  const writes = [
    {
      update: { name: 'projects/mishwar-70598/databases/(default)/documents/orders/' + orderId, fields: toFsFields(fields) },
      updateMask: { fieldPaths: Object.keys(fields) },
    },
  ];
  if (action === 'ok' && typeof o.shopLat === 'number' && typeof o.shopLng === 'number') {
    writes.push({
      update: {
        name: 'projects/mishwar-70598/databases/(default)/documents/dispatch/' + orderId,
        fields: toFsFields({
          customerId: o.customerId,
          shopLat: o.shopLat,
          shopLng: o.shopLng,
          declined: Array.isArray(o.declined) ? o.declined : [],
          status: 'waiting',
          createdAt: now,
        }),
      },
    });
  }

  const w = await fsCommit(env, auth.token, writes);
  if (!w.ok) {
    await answer('فشل الحفظ');
    return { ok: false, error: w.reason, detail: w.detail };
  }

  /* M9: بعد تأكيد الدفع من تليجرام، المناديب ياخدوا إشعار بالأوردر على طول
     (نفس مسار riderorder) بدل ما يستنوا حد يفتح التطبيق. */
  let riderPush = 0;
  if (action === 'ok') {
    try {
      const pool = await fsPoolApproved(env, auth.token);
      const shopLat = Number(o.shopLat);
      const shopLng = Number(o.shopLng);
      const near = pool
        .map(function (r) {
          const lat = Number(r.x && r.x.lat);
          const lng = Number(r.x && r.x.lng);
          const d = lat && lng && shopLat && shopLng ? kmBetween(shopLat, shopLng, lat, lng) : 9999;
          return { uid: r.uid, d: d };
        })
        .filter(function (r) {
          return r.uid;
        })
        .sort(function (a, b) {
          return a.d - b.d;
        })
        .slice(0, 3);
      for (const r of near) {
        const res = await notifyNewRider(env, orderId, o, r.uid, auth.token);
        if (res && (res.push > 0 || res.telegram === 'sent_rider')) riderPush++;
      }
    } catch {
      /* الإشعار مش حرج - التأكيد نفسه تم */
    }
  }

  await answer(action === 'ok' ? 'تم التأكيد' : 'تم الرفض');
  await tgEditResult(env, q, originalText + '\n\n' + resultLine(action, orderId, o));
  return { ok: true, action, orderId, paymentStatus: fields.paymentStatus, riderPush: riderPush };
}


/* v2026-12-10: admin notifications - new account approval (rd:ok/rd:no) */