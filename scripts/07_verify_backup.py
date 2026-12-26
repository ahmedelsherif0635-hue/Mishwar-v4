# -*- coding: utf-8 -*-
# =============================================================================
# 07_verify_backup.py — التأكد إن النسخة الاحتياطية سليمة بعد فك التشفير
# (c) Ahmed Elsherif
# =============================================================================
# بيعمل إيه؟
# بيقرا ملف النسخة الاحتياطية بعد فك تشفيره، ويتأكد إنه JSON سليم وبيتحلل،
# وبعد كده بيطبع أسماء الجداول وعدد المستندات في كل جدول وبس.
#
# ملاحظات مهمة:
# - مابيطبعش أي صف فيه بيانات عملاء — أسماء الجداول والأعداد بس.
# - لو الملف مش JSON سليم، أو فاضي، أو مش فيه ولا جدول، بيخرج بكود خطأ
#   عشان التشغيل يبان فاشل بدل ما نكتشف المشكلة يوم ما نحتاج النسخة.
# =============================================================================

import argparse
import json
import sys

# الحقول اللي مش جداول، دي معلومات عن النسخة نفسها
META_KEYS = ["project", "created_at", "day"]


def main():
    parser = argparse.ArgumentParser(description="التحقق من نسخة احتياطية بعد فك التشفير.")
    parser.add_argument("--file", required=True, help="مسار الملف بعد فك التشفير")
    args = parser.parse_args()

    # نقرا الملف ونتأكد إنه JSON بيتحلل
    try:
        with open(args.file, "r", encoding="utf-8") as f:
            data = json.load(f)
    except Exception as e:
        print("الملف مش JSON سليم: " + str(e))
        sys.exit(1)

    if not isinstance(data, dict):
        print("شكل الملف غلط: المفروض قاموس فيه جداول.")
        sys.exit(1)

    # نطبع معلومات النسخة (اسم المشروع واليوم بس)
    print("المشروع: " + str(data.get("project", "غير معروف")))
    print("تاريخ النسخة: " + str(data.get("day", "غير معروف")))
    print("وقت الإنشاء: " + str(data.get("created_at", "غير معروف")))

    # نلف على الجداول ونطبع الاسم والعدد
    tables = 0
    total = 0
    for name in sorted(data.keys()):
        if name in META_KEYS:
            continue
        docs = data[name]
        if not isinstance(docs, dict):
            print("جدول بشكل غلط: " + name)
            sys.exit(1)
        print("  %-18s %d مستند" % (name, len(docs)))
        tables += 1
        total += len(docs)

    print("عدد الجداول: %d" % tables)
    print("إجمالي المستندات: %d" % total)

    # لازم يكون فيه جدول واحد على الأقل ومستند واحد على الأقل
    if tables == 0 or total == 0:
        print("النسخة فاضية — مفيش جداول أو مفيش مستندات.")
        sys.exit(1)


if __name__ == "__main__":
    main()
