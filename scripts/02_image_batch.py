# -*- coding: utf-8 -*-
# =============================================================================
#  02_image_batch.py — تجهيز صور المحلات (مشروع مشوار)
#  (c) Ahmed Elsherif
# =============================================================================
#  بيعمل إيه؟
#    بياخد فولدر فيه صور المحلات بمقاسات وأسماء مختلفة، ويطلّع فولدر تاني فيه:
#      - كل صورة بمقاس واحد (مربع 600×600 افتراضيًا) على خلفية شفافة
#      - اسم منظّم لكل صورة: shop-<اسم-المحل-بالإنجليزي>.png
#      - ملف CSV فيه صف لكل صورة: اسم المحل، الاسم بالعربي، الملف الأصلي،
#        الملف الجديد، المقاس، الحجم، والبصمة (sha256)
#
#  إزاي بيتشغل:
#    pip install Pillow
#    python 02_image_batch.py --input raw-images --output images/shops
#    python 02_image_batch.py --input raw-images --output images/shops --size 800 --shops shops-data.js
#
#  ملاحظة: اسم الصورة الأصلية لازم يبقى اسم المحل بالإنجليزي (نفس المفتاح في
#  shops-data.js)، مثال: Tabali.jpg — عشان السكربت يعرف يربطها بالمحل.
# =============================================================================

import argparse      # قراءة أوامر التيرمنال
import csv           # كتابة ملف CSV
import hashlib       # حساب بصمة الملف (sha256) للتأكد إن الصورة ما اتغيرتش
import json          # تحويل بيانات المحلات لـ JSON
import os            # التعامل مع الفولدرات والملفات
import re            # تنظيف الأسماء (regex)
import sys           # رسائل الخطأ والخروج

# المكتبة الوحيدة اللي محتاجين نثبتها: Pillow (بتتعامل مع الصور)
try:
    from PIL import Image   # Image: فتح الصور وتغيير مقاسها وحفظها
except ImportError:         # لو مش متثبتة
    sys.exit("محتاج مكتبة Pillow للصور.\nثبّتها بالأمر: pip install Pillow")

# المقاسات المسموحة (بالبكسل) — نستخدمها للتحقق من --size
DEFAULT_SIZE = 600


# --- 1) قراءة ملف المحلات (اختياري) ------------------------------------------
def load_shops(path):
    """بتقرأ shops-data.js وبترجّع قاموس: الاسم الإنجليزي -> بيانات المحل.

    الملف ده JavaScript مش JSON، فبنحوّله بطريقة بسيطة: بنحوّط أسماء الحقول
    بين علامات تنصيص، وبعدين نتعامل معاه كأنه JSON.
    """
    if not path:                 # لو المستخدم مش حاطط --shops
        return {}                # بنرجّع قاموس فاضي، والسكربت يكمّل عادي
    if not os.path.exists(path): # لو المسار غلط
        sys.exit("مش لاقي ملف المحلات: " + path)
    text = open(path, encoding="utf-8").read()  # نقرأ الملف كله
    start = text.find("{")       # أول قوس = بداية الكائن
    end = text.rfind("}")        # آخر قوس = نهايته
    if start < 0 or end < 0:
        sys.exit("شكل ملف المحلات مش مفهوم: " + path)
    body = text[start:end + 1]                       # الكائن لوحده
    body = re.sub(r"(\w+):", r'"\1":', body)         # nameAr: -> "nameAr":
    body = re.sub(r",(\s*[}\]])", r"\1", body)       # نشيل الفاصلة الأخيرة قبل } أو ]
    try:
        return json.loads(body)  # دلوقتي بقى JSON سليم
    except json.JSONDecodeError as e:
        sys.exit("مش عارف أقرأ ملف المحلات: " + str(e))


def slug(name):
    """بتحوّل اسم المحل لاسم ملف آمن: مسافات وعلامات -> شرطة."""
    s = re.sub(r"[^A-Za-z0-9]+", "-", str(name)).strip("-").lower()
    return s or "shop"


# --- 2) تجهيز صورة واحدة -----------------------------------------------------
def prepare_one(src_path, dst_path, size):
    """بتفتح صورة، بتحطها في مربع بمقاس واحد من غير ما تشوّهها، وبتحفظها PNG."""
    img = Image.open(src_path)      # فتح الصورة
    img = img.convert("RGBA")       # تحويلها لصيغة فيها شفافية
    img.thumbnail((size, size), Image.LANCZOS)  # تصغير مع الحفاظ على النسبة (أعلى جودة)
    canvas = Image.new("RGBA", (size, size), (255, 255, 255, 0))  # مربع فاضي شفاف
    x = (size - img.width) // 2     # مكان الصورة أفقيًا في النص
    y = (size - img.height) // 2    # مكانها رأسيًا في النص
    canvas.paste(img, (x, y), img)  # نلزق الصورة في النص
    canvas.save(dst_path, "PNG", optimize=True)  # نحفظها PNG مضغوطة
    return canvas.size              # نرجّع المقاس النهائي


def file_hash(path):
    """بتحسب بصمة الملف (sha256) عشان نقدر نتأكد إن الصورة ما اتغيرتش."""
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):  # بنقرأ الملف على قطع صغيرة
            h.update(chunk)
    return h.hexdigest()


# --- 3) نقطة البداية ---------------------------------------------------------
def main():
    parser = argparse.ArgumentParser(description="تجهيز صور المحلات لمقاس واحد وأسماء منظّمة.")
    parser.add_argument("--input", required=True, help="فولدر الصور الأصلية")
    parser.add_argument("--output", required=True, help="فولدر الصور الجاهزة")
    parser.add_argument("--size", type=int, default=DEFAULT_SIZE, help="مقاس المربع بالبكسل (افتراضي 600)")
    parser.add_argument("--shops", help="مسار shops-data.js (اختياري) لجلب الاسم العربي")
    parser.add_argument("--csv", default="images-report.csv", help="مسار ملف CSV الناتج")
    args = parser.parse_args()

    if not os.path.isdir(args.input):  # الفولدر لازم يكون موجود
        sys.exit("مش لاقي فولدر الصور: " + args.input)
    if args.size < 100 or args.size > 4000:  # حماية من مقاس غلط
        sys.exit("المقاس لازم يكون بين 100 و 4000 بكسل.")

    shops = load_shops(args.shops)  # بيانات المحلات (لو اتبعتت)
    os.makedirs(args.output, exist_ok=True)  # نعمل فولدر الخروج لو مش موجود

    exts = (".jpg", ".jpeg", ".png", ".webp", ".bmp")  # الصيغ المقبولة
    files = sorted(f for f in os.listdir(args.input) if f.lower().endswith(exts))  # الصور
    if not files:  # لو مفيش صور
        sys.exit("مفيش صور في الفولدر: " + args.input)

    rows = []      # صفوف CSV
    used = {}      # عشان ما نكررش نفس اسم الملف
    for name in files:  # صورة صورة
        base = os.path.splitext(name)[0]        # اسم المحل من اسم الملف
        rec = shops.get(base) or {}             # بياناته لو موجودة
        out_name = "shop-" + slug(base) + ".png"  # الاسم المنظّم الجديد
        if out_name in used:                    # لو الاسم اتكرر
            used[out_name] += 1
            out_name = "shop-" + slug(base) + "-" + str(used[out_name]) + ".png"
        else:
            used[out_name] = 1
        src = os.path.join(args.input, name)     # مسار الصورة الأصلية
        dst = os.path.join(args.output, out_name)  # مسار الصورة الجديدة
        try:
            w, h = prepare_one(src, dst, args.size)  # التجهيز
        except Exception as e:                   # صورة تالفة مثلًا
            print("تحذير: مش قادر أجهّز " + name + " — " + str(e))
            continue
        rows.append({
            "shop_en": base,                                          # اسم المحل بالإنجليزي
            "shop_ar": rec.get("nameAr", ""),                          # الاسم بالعربي
            "original_file": name,                                     # الملف الأصلي
            "output_file": out_name,                                   # الملف الجديد
            "width": w, "height": h,                                   # المقاس
            "size_kb": round(os.path.getsize(dst) / 1024, 1),          # الحجم بالكيلوبايت
            "sha256": file_hash(dst)[:16],                             # أول 16 حرف من البصمة
        })

    if not rows:  # لو كل الصور فشلت
        sys.exit("مفيش ولا صورة اتجهّزت. راجع الصور في الفولدر.")

    with open(args.csv, "w", newline="", encoding="utf-8-sig") as f:  # utf-8-sig عشان إكسل يفتح العربي
        writer = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
        writer.writeheader()      # سطر العناوين
        writer.writerows(rows)    # الصفوف

    print("تم تجهيز %d صورة بمقاس %d×%d." % (len(rows), args.size, args.size))
    print("الصور في: " + args.output)
    print("ملف البيانات: " + args.csv)


if __name__ == "__main__":
    main()
