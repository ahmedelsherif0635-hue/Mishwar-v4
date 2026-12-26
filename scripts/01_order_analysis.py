# -*- coding: utf-8 -*-
# =============================================================================
#  01_order_analysis.py — تحليل الطلبات (مشروع مشوار)
#  (c) Ahmed Elsherif
# =============================================================================
#  السكربت ده بيقرأ ملف طلبات (JSON) ويطلّع تقرير:
#    - أكتر المحلات طلبًا
#    - أكتر الأوقات (الساعات) اللي فيها طلبات
#    - متوسط قيمة الطلب
#    - الأصناف الأكثر طلبًا
#
#  إزاي بيتشغل:
#    python 01_order_analysis.py --orders orders.json
#    python 01_order_analysis.py --orders orders.json --out report.txt
#
#  ملف الطلبات: يا إما لستة طلبات مباشرة [ {...}, {...} ]، يا إما ملف النسخة
#  الاحتياطية اللي سكربت 03 بيطلّعه {"orders": [ {...} ], ...}.
#  السكربت مستقل تمامًا: مش محتاج إنترنت ولا أي مكتبة برّه بايثون.
# =============================================================================

import argparse      # argparse: بنقرأ بيه الأوامر اللي بتتكتب في التيرمنال (--orders ...)
import json          # json: قراءة ملف الطلبات (صيغة JSON) وتحويلها لبيانات بايثون
import os            # os: التأكد إن الملف موجود قبل ما نحاول نقراه
import sys           # sys: نوقف السكربت برسالة واضحة لو فيه مشكلة
from collections import Counter   # Counter: عدّ الحاجات المتكررة (محلات/أصناف/ساعات) بسهولة
from datetime import datetime     # datetime: تحويل التاريخ من نص لتاريخ نقدر نقرأ منه الساعة


# --- 1) قراءة الملفات --------------------------------------------------------
def read_json(path):
    """بتقرأ ملف JSON وبترجّع البيانات، وبتوقف السكربت برسالة واضحة لو فيه مشكلة."""
    if not os.path.exists(path):  # لو الملف مش موجود أصلًا
        sys.exit("مش لاقي الملف: " + path + "\nاتأكد من المسار أو شغّل السكربت من فولدر الملف.")
    with open(path, encoding="utf-8") as f:  # بنفتح الملف بترميز UTF-8 عشان العربي
        try:
            return json.load(f)  # بنحوّل النص لبيانات بايثون (لستة أو قاموس)
        except json.JSONDecodeError as e:  # لو الملف مكسور أو مش JSON
            sys.exit("الملف مش JSON صحيح: " + path + "\nالخطأ: " + str(e))


def extract_orders(data):
    """بترجّع لستة الطلبات سواء الملف كان لستة مباشرة أو ملف نسخة احتياطية."""
    if isinstance(data, list):  # الحالة الأولى: الملف لستة طلبات
        return data
    if isinstance(data, dict):  # الحالة التانية: قاموس
        for key in ("orders", "data", "items"):  # بندور على المفتاح اللي فيه الطلبات
            value = data.get(key)
            if isinstance(value, list):  # الطلبات متخزنة لستة
                return value
            if isinstance(value, dict):  # ملف النسخة الاحتياطية بيخزنها قاموس {معرّف: بيانات}
                orders = []
                for oid, doc in value.items():
                    if isinstance(doc, dict):
                        doc = dict(doc)
                        doc.setdefault("id", oid)  # بنحط المعرّف جوه الطلب
                        orders.append(doc)
                return orders
    sys.exit("مش لاقي الطلبات جوه الملف. المتوقع لستة [ ] أو قاموس فيه مفتاح \"orders\".")


def order_hour(order):
    """بترجّع ساعة الطلب (0-23) أو None لو التاريخ مش متسجل."""
    raw = order.get("createdAt") or order.get("created_at") or order.get("time")
    if not raw:  # لو مفيش تاريخ
        return None
    if isinstance(raw, dict):  # تاريخ Firestore بييجي {"seconds": ..., "nanoseconds": ...}
        raw = raw.get("seconds")
        if isinstance(raw, (int, float)):
            return datetime.fromtimestamp(raw).hour
        return None
    if isinstance(raw, (int, float)):  # تاريخ بصيغة رقم (ثواني من 1970)
        return datetime.fromtimestamp(raw).hour
    text = str(raw).replace("Z", "+00:00")  # نص ISO، بنشيل Z ونحوّلها لتوقيت مفهوم
    try:
        dt = datetime.fromisoformat(text)
        if dt.tzinfo is not None:  # التاريخ جاي بتوقيت UTC، فبنحوّله لتوقيت الجهاز (القاهرة)
            dt = dt.astimezone()
        return dt.hour
    except ValueError:  # لو الصيغة غريبة، بنتجاهلها بدل ما السكربت يقع
        return None


# --- 2) الحسابات -------------------------------------------------------------
SKIP_STATUS = ("canceled", "payment_failed")


def analyze(orders):
    """بتحسب كل الأرقام اللي التقرير محتاجها وبترجّعها في قاموس واحد."""
    skipped = [o for o in orders if str(o.get("status") or "").strip() in SKIP_STATUS]
    orders = [o for o in orders if str(o.get("status") or "").strip() not in SKIP_STATUS]
    shop_counts = Counter()   # عدد الطلبات لكل محل
    item_counts = Counter()   # عدد الوحدات المباعة لكل صنف
    hour_counts = Counter()   # عدد الطلبات في كل ساعة
    totals = []               # قيم الطلبات (عشان متوسط قيمة الطلب)

    for o in orders:  # طلب طلب
        shop = (o.get("shopName") or o.get("shop") or "غير معروف").strip()  # اسم المحل
        shop_counts[shop] += 1  # نزوّد عدّاد المحل
        total = o.get("total")  # قيمة الطلب
        if isinstance(total, (int, float)) and total > 0:  # نتأكد إنها رقم موجب
            totals.append(float(total))
        for it in o.get("items") or []:  # الأصناف جوه الطلب
            name = (it.get("name") or "").strip()  # اسم الصنف
            qty = it.get("qty", 1)  # الكمية (لو مش مكتوبة نفترض 1)
            if name and isinstance(qty, (int, float)):
                item_counts[name] += qty  # نضيف الكمية للصنف
        hour = order_hour(o)  # ساعة الطلب
        if hour is not None:
            hour_counts[hour] += 1

    avg = sum(totals) / len(totals) if totals else 0.0  # المتوسط = المجموع ÷ العدد
    return {
        "count": len(orders),
        "shops": shop_counts.most_common(),
        "items": item_counts.most_common(),
        "hours": sorted(hour_counts.items()),
        "avg": avg,
        "sum": sum(totals),
        "with_total": len(totals),
        "skipped": len(skipped),
    }


def build_report(stats):
    """بتحوّل الأرقام لنص تقرير بالعربي، سطر سطر."""
    lines = []
    lines.append("تقرير تحليل الطلبات — مشوار")
    lines.append("=" * 40)
    lines.append("عدد الطلبات: %d" % stats["count"])
    if stats.get("skipped"):
        lines.append("أوردرات ملغية أو فاشلة الدفع (مش داخلة في الحساب): %d" % stats["skipped"])
    lines.append("متوسط قيمة الطلب: %.2f جنيه" % stats["avg"])
    lines.append("إجمالي قيمة الطلبات: %.2f جنيه (من %d طلب فيه قيمة)" % (stats["sum"], stats["with_total"]))
    lines.append("")
    lines.append("أكتر 10 محلات:")
    for name, n in stats["shops"][:10]:
        lines.append("  %-28s %d طلب" % (name, n))
    lines.append("")
    lines.append("أكتر 10 أصناف:")
    for name, n in stats["items"][:10]:
        lines.append("  %-28s %d وحدة" % (name, int(n)))
    lines.append("")
    lines.append("الطلبات حسب الساعة:")
    for hour, n in stats["hours"]:
        lines.append("  %02d:00  %s %d" % (hour, "#" * min(n, 40), n))  # رسم بسيط بالسطور
    return "\n".join(lines)


# --- 3) نقطة البداية ---------------------------------------------------------
def main():
    parser = argparse.ArgumentParser(description="تحليل طلبات مشوار وإخراج تقرير.")
    parser.add_argument("--orders", required=True, help="مسار ملف الطلبات (JSON)")
    parser.add_argument("--out", help="مسار ملف التقرير (اختياري). لو مش موجود بيطبع على الشاشة")
    args = parser.parse_args()

    orders = extract_orders(read_json(args.orders))  # قراءة الطلبات
    if not orders:  # لو الملف فاضي (مفيش طلبات لسه) — بنطلّع تقرير بأصفار بدل ما نوقف
        print("ملاحظة: مفيش طلبات في الملف، التقرير هيطلع أصفار.")
    stats = analyze(orders)          # الحسابات
    report = build_report(stats)     # نص التقرير

    if args.out:  # لو المستخدم طلب حفظ التقرير في ملف
        with open(args.out, "w", encoding="utf-8") as f:
            f.write(report + "\n")
        print("اتحفظ التقرير في: " + args.out)
    # CHANGED: كنا بنطبع التقرير كامل على الشاشة، والريبو عام فلوج الـAction
    # كان بيوري الإيراد وعدد الطلبات لأي حد. بقى بيتكتب في الملف بس.


if __name__ == "__main__":  # الكود ده بيشتغل بس لما نشغّل الملف مباشرة
    main()
