سكربتات مشوار — (c) Ahmed Elsherif
===================================

أربع سكربتات بايثون، كل واحد بيشتغل لوحده من غير ما يحتاج التاني.
كل الملفات موجودة في فولدر scripts/ جوه ريبو Mishwar-v4.


1) 01_order_analysis.py — تحليل الطلبات
   بيقرأ ملف طلبات (JSON) ويطلّع تقرير: أكتر المحلات طلبًا، أكتر الساعات
   اللي فيها طلبات، متوسط قيمة الطلب، والأصناف الأكثر طلبًا.
   بيشتغل بـ:
     python 01_order_analysis.py --orders orders.json
     python 01_order_analysis.py --orders orders.json --out report.txt
   محتاج: ملف orders.json فقط. مفيش مكتبات برّه بايثون.


2) 02_image_batch.py — تجهيز صور المحلات
   بياخد فولدر صور بمقاسات مختلفة ويطلّع نسخة موحّدة (مربع 600×600 افتراضي)
   بأسماء منظّمة shop-<اسم-المحل>.png، ومعاها ملف CSV بكل البيانات.
   بيشتغل بـ:
     pip install Pillow
     python 02_image_batch.py --input raw-images --output images/shops
   محتاج: فولدر صور، ومكتبة Pillow. (اختياري: --shops shops-data.js
   عشان يجيب الاسم العربي في ملف CSV).


3) 03_daily_backup.py — نسخة احتياطية يومية
   بيسحب بيانات Firestore كلها ويحفظها في ملف باسم تاريخ اليوم:
   backups/mishwar-2026-12-10.json
   بيشتغل بـ:
     pip install google-cloud-firestore
     python 03_daily_backup.py --key serviceAccount.json
   محتاج: ملف مفتاح خدمة من Firebase Console (Project settings -> Service
   accounts -> Generate new private key). المفتاح ده سر — مينفعش يتحط في
   الكود ولا يترفع على جيت هاب.


4) 04_distance_grouping.py — المسافات وتجميع الطلبات
   بيحسب المسافة بين المحل والمندوب، وبيجمّع الطلبات القريبة من بعض في
   مجموعات عشان مندوب واحد ياخد أكتر من طلب في نفس المشوار.
   بيشتغل بـ:
     python 04_distance_grouping.py --orders orders.json --shops shops-data.js --radius 500
   محتاج: ملف طلبات فيه إحداثيات (shopLat/shopLng أو lat/lng).


ملاحظات عامة
------------
- كل سكربت بيقولك بالعربي إيه الملف الناقص لو شغّلته من غير الملفات المطلوبة.
- السكربتات ملهاش أي مفاتيح أو أسرار جوه الكود.
- ملف الطلبات اللي بيطلّعه السكربت رقم 3 يشتغل مع السكربتات 1 و 4 على طول.
- إصدار بايثون: 3.8 أو أحدث.
