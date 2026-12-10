# -*- coding: utf-8 -*-
# =============================================================================
#  04_distance_grouping.py — المسافات وتجميع الطلبات القريبة (مشروع مشوار)
#  (c) Ahmed Elsherif
# =============================================================================
#  بيعمل إيه؟
#    1) بيحسب المسافة بين كل محل والمندوب اللي عليه الطلب (لو الإحداثيات متسجلة).
#    2) بيجمّع الطلبات القريبة من بعض (نفس المنطقة) في مجموعات، عشان مندوب
#       واحد يقدر ياخد أكتر من طلب في نفس المشوار.
#
#  إزاي بيتشغل:
#    python 04_distance_grouping.py --orders orders.json
#    python 04_distance_grouping.py --orders orders.json --radius 700 --shops shops-data.js --out groups.csv
#
#  المسافة بتتحسب بمعادلة haversine (مسافة على سطح الكرة الأرضية بالمتر).
#  السكربت مستقل: مش محتاج إنترنت ولا مكتبات برّه بايثون.
# =============================================================================

import argparse      # قراءة أوامر التيرمنال
import csv           # كتابة ملف CSV بالنتايج
import json          # قراءة الطلبات وتحويل بيانات المحلات
import math          # دوال رياضية (sin, cos, asin) لمعادلة المسافة
import os            # التأكد من وجود الملفات
import re            # تنظيف ملف المحلات
import sys           # رسائل الخطأ

EARTH_RADIUS_M = 6371000.0  # نصف قطر الأرض بالمتر (ثابت في معادلة haversine)


# --- 1) قراءة الملفات --------------------------------------------------------
def read_orders(path):
    """بتقرأ ملف الطلبات وبترجّع لستة، مع رسالة واضحة لو الملف ناقص أو مكسور."""
    if not os.path.exists(path):
        sys.exit("مش لاقي ملف الطلبات: " + path)
    with open(path, encoding="utf-8") as f:
        try:
            data = json.load(f)
        except json.JSONDecodeError as e:
            sys.exit("الملف مش JSON صحيح: " + path + "\nالخطأ: " + str(e))
    if isinstance(data, dict):          # ملف نسخة احتياطية
        data = data.get("orders") or data.get("data") or []
    if not isinstance(data, list) or not data:
        sys.exit("مفيش طلبات في الملف: " + path)
    return data


def load_shops(path):
    """بتقرأ shops-data.js (لو اتبعت) وترجّع قاموس: الاسم -> إحداثيات المحل."""
    if not path:
        return {}
    if not os.path.exists(path):
        sys.exit("مش لاقي ملف المحلات: " + path)
    text = open(path, encoding="utf-8").read()
    start, end = text.find("{"), text.rfind("}")
    if start < 0 or end < 0:
        sys.exit("شكل ملف المحلات مش مفهوم: " + path)
    body = re.sub(r"(\w+):", r'"\1":', text[start:end + 1])   # nameAr: -> "nameAr":
    body = re.sub(r",(\s*[}\]])", r"\1", body)                # نشيل الفاصلة الأخيرة
    try:
        raw = json.loads(body)
    except json.JSONDecodeError as e:
        sys.exit("مش عارف أقرأ ملف المحلات: " + str(e))
    return {k: (v.get("lat"), v.get("lng")) for k, v in raw.items()}  # الاسم -> (خط عرض، خط طول)


# --- 2) المسافات -------------------------------------------------------------
def distance_m(lat1, lng1, lat2, lng2):
    """بترجّع المسافة بالمتر بين نقطتين (خط عرض/طول) بمعادلة haversine."""
    r = math.pi / 180.0                                   # معامل تحويل الدرجات لراديان
    dlat = (lat2 - lat1) * r                              # فرق خط العرض بالراديان
    dlng = (lng2 - lng1) * r                              # فرق خط الطول بالراديان
    a = (math.sin(dlat / 2) ** 2                          # الجزء الأول من المعادلة
         + math.cos(lat1 * r) * math.cos(lat2 * r) * math.sin(dlng / 2) ** 2)  # الجزء التاني
    return 2 * EARTH_RADIUS_M * math.asin(math.sqrt(a))    # الناتج بالمتر


def order_point(order, shops):
    """بترجّع إحداثيات الطلب: مكان المحل لو متسجل، وإلا مكان العميل."""
    shop = order.get("shopName") or order.get("shop") or ""
    if shop in shops and shops[shop][0] is not None:      # إحداثيات المحل من الملف
        return float(shops[shop][0]), float(shops[shop][1]), "shop"
    if isinstance(order.get("shopLat"), (int, float)) and isinstance(order.get("shopLng"), (int, float)):
        return float(order["shopLat"]), float(order["shopLng"]), "shop"
    if isinstance(order.get("lat"), (int, float)) and isinstance(order.get("lng"), (int, float)):
        return float(order["lat"]), float(order["lng"]), "customer"
    return None                                            # مفيش إحداثيات


# --- 3) التجميع --------------------------------------------------------------
def group_orders(items, radius_m):
    """بتجمّع الطلبات اللي بينها مسافة أقل من radius_m في مجموعات (طريقة الجار الأقرب)."""
    groups = []            # كل مجموعة: مركز + الطلبات اللي فيها
    for it in items:       # طلب طلب
        placed = False
        for g in groups:   # بندور على مجموعة قريبة منه
            gx, gy = g["center"]                     # مركز المجموعة الحالي
            if distance_m(gx, gy, it["lat"], it["lng"]) <= radius_m:
                g["orders"].append(it)               # نضيفه للمجموعة
                n = len(g["orders"])                 # عدد الطلبات بعد الإضافة
                g["center"] = (                      # نحدّث المركز (متوسط الإحداثيات)
                    sum(o["lat"] for o in g["orders"]) / n,
                    sum(o["lng"] for o in g["orders"]) / n,
                )
                placed = True
                break
        if not placed:                               # لو مفيش مجموعة قريبة، نعمل واحدة جديدة
            groups.append({"center": (it["lat"], it["lng"]), "orders": [it]})
    return groups


def main():
    parser = argparse.ArgumentParser(description="حساب المسافات وتجميع الطلبات القريبة.")
    parser.add_argument("--orders", required=True, help="مسار ملف الطلبات (JSON)")
    parser.add_argument("--shops", help="مسار shops-data.js (اختياري) لإحداثيات المحلات")
    parser.add_argument("--radius", type=float, default=500, help="أقصى مسافة داخل المجموعة بالمتر (افتراضي 500)")
    parser.add_argument("--out", default="distance-groups.csv", help="مسار ملف CSV بالنتايج")
    args = parser.parse_args()

    orders = read_orders(args.orders)      # الطلبات
    shops = load_shops(args.shops)         # المحلات

    rows = []      # صفوف التقرير
    items = []     # الطلبات اللي عندها إحداثيات
    skipped = 0    # عدد الطلبات اللي ملها إحداثيات
    for idx, o in enumerate(orders):       # طلب طلب
        pt = order_point(o, shops)         # إحداثياته
        if not pt:                         # لو مفيش
            skipped += 1
            continue
        lat, lng, source = pt
        rider_km = ""                      # مسافة المحل للمندوب (لو متسجلة)
        if isinstance(o.get("riderLat"), (int, float)) and isinstance(o.get("riderLng"), (int, float)):
            rider_km = round(distance_m(lat, lng, o["riderLat"], o["riderLng"]) / 1000.0, 2)
        items.append({
            "id": o.get("id") or o.get("orderId") or ("order-%d" % (idx + 1)),  # رقم الطلب
            "shop": o.get("shopName") or o.get("shop") or "",                   # المحل
            "total": o.get("total") or 0,                                       # القيمة
            "lat": lat, "lng": lng, "source": source,                           # الإحداثيات
            "rider_km": rider_km,                                               # مسافة المندوب
        })

    if not items:
        sys.exit("مفيش طلب واحد فيه إحداثيات. لازم كل طلب يكون فيه shopLat/shopLng أو lat/lng.")

    groups = group_orders(items, args.radius)  # التجميع
    for gi, g in enumerate(groups, start=1):   # مجموعة مجموعة
        total = sum(float(o["total"] or 0) for o in g["orders"])  # قيمة المجموعة
        for o in g["orders"]:                  # طلب طلب جوه المجموعة
            rows.append({
                "group": gi,                                   # رقم المجموعة
                "orders_in_group": len(g["orders"]),           # كام طلب فيها
                "order_id": o["id"],                           # رقم الطلب
                "shop": o["shop"],                             # المحل
                "total": o["total"],                           # القيمة
                "lat": round(o["lat"], 5),                     # خط العرض
                "lng": round(o["lng"], 5),                     # خط الطول
                "point_source": o["source"],                   # المصدر (محل/عميل)
                "rider_km": o["rider_km"],                     # المسافة للمندوب
                "group_total": round(total, 2),                # إجمالي المجموعة
            })

    with open(args.out, "w", newline="", encoding="utf-8-sig") as f:
        writer = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
        writer.writeheader()
        writer.writerows(rows)

    multi = sum(1 for g in groups if len(g["orders"]) > 1)  # المجموعات اللي فيها أكتر من طلب
    print("عدد الطلبات اللي اتقرأت: %d" % len(orders))
    print("طلبات ليها إحداثيات: %d (اتخطّينا %d)" % (len(items), skipped))
    print("عدد المجموعات: %d — منها %d فيها أكتر من طلب" % (len(groups), multi))
    print("نصف قطر التجميع: %.0f متر" % args.radius)
    print("التفاصيل في: " + args.out)


if __name__ == "__main__":
    main()
