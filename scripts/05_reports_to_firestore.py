# -*- coding: utf-8 -*-
# =============================================================================
#  05_reports_to_firestore.py — رفع التقريرين على Firestore (مشروع مشوار)
#  (c) Ahmed Elsherif
# =============================================================================
#  بيعمل إيه؟
#    بياخد تقرير الطلبات (سكربت 01) وتقرير المسافات والتجميع (سكربت 04)
#    ويكتبهم في مجموعة reports جوه Firestore:
#      - reports/YYYY-MM-DD  : مستند لليوم بتاريخه
#      - reports/latest      : نفس المحتوى باسم ثابت، بيتكتب من جديد كل تشغيل
#
#  ليه؟
#    عشان التقارير مابقتش تتكتب في الريبو (الريبو عام)، وصفحة التحليلات في
#    الموقع بتقرا من Firestore مباشرة. القراءة للأدمن بس حسب قواعد Firestore.
#
#  إزاي بيتشغل:
#    python 05_reports_to_firestore.py --key sa.json --date 2026-12-10 \
#        --report report-2026-12-10.txt --groups report-2026-12-10-groups.txt
#
#  ملاحظات:
#    - الكتابة بتحصل بمفتاح الخدمة (service account) من سيرفر جيت هاب،
#      مش من المتصفح، فقواعد Firestore مابتمنعش الكتابة دي (الأدمن SDK بيتخطاها).
#    - لو ملف من التقريرين مش موجود، بيتكتب نص فاضي ومابيوقفش التشغيل.
# =============================================================================

import argparse      # قراءة الأوامر من التيرمنال
import datetime      # تاريخ اليوم لو مش متمرر
import os            # التأكد إن الملفات موجودة
import sys           # رسائل واضحة ووقف بكود خطأ

try:
    from google.cloud import firestore  # مكتبة Firestore
    from google.oauth2 import service_account  # قراءة مفتاح الخدمة
except ImportError:  # لو المكتبة مش متثبتة
    sys.exit("مكتبة google-cloud-firestore مش متثبتة. شغّل: pip install google-cloud-firestore")


def read_text(path):
    """بتقرأ ملف نصي وترجّع محتواه، أو نص فاضي لو الملف مش موجود."""
    if not path or not os.path.exists(path):
        return ""
    with open(path, encoding="utf-8") as f:
        return f.read()


def main():
    parser = argparse.ArgumentParser(description="رفع تقريري اليوم على Firestore.")
    parser.add_argument("--key", required=True, help="مسار ملف مفتاح الخدمة (serviceAccount.json)")
    parser.add_argument("--date", default=datetime.date.today().isoformat(), help="تاريخ التقرير YYYY-MM-DD")
    parser.add_argument("--report", required=True, help="ملف تقرير الطلبات (سكربت 01)")
    parser.add_argument("--groups", required=True, help="ملف تحليل المسافات والتجميع (سكربت 04)")
    parser.add_argument("--project", default="mishwar-70598", help="معرّف مشروع Firebase")
    args = parser.parse_args()

    if not os.path.exists(args.key):
        sys.exit("مش لاقي مفتاح الخدمة: " + args.key)

    report_text = read_text(args.report)
    groups_text = read_text(args.groups)
    if not report_text.strip() and not groups_text.strip():
        print("التقريرين فاضيين — مفيش حاجة تترفع.")
        return 0

    # الاتصال بـ Firestore بمفتاح الخدمة
    creds = service_account.Credentials.from_service_account_file(args.key)
    db = firestore.Client(project=args.project, credentials=creds)

    payload = {
        "date": args.date,                                  # تاريخ التقرير
        "text": report_text,                                # تقرير الطلبات (نفس نص الملف)
        "groupsText": groups_text,                          # تحليل المسافات والتجميع
        "updatedAt": firestore.SERVER_TIMESTAMP,            # وقت الكتابة (سيرفر فايرستور)
        "source": "github-actions/daily-report",            # مصدر الكتابة
    }

    day_ref = db.collection("reports").document(args.date)  # مستند اليوم بتاريخه
    latest_ref = db.collection("reports").document("latest")  # المستند الثابت
    day_ref.set(payload)
    latest_ref.set(payload)
    print("اترفع: reports/" + args.date + " و reports/latest")
    print("حجم تقرير الطلبات: " + str(len(report_text)) + " حرف")
    print("حجم تحليل المسافات: " + str(len(groups_text)) + " حرف")
    return 0


if __name__ == "__main__":
    sys.exit(main())
