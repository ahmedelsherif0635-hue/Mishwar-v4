# -*- coding: utf-8 -*-
# =============================================================================
#  03_daily_backup.py — نسخة احتياطية يومية من Firestore (مشروع مشوار)
#  (c) Ahmed Elsherif
# =============================================================================
#  بيعمل إيه؟
#    بيسحب كل بيانات التطبيق من Firestore (الطلبات، المستخدمين، المناديب، ...)
#    ويحفظها في ملف واحد باسم تاريخ اليوم: backups/mishwar-2026-12-10.json
#
#  إزاي بيتشغل:
#    pip install google-cloud-firestore
#    python 03_daily_backup.py --key serviceAccount.json
#    python 03_daily_backup.py --key serviceAccount.json --out backups
#
#  مهم جدًا: مفتاح الخدمة (serviceAccount.json) بيتنزّل من Firebase Console ->
#  Project settings -> Service accounts -> Generate new private key، ومينفعش
#  يتحط جوه الكود ولا يترفع على جيت هاب. السكربت بياخد مساره بس.
# =============================================================================

import argparse      # قراءة أوامر التيرمنال
import json          # كتابة ملف النسخة الاحتياطية
import os            # المسارات والفولدرات
import sys           # رسائل الخطأ
from datetime import date, datetime  # تاريخ اليوم + تحويل التواريخ

# المكتبة اللي بتتكلم مع Firestore
try:
    from google.cloud import firestore  # firestore: العميل اللي بيقرأ البيانات
    from google.oauth2 import service_account  # لقراءة ملف المفتاح
except ImportError:
    sys.exit("محتاج مكتبة Firestore.\nثبّتها بالأمر: pip install google-cloud-firestore")

# الجداول (Collections) اللي بنعمل لها نسخة احتياطية
COLLECTIONS = ["orders", "users", "riders", "riders_private", "wallets", "dispatch", "contacts", "meta"]


def fix_value(value):
    """بتحوّل أي قيمة مش قابلة للكتابة في JSON (زي تاريخ Firestore) لنص مقروء."""
    if isinstance(value, dict):                       # قاموس: نعدّي على قيمه
        return {k: fix_value(v) for k, v in value.items()}
    if isinstance(value, list):                       # لستة: نعدّي على عناصرها
        return [fix_value(v) for v in value]
    if isinstance(value, datetime):                   # تاريخ: نكتبه بصيغة ISO
        return value.isoformat()
    if hasattr(value, "isoformat"):                   # أي نوع فيه isoformat
        return value.isoformat()
    return value                                      # الباقي زي ما هو


def main():
    parser = argparse.ArgumentParser(description="نسخة احتياطية يومية من Firestore.")
    parser.add_argument("--key", required=True, help="مسار ملف مفتاح الخدمة (serviceAccount.json)")
    parser.add_argument("--out", default="backups", help="فولدر النسخ الاحتياطية (افتراضي backups)")
    args = parser.parse_args()

    if not os.path.exists(args.key):  # المفتاح لازم يكون موجود
        sys.exit("مش لاقي ملف المفتاح: " + args.key + "\nنزّله من Firebase Console وحطّ مساره هنا.")

    try:  # بنقرأ المفتاح ونتأكد إنه ملف خدمة سليم
        creds = service_account.Credentials.from_service_account_file(args.key)
    except Exception as e:
        sys.exit("ملف المفتاح مش صالح: " + str(e))

    project = getattr(creds, "project_id", "") or "غير معروف"  # اسم المشروع من المفتاح
    client = firestore.Client(project=project, credentials=creds)  # الاتصال بـ Firestore

    dump = {  # الشكل النهائي للملف
        "project": project,
        "created_at": datetime.now().isoformat(timespec="seconds"),
        "day": date.today().isoformat(),
    }
    total = 0  # عدد المستندات الكلي
    for name in COLLECTIONS:  # جدول جدول
        try:
            docs = {}  # مستندات الجدول
            for snap in client.collection(name).stream():  # بنقرأ مستند مستند
                docs[snap.id] = fix_value(snap.to_dict())   # نحوّل بياناته
            dump[name] = docs
            total += len(docs)
            print("  %-16s %d مستند" % (name, len(docs)))
        except Exception as e:  # لو جدول فيه مشكلة منعطلش النسخة كلها
            print("  تحذير: فشل جدول " + name + " — " + str(e))
            dump[name] = {}

    os.makedirs(args.out, exist_ok=True)  # نعمل فولدر النسخ
    path = os.path.join(args.out, "mishwar-" + date.today().isoformat() + ".json")  # اسم الملف بتاريخ اليوم
    with open(path, "w", encoding="utf-8") as f:
        json.dump(dump, f, ensure_ascii=False, indent=1)  # نحفظ الملف
    print("تم حفظ %d مستند في: %s" % (total, path))


if __name__ == "__main__":
    main()
