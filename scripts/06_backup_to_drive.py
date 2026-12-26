# =============================================================================
# 06_backup_to_drive.py — رفع نسخة Firestore الاحتياطية على Google Drive
# (c) Ahmed Elsherif
# =============================================================================
# بيعمل إيه؟
# بياخد ملف النسخة الاحتياطية اللي سكربت 03 عمله، ويرفعه على فولدر معيّن في درايف.
#
# ملاحظات مهمة:
# - المفتاح بيتقرا من ملف مؤقت على السيرفر، وجاي من Secret في إعدادات الريبو
#   باسم GOOGLE_SERVICE_ACCOUNT. مابيتكتبش في الريبو خالص.
# - الفولدر على درايف خاص، ومشترك مع حساب الخدمة بس بصفة محرّر.
# - لو فيه ملف بنفس الاسم موجود في الفولدر (تشغيل تاني في نفس اليوم)،
#   بيحدّثه بدل ما يعمل نسخة مكررة.
# =============================================================================

import argparse
import os
import sys

from google.oauth2 import service_account
from googleapiclient.discovery import build
from googleapiclient.http import MediaFileUpload

# صلاحية درايف كاملة للحساب ده، عشان يقدر يرفع ويحدّث في الفولدر المشترك معاه
SCOPES = ["https://www.googleapis.com/auth/drive"]


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--key", required=True, help="مسار ملف مفتاح حساب الخدمة")
    parser.add_argument("--folder", required=True, help="ID فولدر درايف")
    parser.add_argument("--file", required=True, help="مسار ملف النسخة الاحتياطية")
    args = parser.parse_args()

    # نتأكد إن ملف النسخة الاحتياطية موجود قبل أي حاجة
    if not os.path.isfile(args.file):
        print("ملف النسخة الاحتياطية مش موجود: " + args.file)
        sys.exit(1)

    # نفتح حساب الخدمة من المفتاح
    creds = service_account.Credentials.from_service_account_file(args.key, scopes=SCOPES)

    # نجهّز الاتصال بـ Drive API
    drive = build("drive", "v3", credentials=creds, cache_discovery=False)

    # اسم الملف على درايف = نفس اسم الملف على السيرفر
    name = os.path.basename(args.file)

    # ندور على ملف بنفس الاسم جوه الفولدر (لو موجود، هنحدّثه)
    query = "name = '" + name + "' and '" + args.folder + "' in parents and trashed = false"
    found = drive.files().list(q=query, fields="files(id)").execute().get("files", [])

    # نجهّز الملف للرفع
    media = MediaFileUpload(args.file, mimetype="application/json", resumable=False)

    if found:
        # موجود: نحدّث محتواه
        file_id = found[0]["id"]
        drive.files().update(fileId=file_id, media_body=media).execute()
        print("تم تحديث النسخة على درايف: " + file_id)
    else:
        # مش موجود: نرفعه جديد جوه الفولدر
        meta = {"name": name, "parents": [args.folder]}
        created = drive.files().create(body=meta, media_body=media, fields="id").execute()
        print("تم رفع النسخة على درايف: " + created["id"])


if __name__ == "__main__":
    main()
