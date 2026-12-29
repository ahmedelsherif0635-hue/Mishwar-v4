// =====================================================================
//  مشوار — Service Worker
//  وظيفته حاجتين بس:
//  1) يخلي الموقع يتثبت على الموبايل كتطبيق.
//  2) يخلي الموقع يفتح حتى لو النت قطع (بيفضل محفوظ).
//  من تصميم وبرمجة: Ahmed Elsherif
// =====================================================================

// اسم الكاش. لو غيّرت الملفات المهمة، غيّر الرقم ده عشان المتصفح يجيب الجديد.
const CACHE_NAME = "mishwar-v4-11";
// v8: بنمسح كاش الموقع ده بس (v3 على نفس الدومين وليه كاشه).
const CACHE_PREFIX = "mishwar-v4-";

// الملفات الأساسية اللي بنحفظها أول ما التطبيق يتثبت.
const SHELL = ["./", "manifest.json", "icons/icon-192.png", "icons/icon-512.png"];

// v109: الملفات الثابتة (صور وأكواد) بتتقرا من الكاش الأول - أسرع بكتير في الفتحة التانية
const STATIC_RE = /\.(?:png|jpe?g|webp|svg|gif|ico|css|js|woff2?|ttf)$/i;

// ---------------------------------------------------------------------
// [1] التثبيت: بنحفظ الملفات الأساسية
// ---------------------------------------------------------------------
self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(SHELL))
      .catch(() => {}),
  );
});

// ---------------------------------------------------------------------
// [2] التنشيط: بنمسح أي كاش قديم
// ---------------------------------------------------------------------
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.indexOf(CACHE_PREFIX) === 0 && key !== CACHE_NAME)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

// ---------------------------------------------------------------------
// [3] الجلب: الصفحة من النت الأول، والصور والملفات الثابتة من الكاش الأول
// ---------------------------------------------------------------------
self.addEventListener("fetch", (event) => {
  const request = event.request;

  // بنتعامل مع طلبات GET بتاعة موقعنا بس
  if (request.method !== "GET" || !request.url.startsWith(self.location.origin)) {
    return;
  }

  const url = new URL(request.url);
  const isPage =
    request.mode === "navigate" || url.pathname.endsWith("/") || /\.html?$/i.test(url.pathname);

  // [أ] الصفحة: من الشبكة الأول عشان أي تعديل يوصل فورًا، ولو النت وقع من الكاش
  if (isPage) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          /* v107: بنكاش الردود الناجحة بس - رد 404 أو 500 مايتخزنش ويظهر مكان الصفحة (L9) */
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => caches.match(request).then((cached) => cached || caches.match("./"))),
    );
    return;
  }

  // [ب] الصور والملفات الثابتة: من الكاش الأول (مفيش رحلة شبكة لو موجودة)
  if (STATIC_RE.test(url.pathname)) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request)
          .then((response) => {
            if (response.ok) {
              const copy = response.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
            }
            return response;
          })
          .catch(() => caches.match(request));
      }),
    );
    return;
  }

  // [ج] أي حاجة تانية: من الشبكة الأول ولو وقعت من الكاش
  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      })
      .catch(() => caches.match(request)),
  );
});

// ---------------------------------------------------------------------
// [4] الإشعارات: push + فتح صفحة الأدمن
// ---------------------------------------------------------------------
self.addEventListener("push", (event) => {
  let d = {};
  try {
    d = event.data ? event.data.json() : {};
  } catch (e) {
    d = { body: event.data ? event.data.text() : "" };
  }
  const title = d.title || "مشوار · أوردر جديد";
  const kind = d.kind === "paywait" ? "دفعة فودافون كاش" : d.kind === "riderorder" ? "أوردر جديد" : d.kind === "payfail" ? "تم رفض دفع" : d.kind === "payok" ? "تم تأكيد الدفع" : d.kind === "cash" ? "تم تحصيل كاش" : "مشوار";
  const body = d.body || (kind + (d.amount != null ? " بقيمة " + d.amount + " جنيه" : ""));
  const url = d.url || "./#/admin";
  event.waitUntil(
    self.registration.showNotification(title, {
      body,
      data: { url },
      icon: "./icons/icon-192.png",
      badge: "./icons/favicon-32.png",
      tag: "mishwar-vc",
    }),
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = (event.notification.data && event.notification.data.url) || "./#/admin";
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((cs) => {
      for (const c of cs) {
        if (c.url.includes("#/admin") && "focus" in c) return c.focus();
      }
      return clients.openWindow(url);
    }),
  );
});
