# =============================================================================
# 06_backup_to_storage.py — رفع نسخة Firestore الاحتياطية على Firebase Storage
# (c) Ahmed Elsherif
# =============================================================================
# بيعمل إيه؟
# بياخد ملف النسخة الاحتياطية اللي سكربت 03 عمله، بيضغطه zip،
# وبيرفعه على Firebase Storage جوه مسار backups/ باسم backups/mishwar-YYYY-MM-DD.zip
# وبعد كده بيمسح أقدم النسخ عشان نفضل في حدود الكوتة (آخر 30 نسخة بس).
#
# ملاحظات مهمة:
# - المفتاح بيتقرا من ملف مؤقت على السيرفر، وجاي من Secret في إعدادات الريبو
#   باسم FIREBASE_SERVICE_ACCOUNT. مابيتكتبش في الريبو خالص.
# - الباكيت خاص، والملفات مش متاحة للقراءة من غير صلاحية.
# - عدد النسخ المحفوظة بيتحدد بـ --keep (افتراضي 30).
# =============================================================================

import argparse
import os
import sys
import tempfile
import zipfile

from google.cloud import storage
from google.oauth2 import service_account


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--key", required=True, help="مسار ملف مفتاح حساب الخدمة")
    parser.add_argument("--bucket", required=True, help="اسم باكيت Firebase Storage")
    parser.add_argument("--file", required=True, help="مسار ملف النسخة الاحتياطية")
    parser.add_argument("--prefix", default="backups/", help="المسار جوه الباكيت")
    parser.add_argument("--keep", type=int, default=30, help="عدد النسخ اللي تتخزن")
    args = parser.parse_args()

    # نتأكد إن ملف النسخة الاحتياطية موجود قبل أي حاجة
    if not os.path.isfile(args.file):
        print("ملف النسخة الاحتياطية مش موجود: " + args.file)
        sys.exit(1)

    # نجهّز اسم الملف على Storage: mishwar-YYYY-MM-DD.zip
    base = os.path.basename(args.file)
    if base.endswith(".json"):
        base = base[: -len(".json")]
    object_name = args.prefix + base + ".zip"

    # نضغط الملف في فولدر مؤقت
    zip_path = os.path.join(tempfile.gettempdir(), base + ".zip")
    with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_DEFLATED) as archive:
        archive.write(args.file, arcname=os.path.basename(args.file))

    # نفتح حساب الخدمة ونرفع
    creds = service_account.Credentials.from_service_account_file(args.key)
    client = storage.Client(credentials=creds, project=creds.project_id)
    bucket = client.bucket(args.bucket)
    blob = bucket.blob(object_name)
    blob.upload_from_filename(zip_path, content_type="application/zip")
    blob.reload()

    print("تم رفع النسخة: gs://" + args.bucket + "/" + object_name)
    print("حجم الملف على Storage: " + str(blob.size) + " بايت")
    print("حجم الملف المضغوط على السيرفر: " + str(os.path.getsize(zip_path)) + " بايت")

    # نمسح أقدم النسخ لو زادت عن الحد
    names = []
    for item in client.list_blobs(args.bucket, prefix=args.prefix):
        names.append(item.name)
    names.sort(reverse=True)

    if len(names) > args.keep:
        for old in names[args.keep :]:
            bucket.blob(old).delete()
            print("اتمسحت نسخة قديمة: " + old)
    print("عدد النسخ المحفوظة دلوقتي: " + str(min(len(names), args.keep)))


if __name__ == "__main__":
    main()
