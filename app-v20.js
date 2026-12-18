
      /* =====================================================================
   مشوار — Mishwar
   موقع توصيل الطلبات (مطاعم، حلويات، كافيهات، بقالة، صيدليات)
   من تصميم وبرمجة: Ahmed Elsherif
   ---------------------------------------------------------------------
   الملف متقسم أقسام مرقّمة، وكل قسم فوقه كومنت بيقول هو بيعمل إيه.
   لو هتعدل حاجة: دوّر على القسم الأول، وبعدها غيّر جواه بس.
   ===================================================================== */

      /* ---------------------------------------------------------------------
   [1] بيانات الأكلات والمحلات
   أسماء الأكلات وأسعارها، وقايمة المحلات والتصنيفات.
   --------------------------------------------------------------------- */

      var DISHES = {
        burger: [
          ["Classic Burger", "🍔", 85, 20],
          ["Cheeseburger", "🍔", 95, 35],
          ["Double Burger", "🍔", 130, 10],
          ["Crispy Fries", "🍟", 35, 45],
          ["Chicken Burger", "🥪", 90, 30],
          ["Cola", "🥤", 20, 5],
        ],
        pizza: [
          ["Margherita Pizza", "🍕", 120, 15],
          ["Pepperoni Pizza", "🍕", 150, 5],
          ["Veggie Pizza", "🥗", 130, 100],
          ["Garlic Bread", "🥖", 45, 35],
          ["Pasta", "🍝", 90, 45],
          ["Soft Drink", "🥤", 20, 5],
        ],
        chicken: [
          ["Fried Chicken Bucket", "🍗", 220, 25],
          ["Chicken Wrap", "🌯", 75, 40],
          ["Chicken Strips", "🍗", 110, 30],
          ["Fries", "🍟", 35, 45],
          ["Coleslaw", "🥗", 25, 100],
          ["Cola", "🥤", 20, 5],
        ],
        koshary: [
          ["Koshary Bowl", "🍲", 45, 30],
          ["Large Koshary", "🍲", 65, 25],
          ["Extra Fried Onions", "🧅", 15, 40],
          ["Rice Pudding", "🍮", 30, 45],
          ["Lentil Soup", "🥣", 25, 35],
        ],
        grill: [
          ["Mixed Grill", "🍖", 250, 10],
          ["Kofta", "🍢", 140, 15],
          ["Shish Tawook", "🍗", 160, 35],
          ["Rice", "🍚", 40, 50],
          ["Tahini Salad", "🥗", 30, 100],
          ["Baladi Bread", "🫓", 10, 40],
        ],
        mandi: [
          ["Chicken Mandi", "🍗", 180, 30],
          ["Lamb Mandi", "🍖", 280, 15],
          ["Mandi Rice", "🍚", 50, 50],
          ["Green Salad", "🥗", 25, 100],
          ["Mint Tea", "🍵", 15, 120],
        ],
        egyptian: [
          ["Fatta", "🍲", 130, 25],
          ["Molokhia", "🥬", 90, 110],
          ["Stuffed Grape Leaves", "🍃", 85, 120],
          ["Falafel", "🧆", 30, 40],
          ["Rice with Vermicelli", "🍚", 35, 50],
        ],
        fastfood: [
          ["Chicken Shawarma", "🌯", 70, 30],
          ["Beef Shawarma", "🌯", 85, 20],
          ["Falafel Sandwich", "🥙", 25, 45],
          ["Liver Sandwich", "🥪", 40, 15],
          ["Fries", "🍟", 30, 45],
          ["Mango Juice", "🧃", 25, 35],
        ],
        sandwich: [
          ["Chicken Sandwich", "🥪", 60, 35],
          ["Beef Sandwich", "🥪", 75, 15],
          ["Club Sandwich", "🥪", 85, 45],
          ["Fries", "🍟", 30, 45],
          ["Orange Juice", "🧃", 25, 30],
        ],
        grocery: [
          ["Fresh Milk 1L", "🥛", 42, 200],
          ["Eggs (12)", "🥚", 75, 40],
          ["Baladi Bread", "🍞", 10, 35],
          ["Tomatoes 1kg", "🍅", 22, 5],
          ["Bananas 1kg", "🍌", 35, 50],
          ["Rice 1kg", "🍚", 38, 45],
          ["Olive Oil", "🫒", 160, 80],
          ["Cheese 250g", "🧀", 55, 45],
        ],
        pharmacy: [
          ["Vitamin C", "💊", 55, 40],
          ["Pain Relief Tablets", "💊", 30, 200],
          ["Hand Sanitizer", "🧴", 40, 190],
          ["Face Masks (10)", "😷", 25, 200],
          ["Bandages", "🩹", 20, 15],
          ["Sunscreen SPF50", "🧴", 190, 45],
        ],
        flowers: [
          ["Red Roses Bouquet", "🌹", 350, 350],
          ["Pink Tulips", "🌷", 280, 330],
          ["Sunflowers", "🌻", 220, 45],
          ["Mixed Bouquet", "💐", 300, 300],
          ["Orchid Plant", "🪻", 420, 270],
          ["Small Cactus", "🌵", 90, 120],
        ],
        bakery: [
          ["Butter Croissant", "🥐", 35, 35],
          ["Baguette", "🥖", 25, 40],
          ["Chocolate Cake Slice", "🍰", 65, 20],
          ["Sourdough Loaf", "🍞", 55, 35],
          ["Cinnamon Roll", "🥐", 40, 30],
          ["Fruit Tart", "🥧", 60, 10],
        ],
        coffee: [
          ["Latte", "☕", 65, 30],
          ["Cappuccino", "☕", 60, 25],
          ["Iced Coffee", "🧋", 70, 40],
          ["Mocha", "☕", 75, 20],
          ["Cheesecake Slice", "🍰", 80, 45],
          ["Chocolate Muffin", "🧁", 45, 15],
        ],
        oriental: [
          ["Basbousa", "🍯", 40, 40],
          ["Konafa", "🍮", 60, 35],
          ["Baklava Box", "🥧", 150, 30],
          ["Om Ali", "🥣", 50, 45],
          ["Mixed Oriental Box", "🎁", 220, 20],
        ],
        icecream: [
          ["Vanilla Scoop", "🍨", 35, 50],
          ["Chocolate Scoop", "🍫", 35, 25],
          ["Strawberry Sundae", "🍧", 70, 350],
          ["Ice Cream Cone", "🍦", 30, 40],
          ["Milkshake", "🥤", 65, 330],
        ],
        donut: [
          ["Glazed Doughnut", "🍩", 25, 40],
          ["Chocolate Doughnut", "🍩", 30, 25],
          ["Box of 6", "🍩", 140, 35],
          ["Cinnamon Roll", "🥐", 45, 30],
          ["Iced Latte", "🧋", 60, 35],
        ],
        electronics: [
          ["Wireless Earbuds", "🎧", 650, 230],
          ["Smartphone", "📱", 8500, 215],
          ["Power Bank 10000mAh", "🔋", 420, 120],
          ["Smart Watch", "⌚", 1400, 200],
          ["Laptop", "💻", 15000, 210],
          ["Phone Case", "📱", 90, 260],
        ],
        appliances: [
          ["Air Fryer", "🍳", 2200, 20],
          ["Blender", "🥤", 950, 340],
          ["Standing Fan", "🌀", 1100, 200],
          ["Microwave", "📦", 3200, 215],
          ["Electric Kettle", "☕", 450, 10],
          ["Smart TV 43in", "📺", 9500, 225],
        ],
      };
      var SHOPMAP = [
        [/abu basel|أبو باسل/i, "syrian"],
        [/tabali|sobhy|grill/i, "grill"],
        [/heart attack|mcdonald|hardee/i, "burger"],
        [/abu tarek/i, "koshary"],
        [/mandi/i, "mandi"],
        [/b laban/i, "egyptian"],
        [/mo'men/i, "fastfood"],
        [/pizza/i, "pizza"],
        [/kfc/i, "chicken"],
        [/cook door/i, "sandwich"],
        [/baskin|cold stone|gelato/i, "icecream"],
        [/krispy|cinnabon/i, "donut"],
        [/el abd|mandarine/i, "oriental"],
        [/fresh electric|tornado|araby/i, "appliances"],
      ];
      var CATDEF = {
        restaurants: "fastfood",
        groceries: "grocery",
        pharmacy: "pharmacy",
        flowers: "flowers",
        bakery: "bakery",
        coffee: "coffee",
        sweets: "oriental",
        shops: "electronics",
      };
      var CATNAME = {
        restaurants: "Restaurants",
        groceries: "Groceries",
        pharmacy: "Pharmacies",
        flowers: "Flower Shops",
        bakery: "Bakeries",
        coffee: "Coffee Shops",
        sweets: "Sweets",
        shops: "Shops",
      };
      var SHOPS = [];

      var ALIAS = {
        burger: "burger hamburger برجر همبرجر وجبات سريعة",
        pizza: "pizza بيتزا ايطالي",
        chicken: "chicken فراخ دجاج بروست",
        koshary: "koshary kushari كشري كشرى",
        grill: "grill kebab مشويات كفتة كباب",
        mandi: "mandi مندي رز",
        egyptian: "egyptian اكل مصري فتة ملوخية",
        fastfood: "fast food shawarma شاورما فلافل سريع",
        sandwich: "sandwich ساندوتش سندوتش",
        grocery: "grocery supermarket سوبر ماركت بقالة خضار فاكهة",
        pharmacy: "pharmacy medicine صيدلية دواء",
        flowers: "flowers roses ورد زهور بوكيه",
        bakery: "bakery bread cake مخبز عيش خبز كيك",
        coffee: "coffee cafe قهوة كافيه لاتيه",
        oriental: "sweets oriental حلويات شرقي كنافة بسبوسة",
        icecream: "ice cream icecream ايس كريم جيلاتي آيس كريم",
        donut: "donut doughnut sweets دونات حلويات",
        electronics: "electronics mobile phone laptop الكترونيات موبايل لابتوب",
        appliances: "appliances home اجهزة كهربائية تلاجة",
      };
      var CATAR = {
        restaurants: "مطاعم مطعم اكل",
        groceries: "بقالة سوبر ماركت",
        pharmacy: "صيدليات صيدلية",
        flowers: "ورد محلات ورد",
        bakery: "مخابز مخبز",
        coffee: "قهوة كافيهات",
        sweets: "حلويات",
        shops: "محلات",
      };
      /* =====================================================================
   [3-ب] قايمة الأقسام الجديدة (CATS)
   كل قسم هنا بيتولد لوحده: صفحته، الكروت اللي جواه، والكارت بتاعه في
   الرئيسية وفي صفحة الخدمات. عشان تضيف أو تشيل أو تغيّر اسم قسم:
   عدّل عنصر واحد هنا وبس.
   key: الرابط (#/key) | en/ar: اسم القسم | tag/arTag: السطر الصغير فوق الاسم
   theme: نوع الأصناف اللي بتتعرض | sub/arSub: الوصف تحت اسم المحل
   mins: وقت التوصيل | desc/arDesc: سطر في صفحة الخدمات | alias: كلمات البحث
   dishes: [الاسم, الإيموجي, السعر, الشعبية, الاسم بالعربي]
   shops: [اسم المحل, الاسم بالعربي]
   ===================================================================== */
      var CATS = [
        {
          key: "fruitveg",
          en: "Fruit & Vegetables",
          ar: "خضار وفاكهة",
          tag: "Fresh",
          arTag: "طازج",
          theme: "produce",
          sub: "Fruit and veg",
          arSub: "خضار وفاكهة",
          mins: "20-30 min",
          desc: "Fresh fruit and vegetables from the market",
          arDesc: "فاكهة وخضار طازة من السوق",
          alias: "fruit vegetables produce خضار فاكهة خضروات سوق الخضار",
          dishes: [
            ["Tomatoes 1kg", "🍅", 22, 60, "طماطم 1 كجم"],
            ["Potatoes 1kg", "🥔", 18, 55, "بطاطس 1 كجم"],
            ["Cucumber 1kg", "🥒", 16, 45, "خيار 1 كجم"],
            ["Oranges 1kg", "🍊", 30, 50, "برتقان 1 كجم"],
            ["Apples 1kg", "🍎", 55, 35, "تفاح 1 كجم"],
            ["Watermelon", "🍉", 40, 40, "بطيخ"],
            ["Lettuce", "🥬", 12, 30, "خس"],
          ],
          shops: [
            ["Khodeir Fruit Shop", "خضار خضير"],
            ["Sabah El Kheir Veg", "صباح الخير خضار"],
            ["El Sayed Fruit Market", "محل السيد للفاكهة"],
            ["Abo Zeid Vegetables", "أبو زيد خضار"],
            ["Tanta Fruit", "فاكهة طنطا"],
            ["Alex Veg", "خضار إسكندرية"],
          ],
        },
        {
          key: "household",
          en: "Household Goods",
          ar: "مستلزمات البيت",
          tag: "Home needs",
          arTag: "مستلزمات البيت",
          theme: "household",
          sub: "Household goods",
          arSub: "مستلزمات البيت",
          mins: "25-35 min",
          desc: "Cleaning and home supplies",
          arDesc: "منظفات ومستلزمات البيت",
          alias: "household cleaning detergent منظفات مستلزمات البيت صابون",
          dishes: [
            ["Dishwashing Liquid", "🧴", 45, 50, "سائل غسيل الأطباق"],
            ["Laundry Powder 3kg", "🧺", 180, 40, "مسحوق غسيل 3 كجم"],
            ["Paper Towels", "🧻", 40, 45, "مناديل مطبخ"],
            ["Garbage Bags", "🗑️", 35, 40, "أكياس زبالة"],
            ["Floor Cleaner", "🧽", 55, 35, "منظف أرضيات"],
            ["Dish Sponge", "🧼", 15, 30, "ليفة أطباق"],
          ],
          shops: [
            ["El Nasr Cleaning", "النصر للمنظفات"],
            ["Dar El Adawat", "دار الأدوات"],
            ["Home Plus Market", "هوم بلس ماركت"],
            ["El Amal Paper", "الأمل للمناديل"],
            ["Kafr Home", "بيت كفر الشيخ"],
            ["Damanhur Home", "بيت دمنهور"],
          ],
        },
        {
          key: "water",
          en: "Water & Drinks",
          ar: "مياه ومشروبات",
          tag: "Drinks",
          arTag: "مشروبات",
          theme: "drinks",
          sub: "Water and drinks",
          arSub: "مياه ومشروبات",
          mins: "15-25 min",
          desc: "Water, juice and soft drinks",
          arDesc: "مياه وعصير ومشروبات غازية",
          alias: "water drinks juice مياه ميه عصير مشروبات غازية",
          dishes: [
            ["Water 1.5L", "💧", 6, 90, "مياه 1.5 لتر"],
            ["Water 6 Pack", "💧", 30, 70, "مياه 6 قزاز"],
            ["Pepsi 1L", "🥤", 20, 60, "بيبسي 1 لتر"],
            ["Mango Juice", "🥭", 25, 45, "عصير مانجو"],
            ["Orange Juice", "🍊", 30, 40, "عصير برتقان"],
            ["Sparkling Water", "🫧", 18, 25, "مياه فوارة"],
          ],
          shops: [
            ["Delta Water", "دلتا مياه"],
            ["El Baraka Drinks", "البركة مشروبات"],
            ["Aqua Abu Humus", "أكوا أبو حمص"],
            ["Fresh Juice Corner", "عصير فريش"],
            ["Damanhur Water", "مياه دمنهور"],
            ["Kafr Water", "مياه كفر الشيخ"],
          ],
        },
        {
          key: "meat",
          en: "Meat & Poultry",
          ar: "لحمة وفراخ",
          tag: "Butcher",
          arTag: "جزارة",
          theme: "meat",
          sub: "Meat and poultry",
          arSub: "لحمة وفراخ",
          mins: "30-40 min",
          desc: "Fresh meat and chicken",
          arDesc: "لحمة وفراخ طازة",
          alias: "meat chicken poultry butcher لحمة لحوم فراخ دجاج جزار",
          dishes: [
            ["Beef 1kg", "🥩", 420, 45, "لحمة بقري 1 كجم"],
            ["Minced Beef 1kg", "🥩", 390, 40, "لحمة مفرومة 1 كجم"],
            ["Chicken 1kg", "🍗", 145, 60, "فراخ 1 كجم"],
            ["Chicken Breast 1kg", "🍗", 165, 45, "صدور فراخ 1 كجم"],
            ["Lamb 1kg", "🍖", 480, 30, "ضاني 1 كجم"],
            ["Kofta 1kg", "🥩", 350, 35, "كفتة 1 كجم"],
          ],
          shops: [
            ["El Gazzar", "الجزار"],
            ["Sabah Chicken", "صباح فراخ"],
            ["El Wafaa Meat", "الوفاء لحوم"],
            ["Tarek Poultry", "طارق دواجن"],
            ["Abu Humus Meat", "لحمة أبو حمص"],
            ["Damanhur Poultry", "فراخ دمنهور"],
          ],
        },
        {
          key: "baby",
          en: "Baby Needs",
          ar: "مستلزمات البيبي",
          tag: "Baby",
          arTag: "بيبي",
          theme: "baby",
          sub: "Baby needs",
          arSub: "مستلزمات البيبي",
          mins: "30-40 min",
          desc: "Nappies, wipes and baby food",
          arDesc: "بامبرز ومناديل وأكل بيبي",
          alias: "baby nappy diapers wipes milk بيبي بامبرز حفاضات مناديل",
          dishes: [
            ["Nappies Pack", "🧷", 260, 50, "بامبرز"],
            ["Baby Wipes", "🧻", 45, 55, "مناديل بيبي"],
            ["Baby Milk 400g", "🍼", 210, 45, "لبن بيبي 400 جم"],
            ["Baby Shampoo", "🧴", 85, 30, "شامبو بيبي"],
            ["Baby Lotion", "🧴", 95, 25, "لوشن بيبي"],
            ["Baby Food Jar", "🥣", 40, 35, "برطمان أكل بيبي"],
          ],
          shops: [
            ["Baby Care", "بيبي كير"],
            ["El Tefl World", "عالم الطفل"],
            ["Mama Store", "ماما ستور"],
            ["Happy Baby", "بيبي سعيد"],
            ["Abu Humus Baby", "بيبي أبو حمص"],
            ["Tanta Baby", "بيبي طنطا"],
          ],
        },
        {
          key: "laptop",
          en: "Laptop Accessories",
          ar: "اكسسوارات لابتوب",
          tag: "Tech",
          arTag: "تك",
          theme: "laptopacc",
          sub: "Laptop accessories",
          arSub: "اكسسوارات لابتوب",
          mins: "30-40 min",
          desc: "Bags, mice and chargers for laptops",
          arDesc: "شنط وماوس وشواحن للابتوب",
          alias: "laptop accessories tech لابتوب اكسسوارات شنطة ماوس شاحن",
          dishes: [
            ["Laptop Sleeve 15in", "\ud83d\udcbb", 180, 40, "شنطة لابتوب 15 بوصة"],
            ["Wireless Mouse", "\ud83d\uddb1\ufe0f", 250, 50, "ماوس وايرلس"],
            ["USB-C Hub", "\ud83d\udd0c", 320, 35, "هابل USB-C"],
            ["Laptop Stand", "\ud83d\udcd0", 220, 30, "ستاند لابتوب"],
            ["65W Charger", "\ud83d\udd0c", 350, 25, "شاحن 65 وات"],
            ["Keyboard Cover", "\u2328\ufe0f", 60, 20, "غطا كيبورد"],
          ],
          shops: [
            ["Tech Corner", "تك كورنر"],
            ["Laptop Store", "لابتوب ستور"],
            ["El Mohandes Tech", "المهندس تك"],
            ["Gadget Point", "جادجت بوينت"],
            ["Kafr Tech", "تك كفر الشيخ"],
            ["Alex Tech", "تك إسكندرية"],
          ],
        },
        {
          key: "menswear",
          en: "Men's Clothing",
          ar: "ملابس رجالي",
          tag: "Fashion",
          arTag: "ملابس",
          theme: "menswear",
          sub: "Men's clothing",
          arSub: "ملابس رجالي",
          mins: "35-45 min",
          desc: "Shirts, jeans and everyday wear",
          arDesc: "قمصان وجينز ولبس يومي",
          alias: "men clothing fashion ملابس رجالي قميص بنطلون تيشيرت",
          dishes: [
            ["Cotton T-Shirt", "\ud83d\udc55", 180, 45, "تيشيرت قطن"],
            ["Blue Jeans", "\ud83d\udc56", 450, 40, "جينز ازرق"],
            ["Formal Shirt", "\ud83d\udc54", 380, 35, "قميص رسمي"],
            ["Polo Shirt", "\ud83d\udc55", 260, 30, "بولو شيرت"],
            ["Winter Sweater", "\ud83e\udde5", 420, 25, "بلوفر شتوي"],
            ["Socks 3 Pack", "\ud83e\udde6", 90, 50, "شرابات 3 فرد"],
          ],
          shops: [
            ["El Nasr Clothes", "النصر للملابس"],
            ["Cotton House", "كوتون هاوس"],
            ["Abo Ahmed Fashion", "أبو أحمد فاشون"],
            ["City Style", "سيتي ستايل"],
            ["Kafr Fashion", "فاشون كفر الشيخ"],
            ["Dawwar Style", "ستايل الدوار"],
          ],
        },
        {
          key: "womenswear",
          en: "Women's Clothing",
          ar: "ملابس نسائية",
          tag: "Fashion",
          arTag: "ملابس",
          theme: "womenswear",
          sub: "Women's clothing",
          arSub: "ملابس نسائية",
          mins: "35-45 min",
          desc: "Dresses, blouses and abayas",
          arDesc: "فساتين وبلايز وعبايات",
          alias: "women clothing fashion ملابس نسائية فستان عبايه بلايز",
          dishes: [
            ["Summer Dress", "\ud83d\udc57", 520, 40, "فستان صيفي"],
            ["Blouse", "\ud83d\udc5a", 290, 35, "بلايز"],
            ["Abaya", "\ud83e\uddd5", 650, 30, "عباية"],
            ["Long Skirt", "\ud83d\udc57", 340, 25, "جيبة طويلة"],
            ["Silk Scarf", "\ud83e\udde3", 150, 30, "ايشارب حرير"],
            ["Handbag", "\ud83d\udc5c", 480, 20, "شنطة يد"],
          ],
          shops: [
            ["Layla Fashion", "ليلى فاشون"],
            ["Rose Wear", "روز وير"],
            ["Nour Boutique", "نور بوتيك"],
            ["El Basha Style", "الباشا ستايل"],
            ["Damanhur Boutique", "بوتيك دمنهور"],
            ["Dawwar Boutique", "بوتيك الدوار"],
          ],
        },
      ];
      var MW_CATIMG = {"fruitveg":"data:image/png;base64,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","household":"data:image/png;base64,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","water":"data:image/png;base64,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","meat":"data:image/png;base64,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","baby":"data:image/png;base64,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","laptop":"data:image/png;base64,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","menswear":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMAAAADACAMAAABlApw1AAAAkFBMVEUOtaYAAAD+/v4QwrECqqkHu7QOtaUA///c9PIAf38OtKVjzsUOtabF7ekOt6gOt6cArp6x5+JHxroAv38A/3961s0AmZkPrZ4OtaUOrqIAzJkQwLEAr6Alu64Pr58Mtp0MsJ0OzbgPwbJbzMKO3NWk4900wLOa4NoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADJlbFkAAAAMHRSTlP+AP/+Bg2OAf8CLf9Q/6zQ////BAL/BS1sMwWT//8QFSokU///////AAAAAAAAAABqS79VAAAHQElEQVR42u2dYXebOgyGRbBx7TFoGpay5K5bu+3e//8Prw1Jk9CEYEnYZmf6sp2cFN4HScaObRkyHlON3onufy9SlvuiKGo4s9p+sC+lfOm+Ina6UUw3Bo6L6EZ2/0rZFoXTm1uDCzt+UhStPHy50WkAaOEEidd2X3U6YdS6L1T79tW5SwodG0ALJ8QYFzD3tJ9TuKAyxoFTGUgAvfrSPXnwNueJ0hyvEgNA2Dw0b5XHk7/iierNMigRHkA5+WUBaPEnRxTl4XIBAbpHVtZ0+T1CXR4cGghAbWwDctnOU60ubFO2UUEAlHTyeR7+RSS566r5AcQc8k8IYmYAG6hiFvkHBOHdInkBqK1N3bnk9wg2nbdqLgDRtTwzm2uRxCwA9pU/X/QM4ijT/ABi5ugZxJHgBthkz1UQ+R1C9WxvyAnQiMxAUDOZaPgArD8LCGzFxDCCSen7I1z4nMLox6RUhinP30Bw/S6XzRQf3AWwA8YCIllhB51UABf+eSyAfEIi3AGQmami6XeJYDJJAbCtP0TU7xLh3hsBxp//M0S353EfwHj8QAI2HkWQvP47BJC+/nECuK3/KyRjX28TQMr5OyWT4db7Kyn9jkD4AAhtIDEzWngAyKzK09KfVzeC6CrANmL/Z6RftJ0KIBLU3xGIaQAqpQb0sjFVUwAaZSBRM6qZALBVVZ6m/rxS2/sAMskEeE8DeQ9AZMkG0OHXlnEAlUlI2uQwkWE4hK/SBqiGw3wYOKDM0wbIy4ELYDDpDsnbYHofUu9C3OtSnANoXbLd59vn1aV9Ybt0qfUNAJHVTA54/LL6YGsuF9QXTSmc62dzwK/VFfv8xOWCc4ITgFZyrvA52ieuPFb6CgBXH+Lx5+qmrbnyWH4E0Oo7z+P5bzViD0+PHPf4fnLBCYDHAd/Wq3H7xOOCDwCKJQPGwoc1jKRSAwCeYeTv1QRjCKOz4SUw9kL/Xa+mGcNL7b1X+g5AdsDj02qyrRlcMASog4TPu1HDqL4E2NC70euVnxFfy7ZbvTkD0KIOrN8S/ENzwaFXDf0yJhNcP9kHpl8aBSxtKEY/keDYkkLXizAQQT81k03Xn4C+H53H0E/zQd73qnsA0m9xeP0kgrw6AhAHAhT9tLaoGxYANYJo+il50McQEKdjqPoJPugnbSBrKL+G0vVToshY8TQADv0Egh6AMBbm0Y9ui7qxMdihWB1ZP9oHtR2Ygc5EdP1oH4hMwyZr4+vHErTZBnbIFODVj3sf2CTYwWaLegtw60f5IK+2G8ClAL9+XBQJ14wmoh/VFtlmNGvzRPQj8iBvLYB/Ds+l35/AZjECYD793nngAPxz+Nd8+h++eWcxAuDa/BGTfkQzhACYjeAB044CZl5sHgKMfisf1ZGYgwClPy9wADMQoPTjAdgJcPoJAMwESP0OAP2zNCcBVj8A5Vd1PgL/9xePcRE8QCzjIYinn4cgpn4Ogrj66QSx9VMJ4uunEaSgn0KQhn48Qaz31xV7QAH8fFw4AM8SunrZADWwLDSLBkAYD/wF+AtwACiXncQliGUDiL8A0QFYFrzGAsDND6QG0C4ZoEVO8iWTA26STywZQGTYie4kALqJ7h1HFscC6JYaYBd7pBBCbrGH5kiCWABuuQ1hwVN0gG7BE8v2qzgA/ZIz2qrFuB6gr1pMAoCjDkkUgOPCV/Li9WgAx6XHDLtA44TQcfE3dfl9JIDT8nuGGIoCcNoAQd6CEieETltQ6JuAIgCcbwKib8OK4YHzbVjkjXARAC42wpG3IoYHGGxFpG4GDQ9Q827HDQ5wZTuuXJYHhhuiiS1paICPW9KJRQGCe+BjUQBaWYbAANfKMtAKY4T2wLXCGKSxcViA66VJSMOCwB64XhyGUp4nLMCN8jyUAkkhAW4XSCKUqArqgdslqvBFwgICjBUJw5dpC+mBsTJt6EJ54QDGC+WhSxWGA7hTqhDbKw0HcK9YJLJcZzCAu+U6kT2KQABTCqbiStaGAZhWshZVNDiQB6YVDcaUbQ4DMLFsM2Z4GQJgeuFsRJciAIBP6XL/SZv5AfyKx3uX7w/gAb/y/b4HKOAWf/vUy/M8QMH3CIv1Z4w9+ej3PMJi+YeILP8Yl+UfpLP8o4yWf5jU8o/zWv6Bass/0m75hwou/1jHP+BgzeUfbbr8w2WXf7zvH3DA8vKPuF7+IeN/wDHv3dKoGeOoix4l/BR5AnTulbMgWPnSL3pwAJmScyD08qXK5gewCBuHwJrOtZO/UQgxGICsD1TbIuU8D9+1PC69smAADsHer2SIJBs75eFyQQEOj8y8VZCjIexfVm8m8255mAAsgruxKSvAOML+SVWa41XiALip8Y7BuJSe7gn3zbowvXpNU0AE6Kf3nZDXdu88cY+i+0K1b18duKSqZwFwDE3/04GUbVEcZOYfhHefFEUrD19uNMe9WQBcq9ToXR/LL1KW+6K4fE/U9oN9KeVLnzs73SimG/8Ps0yJRKiY7xYAAAAASUVORK5CYII=","womenswear":"data:image/png;base64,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"};
      for (var ci = 0; ci < CATS.length; ci++)
        CATS[ci].img = MW_CATIMG[CATS[ci].key] || "images/cat-" + CATS[ci].key + ".png";
      var CAT_PALETTE = ["#0fb5a6"];
      function catLogo(name, seed) {
        var words = String(name)
            .replace(/[^A-Za-z\u0600-\u06FF ]/g, " ")
            .split(/\s+/)
            .filter(function (w) {
              return w;
            }),
          ini = "";
        for (var i = 0; i < words.length && ini.length < 2; i++) ini += words[i].charAt(0).toUpperCase();
        if (!ini) ini = "M";
        var col = CAT_PALETTE[Math.abs(seed) % CAT_PALETTE.length];
        var svg =
          "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 240'><circle cx='120' cy='120' r='120' fill='" +
          col +
          "'/><text x='120' y='124' font-family='Arial,Helvetica,sans-serif' font-size='92' font-weight='700' fill='#ffffff' text-anchor='middle' dominant-baseline='middle'>" +
          ini +
          "</text></svg>";
        return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
      }
      /* =====================================================================
         [v4] سجل المحلات — المصدر الوحيد لبيانات كل محل
         البيانات نفسها في shops-data.js (ملف لوحده) عشان تتعدّل من غير ما نلمس الكود.
         كل سجل: { nameAr, phone, image, app, lat, lng }
         - lat/lng: إحداثيات المحل (دلوقتي وهمية، ولما تيجي الحقيقية بنستبدل الأرقام)
         - phone: رقم واتساب المحل — هو نفسه الرقم اللي بيتبعت له في waLink
         - image: لينك صورة المحل (فاضي = بنرسم لوجو بالحروف)
         - app: لينك تطبيق المحل
         ===================================================================== */
      function shopRec(n) {
        var m = window.MISHWAR_SHOPS || {};
        return (n && m[n]) || null;
      }
      function shopPt(n) {
        var r = shopRec(n);
        return r && typeof r.lat === "number" && typeof r.lng === "number" ? [r.lat, r.lng] : null;
      }
      function shopImg(n, seed) {
        var r = shopRec(n);
        return (r && r.image) || catLogo(n, seed);
      }
      function mwCap(pg, wrap) {
        var cards = wrap.querySelectorAll(".rest-card"),
          btn = pg.querySelector(".mw-more"),
          LIM = 24;
        if (cards.length <= LIM) {
          if (btn) btn.parentNode.removeChild(btn);
          for (var q = 0; q < cards.length; q++) cards[q].style.display = "";
          return;
        }
        var shown = parseInt(wrap.getAttribute("data-shown") || "0", 10) || LIM;
        for (var i = 0; i < cards.length; i++) cards[i].style.display = i < shown ? "" : "none";
        if (!btn) {
          btn = document.createElement("button");
          btn.className = "btn mw-more";
          btn.type = "button";
          btn.textContent = "\u0634\u0648\u0641 \u0627\u0644\u0645\u0632\u064a\u062f";
          btn.addEventListener("click", function () {
            var n = (parseInt(wrap.getAttribute("data-shown") || "0", 10) || LIM) + LIM;
            wrap.setAttribute("data-shown", String(n));
            mwCap(pg, wrap);
          });
          pg.appendChild(btn);
        }
        btn.style.display = shown < cards.length ? "" : "none";
      }
      window.__mwSlim = function (cur) {
        var pages = document.querySelectorAll('.page[id^="page-"]');
        for (var i = 0; i < pages.length; i++) {
          var pg = pages[i], k = pg.id.slice(5);
          if (!CATDEF[k]) continue;
          var wrap = pg.__mwWrap || pg.querySelector(".dgroups") || pg.querySelector(".cat-grid");
          if (!wrap) continue;
          if (k === cur) {
            if (pg.__mwHolder && pg.__mwHolder.parentNode) {
              pg.__mwHolder.parentNode.replaceChild(wrap, pg.__mwHolder);
              pg.__mwHolder = null;
            }
            mwCap(pg, wrap);
          } else if (!pg.__mwWrap) {
            var ph = document.createComment("mw-stash");
            wrap.parentNode.replaceChild(ph, wrap);
            pg.__mwWrap = wrap;
            pg.__mwHolder = ph;
          }
        }
      };
      function buildCats() {
        if (typeof CATS === "undefined" || !CATS.length) return;
        var arMap = {},
          typeMap = {},
          dishMap = {},
          i,
          j;
        for (i = 0; i < CATS.length; i++) {
          var c = CATS[i];
          CATDEF[c.key] = c.theme;
          CATNAME[c.key] = c.en;
          CATAR[c.key] = c.ar;
          ALIAS[c.theme] = c.alias;
          arMap[c.en] = c.ar;
          arMap[c.tag] = c.arTag;
          arMap[c.desc] = c.arDesc;
          typeMap[c.sub] = c.arSub;
          if (!DISHES[c.theme]) {
            var dl = [];
            for (j = 0; j < c.dishes.length; j++) {
              dl.push([c.dishes[j][0], c.dishes[j][1], c.dishes[j][2], c.dishes[j][3]]);
              dishMap[c.dishes[j][0]] = c.dishes[j][4];
            }
            DISHES[c.theme] = dl;
          }
          for (j = 0; j < c.shops.length; j++) arMap[c.shops[j][0]] = c.shops[j][1];
        }
        for (var ek in EXTRA_AR) arMap[ek] = EXTRA_AR[ek];

        /* ---- أبو باسل السوري: منيو حقيقي، صورة لكل صنف، والسعر كما هو مطبوع ---- */
        DISHES.syrian = [];
        (function () {
          var SY = [
            ["ساندوتش شاورما — لارج", "</span><span class=\"ph\"><img class=\"ph-fg\" src=\"images/shops/abu-basel-photo-sandawish-shawarma.jpg?v=3\" alt=\"\" loading=\"lazy\" decoding=\"async\" onload=\"this.classList.add('ld')\" onerror=\"this.classList.add('ld')\"></span><span>", 80, 50, "ساندوتش شاورما — لارج"],
            ["ساندوتش شاورما — إكس لارج", "</span><span class=\"ph\"><img class=\"ph-fg\" src=\"images/shops/abu-basel-photo-sandawish-shawarma.jpg?v=3\" alt=\"\" loading=\"lazy\" decoding=\"async\" onload=\"this.classList.add('ld')\" onerror=\"this.classList.add('ld')\"></span><span>", 90, 50, "ساندوتش شاورما — إكس لارج"],
            ["وجبة شاورما عربي — سنجل (6 قطع)", "</span><span class=\"ph\"><img class=\"ph-fg\" src=\"images/shops/abu-basel-photo-shawarma-arabi-meal.jpg?v=3\" alt=\"\" loading=\"lazy\" decoding=\"async\" onload=\"this.classList.add('ld')\" onerror=\"this.classList.add('ld')\"></span><span>", 115, 50, "وجبة شاورما عربي — سنجل (6 قطع)"],
            ["وجبة شاورما عربي — دبل (12 قطعة)", "</span><span class=\"ph\"><img class=\"ph-fg\" src=\"images/shops/abu-basel-photo-shawarma-arabi-meal.jpg?v=3\" alt=\"\" loading=\"lazy\" decoding=\"async\" onload=\"this.classList.add('ld')\" onerror=\"this.classList.add('ld')\"></span><span>", 190, 50, "وجبة شاورما عربي — دبل (12 قطعة)"],
            ["فطيرة شاورما", "</span><span class=\"ph\"><img class=\"ph-fg\" src=\"images/shops/abu-basel-photo-fatera-extra.jpg?v=3\" alt=\"\" loading=\"lazy\" decoding=\"async\" onload=\"this.classList.add('ld')\" onerror=\"this.classList.add('ld')\"></span><span>", 140, 50, "فطيرة شاورما"],
            ["ماريا شاورما", "</span><span class=\"ph\"><img class=\"ph-fg\" src=\"images/shops/abu-basel-photo-maria-shawarma-1.jpg?v=3\" alt=\"\" loading=\"lazy\" decoding=\"async\" onload=\"this.classList.add('ld')\" onerror=\"this.classList.add('ld')\"></span><span>", 115, 50, "ماريا شاورما"],
            ["فتة شاورما — ميني", "</span><span class=\"ph\"><img class=\"ph-fg\" src=\"images/shops/abu-basel-photo-fattet-shawarma.jpg?v=3\" alt=\"\" loading=\"lazy\" decoding=\"async\" onload=\"this.classList.add('ld')\" onerror=\"this.classList.add('ld')\"></span><span>", 100, 50, "فتة شاورما — ميني"],
            ["فتة شاورما — لارج", "</span><span class=\"ph\"><img class=\"ph-fg\" src=\"images/shops/abu-basel-photo-fattet-shawarma.jpg?v=3\" alt=\"\" loading=\"lazy\" decoding=\"async\" onload=\"this.classList.add('ld')\" onerror=\"this.classList.add('ld')\"></span><span>", 120, 50, "فتة شاورما — لارج"],
            ["فتة شاورما — إكس لارج", "</span><span class=\"ph\"><img class=\"ph-fg\" src=\"images/shops/abu-basel-photo-fattet-shawarma.jpg?v=3\" alt=\"\" loading=\"lazy\" decoding=\"async\" onload=\"this.classList.add('ld')\" onerror=\"this.classList.add('ld')\"></span><span>", 130, 50, "فتة شاورما — إكس لارج"],
            ["فتة شاورما — جامبو", "</span><span class=\"ph\"><img class=\"ph-fg\" src=\"images/shops/abu-basel-photo-fattet-shawarma.jpg?v=3\" alt=\"\" loading=\"lazy\" decoding=\"async\" onload=\"this.classList.add('ld')\" onerror=\"this.classList.add('ld')\"></span><span>", 165, 50, "فتة شاورما — جامبو"],
            ["فتة فاهيتا — ميني", "</span><span class=\"ph\"><img class=\"ph-fg\" src=\"images/shops/abu-basel-photo-fattet-fahita.jpg?v=3\" alt=\"\" loading=\"lazy\" decoding=\"async\" onload=\"this.classList.add('ld')\" onerror=\"this.classList.add('ld')\"></span><span>", 100, 50, "فتة فاهيتا — ميني"],
            ["فتة فاهيتا — لارج", "</span><span class=\"ph\"><img class=\"ph-fg\" src=\"images/shops/abu-basel-photo-fattet-fahita.jpg?v=3\" alt=\"\" loading=\"lazy\" decoding=\"async\" onload=\"this.classList.add('ld')\" onerror=\"this.classList.add('ld')\"></span><span>", 120, 50, "فتة فاهيتا — لارج"],
            ["فتة فاهيتا — إكس لارج", "</span><span class=\"ph\"><img class=\"ph-fg\" src=\"images/shops/abu-basel-photo-fattet-fahita.jpg?v=3\" alt=\"\" loading=\"lazy\" decoding=\"async\" onload=\"this.classList.add('ld')\" onerror=\"this.classList.add('ld')\"></span><span>", 130, 50, "فتة فاهيتا — إكس لارج"],
            ["فتة فاهيتا — جامبو", "</span><span class=\"ph\"><img class=\"ph-fg\" src=\"images/shops/abu-basel-photo-fattet-fahita.jpg?v=3\" alt=\"\" loading=\"lazy\" decoding=\"async\" onload=\"this.classList.add('ld')\" onerror=\"this.classList.add('ld')\"></span><span>", 165, 50, "فتة فاهيتا — جامبو"],
            ["بيتزا مشكل جبن — صغير", "</span><span class=\"ph\"><img class=\"ph-fg\" src=\"images/shops/abu-basel-photo-pizza-mix-cheese.jpg?v=3\" alt=\"\" loading=\"lazy\" decoding=\"async\" onload=\"this.classList.add('ld')\" onerror=\"this.classList.add('ld')\"></span><span>", 125, 50, "بيتزا مشكل جبن — صغير"],
            ["بيتزا مشكل جبن — كبير", "</span><span class=\"ph\"><img class=\"ph-fg\" src=\"images/shops/abu-basel-photo-pizza-mix-cheese.jpg?v=3\" alt=\"\" loading=\"lazy\" decoding=\"async\" onload=\"this.classList.add('ld')\" onerror=\"this.classList.add('ld')\"></span><span>", 150, 50, "بيتزا مشكل جبن — كبير"],
            ["بيتزا سجق — صغير", "</span><span class=\"ph\"><img class=\"ph-fg\" src=\"images/shops/abu-basel-photo-pizza-sogok.jpg?v=3\" alt=\"\" loading=\"lazy\" decoding=\"async\" onload=\"this.classList.add('ld')\" onerror=\"this.classList.add('ld')\"></span><span>", 145, 50, "بيتزا سجق — صغير"],
            ["بيتزا سجق — كبير", "</span><span class=\"ph\"><img class=\"ph-fg\" src=\"images/shops/abu-basel-photo-pizza-sogok.jpg?v=3\" alt=\"\" loading=\"lazy\" decoding=\"async\" onload=\"this.classList.add('ld')\" onerror=\"this.classList.add('ld')\"></span><span>", 175, 50, "بيتزا سجق — كبير"],
            ["بيتزا بسطرمة — صغير", "</span><span class=\"ph\"><img class=\"ph-fg\" src=\"images/shops/abu-basel-photo-pizza-basturma.jpg?v=3\" alt=\"\" loading=\"lazy\" decoding=\"async\" onload=\"this.classList.add('ld')\" onerror=\"this.classList.add('ld')\"></span><span>", 145, 50, "بيتزا بسطرمة — صغير"],
            ["بيتزا بسطرمة — كبير", "</span><span class=\"ph\"><img class=\"ph-fg\" src=\"images/shops/abu-basel-photo-pizza-basturma.jpg?v=3\" alt=\"\" loading=\"lazy\" decoding=\"async\" onload=\"this.classList.add('ld')\" onerror=\"this.classList.add('ld')\"></span><span>", 170, 50, "بيتزا بسطرمة — كبير"],
            ["بيتزا ميكس شاورما وشيش — صغير", "</span><span class=\"ph\"><img class=\"ph-fg\" src=\"images/shops/abu-basel-photo-pizza-abu-basel.jpg?v=3\" alt=\"\" loading=\"lazy\" decoding=\"async\" onload=\"this.classList.add('ld')\" onerror=\"this.classList.add('ld')\"></span><span>", 180, 50, "بيتزا ميكس شاورما وشيش — صغير"],
            ["بيتزا ميكس شاورما وشيش — كبير", "</span><span class=\"ph\"><img class=\"ph-fg\" src=\"images/shops/abu-basel-photo-pizza-abu-basel.jpg?v=3\" alt=\"\" loading=\"lazy\" decoding=\"async\" onload=\"this.classList.add('ld')\" onerror=\"this.classList.add('ld')\"></span><span>", 200, 50, "بيتزا ميكس شاورما وشيش — كبير"],
            ["ساندوتش بانيه", "</span><span class=\"ph\"><img class=\"ph-fg\" src=\"images/shops/abu-basel-photo-sandawish-baniah-crispy.jpg?v=3\" alt=\"\" loading=\"lazy\" decoding=\"async\" onload=\"this.classList.add('ld')\" onerror=\"this.classList.add('ld')\"></span><span>", 95, 50, "ساندوتش بانيه"],
            ["ساندوتش كريسبي", "</span><span class=\"ph\"><img class=\"ph-fg\" src=\"images/shops/abu-basel-photo-sandawish-baniah-crispy.jpg?v=3\" alt=\"\" loading=\"lazy\" decoding=\"async\" onload=\"this.classList.add('ld')\" onerror=\"this.classList.add('ld')\"></span><span>", 95, 50, "ساندوتش كريسبي"],
            ["ساندوتش فاهيتا", "</span><span class=\"ph\"><img class=\"ph-fg\" src=\"images/shops/abu-basel-photo-sandawish-fahita.jpg?v=3\" alt=\"\" loading=\"lazy\" decoding=\"async\" onload=\"this.classList.add('ld')\" onerror=\"this.classList.add('ld')\"></span><span>", 95, 50, "ساندوتش فاهيتا"],
            ["بشاميل شاورما — صغير", "</span><span class=\"ph\"><img class=\"ph-fg\" src=\"images/shops/abu-basel-photo-bechamel-shawarma.jpg?v=3\" alt=\"\" loading=\"lazy\" decoding=\"async\" onload=\"this.classList.add('ld')\" onerror=\"this.classList.add('ld')\"></span><span>", 90, 50, "بشاميل شاورما — صغير"],
            ["بشاميل شاورما — كبير", "</span><span class=\"ph\"><img class=\"ph-fg\" src=\"images/shops/abu-basel-photo-bechamel-shawarma.jpg?v=3\" alt=\"\" loading=\"lazy\" decoding=\"async\" onload=\"this.classList.add('ld')\" onerror=\"this.classList.add('ld')\"></span><span>", 120, 50, "بشاميل شاورما — كبير"],
          ];
          for (var si = 0; si < SY.length; si++) {
            DISHES.syrian.push([SY[si][0], SY[si][1], SY[si][2], SY[si][3]]);
            dishMap[SY[si][0]] = SY[si][4];
          }
        })();

        window.MW_CATS_AR = { ar: arMap, type: typeMap, dish: dishMap };
        if (window.mishwarAR) window.mishwarAR(window.MW_CATS_AR);

        var anchor =
            document.getElementById("page-groceries") ||
            document.querySelector('.page[id^="page-"]'),
          parent = anchor ? anchor.parentNode : null,
          tiles = document.querySelector(".trending-cards"),
          cartTile = null,
          svcGrid = document.querySelector(".svc-grid");
        if (tiles && tiles.children.length) {
          var lastTile = tiles.children[tiles.children.length - 1];
          if (!lastTile.getAttribute || !lastTile.getAttribute("href")) cartTile = lastTile;
        }
        for (i = 0; i < CATS.length; i++) {
          var k = CATS[i];
          if (parent && !document.getElementById("page-" + k.key)) {
            var pg = document.createElement("div");
            pg.className = "page";
            pg.id = "page-" + k.key;
            pg.style.display = "none";
            var html =
              '<section class="popular"><div class="popular-header"><h2>' +
              esc(k.en) +
              '</h2><a href="#" class="btn">&larr; Back to Home</a></div><div class="cat-grid">';
            for (j = 0; j < k.shops.length; j++) {
              html +=
                '<div class="rest-card"><img class="lg" src="' +
                shopImg(k.shops[j][0], i * 7 + j) +
                '" loading="lazy" decoding="async" alt="' +
                esc(k.shops[j][0]) +
                '"><h3>' +
                esc(k.shops[j][0]) +
                "</h3><p>" +
                esc(k.sub) +
                " · " +
                k.mins +
                "</p></div>";
            }
            html += "</div></section>";
            pg.innerHTML = html;
            parent.appendChild(pg);
          }
          if (tiles) {
            var tile = document.createElement("a");
            tile.href = "#/" + k.key;
            tile.style.textDecoration = "none";
            tile.innerHTML =
              '<div class="card"><img src="' +
              k.img +
              '" loading="lazy" decoding="async"><p>' +
              esc(k.tag) +
              "</p><h3>" +
              esc(k.en) +
              "</h3></div>";
            if (cartTile) tiles.insertBefore(tile, cartTile);
            else tiles.appendChild(tile);
          }
          if (svcGrid) {
            var svc = document.createElement("a");
            svc.className = "svc";
            svc.href = "#/" + k.key;
            svc.innerHTML =
              '<img src="' +
              k.img +
              '" alt="" loading="lazy" decoding="async"><h3>' +
              esc(k.en) +
              "</h3><p>" +
              esc(k.desc) +
              "</p>";
            svcGrid.appendChild(svc);
          }
        }
      }

      /* =====================================================================
   [3-ج] البحث العربي + أسامي المناطق الجديدة
   ‏1) أسامي المحلات بالعربي للبحث بس (الاسم اللي بيتعرض ما بيتغيرش).
   ‏2) أسامي أصناف المحلات بالعربي، عشان البحث يلاقي "تفاح" أو "فراخ".
   ‏3) أسامي المناطق الجديدة بالعربي.
   ===================================================================== */
      var EXTRA_AR = {
        "Abu Basel Syrian": "أبو باسل السوري",
        "Kafr El Sheikh": "كفر الشيخ",
        Tanta: "طنطا",
        Alexandria: "الإسكندرية",
        "Your area": "منطقتك",
        "Use my location": "استخدم موقعي",
        "Nothing in your area. Showing results from other areas.":
          "مفيش نتائج في منطقتك. بنعرض نتائج من مناطق تانية.",
        "We deliver in Abu Humus, Damanhur, Kafr El Dawwar, Kafr El Sheikh, Tanta and Alexandria.":
          "بنوصل في أبو حمص ودمنهور وكفر الدوار وكفر الشيخ وطنطا والإسكندرية.",
      };
      var SHOP_AR_SEARCH = {
        "Abu Basel Syrian": "أبو باسل السوري",
        Tabali: "الطبلي",
        "Heart Attack": "هارت اتاك",
        "Abu Tarek": "ابو طارق",
        "Sheikh El Mandi": "الشيخ المندي",
        "Sobhy Kaber": "صبحي كابر",
        "B Laban": "بي لبن",
        "Mo'men": "مؤمن",
        "Pizza King": "بيتزا كينج",
        KFC: "كنتاكي",
        "McDonald's": "ماكدونالدز",
        "Pizza Hut": "بيتزا هت",
        "Cook Door": "كوك دور",
        "Hardee's": "هارديز",
        "Papa John's": "بابا جونز",
        Spinneys: "سبينس",
        Seoudi: "سعودي",
        "Fathalla Market": "فتح الله",
        "Metro Markets": "مترو",
        "Hyper One": "هايبر وان",
        Kazyon: "كازيون",
        "Gomla Market": "جملة",
        "Gourmet Egypt": "جورميه",
        "Awlad Ragab": "اولاد رجب",
        "El Ezaby": "العزبي",
        Seif: "سيف",
        "Misr Pharmacies": "صيدليات مصر",
        Roshdy: "رشدي",
        "Al Dawaa": "الدواء",
        "19011 Pharmacies": "19011",
        Flowrista: "فلوريستا",
        FloraDoor: "فلورا دور",
        Florchet: "فلورشيه",
        "Bloom Flower": "بلوم",
        Interflora: "انترفلورا",
        Ezhir: "ازهر",
        "100wardeh": "مية وردة",
        Panini: "بانيني",
        "Le Pain du Jour": "لو بان دو جور",
        "Le Pain Quotidien": "لو بان كوتيديان",
        Paul: "بول",
        RichBake: "ريتش بيك",
        Monginis: "مونجينيس",
        "Exception Patissier": "اكسبشن",
        Starbucks: "ستاربكس",
        "Costa Coffee": "كوستا",
        Cilantro: "سيلانترو",
        "Tim Hortons": "تيم هورتنز",
        Caribou: "كاريبو",
        Dunkin: "دونكن",
        "Gloria Jean's": "جلوريا جينز",
        Espressolab: "اسبريسو لاب",
        "Caffe Nero": "كافيه نيرو",
        "El Abd": "العبد",
        "Mandarine Koueider": "ماندرين كويدر",
        Cinnabon: "سينابون",
        "Baskin Robbins": "باسكن روبنز",
        "Cold Stone": "كولد ستون",
        "Krispy Kreme": "كريسبي كريم",
        "Gelato Mio": "جيلاتو ميو",
        Jumia: "جوميا",
        noon: "نون",
        "B.TECH": "بي تك",
        "2B": "تو بي",
        Tradeline: "ترايد لاين",
        "Raya Shop": "راية",
        "Dream 2000": "دريم",
        "Fresh Electric": "فريش",
        Tornado: "تورنيدو",
        "El Araby": "العربي",
        "Amazon Egypt": "امازون",
        "Tanta Fruit": "فاكهة طنطا",
        "Alex Veg": "خضار إسكندرية",
        "Kafr Home": "بيت كفر الشيخ",
        "Damanhur Home": "بيت دمنهور",
        "Damanhur Water": "مياه دمنهور",
        "Kafr Water": "مياه كفر الشيخ",
        "Abu Humus Meat": "لحمة أبو حمص",
        "Damanhur Poultry": "فراخ دمنهور",
        "Abu Humus Baby": "بيبي أبو حمص",
        "Tanta Baby": "بيبي طنطا",
        "Kafr Tech": "تك كفر الشيخ",
        "Alex Tech": "تك إسكندرية",
        "Kafr Fashion": "فاشون كفر الشيخ",
        "Dawwar Style": "ستايل الدوار",
        "Damanhur Boutique": "بوتيك دمنهور",
        "Dawwar Boutique": "بوتيك الدوار",
        "Pizza Roma": "بيتزا روما",
        "El Sheikh Grill": "الشيخ جريل",
        "Tanta Koshary": "كشري طنطا",
        "Alex Market": "ماركت إسكندرية",
        "Kafr Fresh Market": "كفر فريش",
        "Tanta Supermarket": "سوبر ماركت طنطا",
        "Alex Pharmacy": "صيدلية إسكندرية",
        "Kafr Pharmacy": "صيدلية كفر الشيخ",
        "Tanta Pharmacy": "صيدلية طنطا",
        "Alex Flowers": "زهور إسكندرية",
        "Kafr Roses": "ورد كفر الشيخ",
        "Tanta Bloom": "بلوم طنطا",
        "Alex Bakery": "مخبز إسكندرية",
        "Kafr Bakery": "مخبز كفر الشيخ",
        "Tanta Bakery": "مخبز طنطا",
        "Alex Coffee": "قهوة إسكندرية",
        "Kafr Cafe": "كافيه كفر الشيخ",
        "Tanta Cafe": "كافيه طنطا",
        "Alex Sweets": "حلواني إسكندرية",
        "Kafr Sweets": "حلواني كفر الشيخ",
        "Tanta Sweets": "حلواني طنطا",
        "Alex Store": "ستور إسكندرية",
        "Kafr Store": "ستور كفر الشيخ",
        "Tanta Store": "ستور طنطا",
      };
      var SEARCH_INDEXED = false;
      function mwSearchIndex(look) {
        if (SEARCH_INDEXED || !look || typeof SHOPS === "undefined") return;
        SEARCH_INDEXED = true;
        for (var i = 0; i < SHOPS.length; i++) {
          var sh = SHOPS[i],
            extra = "";
          var an = SHOP_AR_SEARCH[sh.name] || look(sh.name);
          if (an) extra += " " + an;
          for (var j = 0; j < sh.dishes.length; j++) {
            var da = look(sh.dishes[j].name);
            if (da) extra += " " + da;
          }
          if (extra) sh.alias = sh.alias + extra;
        }
      }

      var COLORS = {
        "Abu Basel Syrian": "#9E1612",
        Tabali: "#684335",
        "Heart Attack": "#f38922",
        "Abu Tarek": "#010097",
        "Sheikh El Mandi": "#8e6e19",
        "Sobhy Kaber": "#db4438",
        "B Laban": "#016cac",
        "Mo'men": "#4eb2c5",
        "Pizza King": "#024776",
        KFC: "#fb0128",
        "McDonald's": "#fdbb0c",
        "Pizza Hut": "#e13840",
        "Cook Door": "#75b96a",
        "Hardee's": "#fdc62b",
        "Papa John's": "#f70203",
        Spinneys: "#016b53",
        Seoudi: "#00562c",
        "Fathalla Market": "#f7921d",
        "Metro Markets": "#083c88",
        "Hyper One": "#164397",
        Kazyon: "#f66210",
        "Gomla Market": "#c6622f",
        "Gourmet Egypt": "#0f0f0f",
        "Awlad Ragab": "#194286",
        "El Ezaby": "#526994",
        Seif: "#ea6804",
        "Misr Pharmacies": "#eb131b",
        Roshdy: "#f5811d",
        "Al Dawaa": "#57ab46",
        "19011 Pharmacies": "#98ce43",
        Flowrista: "#95508c",
        FloraDoor: "#e9dad7",
        Florchet: "#cf5766",
        "Bloom Flower": "#efe0db",
        Interflora: "#cdaf5a",
        Ezhir: "#959595",
        "100wardeh": "#e6037b",
        Panini: "#9d9d9d",
        "Le Pain du Jour": "#cf3b22",
        "Le Pain Quotidien": "#fee991",
        Paul: "#151413",
        RichBake: "#036e46",
        Monginis: "#e71c75",
        "Exception Patissier": "#aad4ce",
        Starbucks: "#05a863",
        "Costa Coffee": "#6c1d36",
        Cilantro: "#f9cd01",
        "Tim Hortons": "#dd102e",
        Caribou: "#77aebb",
        Dunkin: "#f06306",
        "Gloria Jean's": "#797778",
        Espressolab: "#b1241b",
        "Caffe Nero": "#054bce",
        "El Abd": "#633828",
        "Mandarine Koueider": "#3c6ba9",
        Cinnabon: "#49daca",
        "Baskin Robbins": "#ef4f96",
        "Cold Stone": "#b32a1b",
        "Krispy Kreme": "#0a7753",
        "Gelato Mio": "#e4b68a",
        Jumia: "#ff9800",
        noon: "#fdee00",
        "B.TECH": "#231d37",
        "2B": "#f77121",
        Tradeline: "#28643b",
        "Raya Shop": "#0469b2",
        "Dream 2000": "#2ea7d8",
        "Fresh Electric": "#cd1e25",
        Tornado: "#ec2124",
        "El Araby": "#0056b7",
        "Amazon Egypt": "#fe6201",
      };

      /* ---------------------------------------------------------------------
   [2] أدوات صغيرة
   دوال بنستخدمها في كل حتة (تنضيف النص، الهاش، تحويل اللون).
   --------------------------------------------------------------------- */

      function esc(s) {
        return String(s).replace(/[&<>"']/g, function (c) {
          return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
        });
      }
      function hash(s) {
        var h = 0;
        for (var i = 0; i < s.length; i++) {
          h = (h * 31 + s.charCodeAt(i)) | 0;
        }
        return Math.abs(h);
      }
      function hex2hsl(hx) {
        var r = parseInt(hx.substr(1, 2), 16) / 255,
          g = parseInt(hx.substr(3, 2), 16) / 255,
          b = parseInt(hx.substr(5, 2), 16) / 255;
        var mx = Math.max(r, g, b),
          mn = Math.min(r, g, b),
          l = (mx + mn) / 2,
          h = 0,
          s = 0;
        if (mx !== mn) {
          var d = mx - mn;
          s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
          if (mx === r) h = (g - b) / d + (g < b ? 6 : 0);
          else if (mx === g) h = (b - r) / d + 2;
          else h = (r - g) / d + 4;
          h *= 60;
        }
        return [h, s * 100, l * 100];
      }

      /* ---------------------------------------------------------------------
   [3] ألوان كل محل
   بنطلع لون البراند بتاع كل محل من اللوجو نفسه.
   --------------------------------------------------------------------- */

      function brand(name) {
        var hx = COLORS[name] || "#0fb5a6",
          c = hex2hsl(hx),
          h = c[0],
          s = c[1],
          l = c[2];
        if (s < 22) {
          s = 18;
        }
        var l1 = Math.min(Math.max(l, 28), 52),
          l2 = Math.max(l1 - 14, 16);
        var s1 = Math.max(s, 35);
        return {
          h: Math.round(h),
          s: Math.round(Math.min(s1, 95)),
          c1:
            "hsl(" +
            Math.round(h) +
            "," +
            Math.round(Math.min(s1, 95)) +
            "%," +
            Math.round(l1) +
            "%)",
          c2:
            "hsl(" +
            Math.round(h) +
            "," +
            Math.round(Math.min(s1, 95)) +
            "%," +
            Math.round(l2) +
            "%)",
          cs:
            "hsla(" +
            Math.round(h) +
            "," +
            Math.round(Math.min(s1, 95)) +
            "%," +
            Math.round(l1) +
            "%,.38)",
        };
      }
      function themeFor(cat, name) {
        if (cat === "restaurants" || cat === "sweets" || cat === "shops") {
          for (var i = 0; i < SHOPMAP.length; i++) {
            if (SHOPMAP[i][0].test(name)) {
              var t = SHOPMAP[i][1];
              if (
                cat === "restaurants" &&
                ["icecream", "donut", "oriental", "appliances"].indexOf(t) > -1
              )
                continue;
              if (cat === "sweets" && ["icecream", "donut", "oriental"].indexOf(t) < 0) continue;
              if (cat === "shops" && t !== "appliances") continue;
              return t;
            }
          }
          if (cat === "sweets") return "donut";
        }
        return CATDEF[cat];
      }

      /* ---------------------------------------------------------------------
   [4] بناء قايمة المحلات
   بنلف على المحلات ونجهز بياناتها وألوانها.
   --------------------------------------------------------------------- */

      function buildShops() {
        var pages = document.querySelectorAll('.page[id^="page-"]');
        for (var p = 0; p < pages.length; p++) {
          var cat = pages[p].id.slice(5);
          if (!CATDEF[cat]) continue;
          var cards = pages[p].querySelectorAll(".cat-grid .rest-card");
          for (var i = 0; i < cards.length; i++) {
            var name = cards[i].querySelector("h3").textContent;
            var sub = cards[i].querySelector("p").textContent;
            var theme = themeFor(cat, name);
            var real = /abu basel/i.test(name);
            var mult = real ? 1 : 0.9 + (hash(name) % 25) / 100;
            var base = DISHES[theme],
              list = [];
            var rot = real ? 0 : hash(name) % base.length;
            for (var k = 0; k < base.length; k++) {
              var d = base[(k + rot) % base.length];
              list.push({
                name: d[0],
                emoji: d[1],
                price: Math.max(5, Math.round((d[2] * mult) / 5) * 5),
                k: k,
              });
            }
            var id = SHOPS.length,
              b = brand(name);
            SHOPS.push({
              id: id,
              cat: cat,
              name: name,
              sub: sub,
              logo: cards[i].querySelector("img").src,
              theme: theme,
              dishes: list,
              b: b,
              alias: (ALIAS[theme] || "") + " " + (CATAR[cat] || ""),
            });
            cards[i].setAttribute("data-shop", id);
            cards[i].setAttribute("data-c", "1");
            cards[i].style.setProperty("--c1", b.c1);
            cards[i].style.setProperty("--c2", b.c2);
            cards[i].style.setProperty("--cs", b.cs);
            cards[i].style.setProperty("--i", i);
          }
        }
      }

      /* ---------------------------------------------------------------------
   [5] شكل كارت الأكلة
   لون الخلفية بتاع كل أكلة حسب المحل.
   --------------------------------------------------------------------- */

      function dishBg(s, d) {
        var h = s.b.h,
          k = (d.k || 0) * 7;
        return (
          "linear-gradient(135deg,hsl(" +
          h +
          "," +
          Math.max(s.b.s - 10, 30) +
          "%,93%),hsl(" +
          ((h + k + 10) % 360) +
          "," +
          Math.max(s.b.s - 5, 35) +
          "%,80%))"
        );
      }

      /* ---------------------------------------------------------------------
   [6] البحث
   بننضف الكلام اللي اتكتب (همزات، تشكيل) قبل ما نقارن.
   --------------------------------------------------------------------- */

      function norm(s) {
        return String(s)
          .toLowerCase()
          .replace(/[\u064b-\u065f\u0640]/g, "")
          .replace(/[أإآ]/g, "ا")
          .replace(/ة/g, "ه")
          .replace(/ى/g, "ي")
          .replace(/[^a-z0-9\u0600-\u06ff ]/g, " ");
      }
      function search(q) {
        var toks = norm(q).split(/\s+/).filter(Boolean);
        var shops = [],
          dishes = [];
        if (!toks.length) return { shops: shops, dishes: dishes };
        SHOPS.forEach(function (s) {
          var hay = norm(s.name + " " + s.sub + " " + CATNAME[s.cat] + " " + s.alias);
          var okShop = toks.every(function (t) {
            return hay.indexOf(t) > -1;
          });
          var dm = [];
          s.dishes.forEach(function (d) {
            var h2 = norm(d.name + " " + s.name + " " + s.alias);
            var nameOnly = norm(d.name);
            if (
              toks.every(function (t) {
                return h2.indexOf(t) > -1;
              }) &&
              (toks.some(function (t) {
                return nameOnly.indexOf(t) > -1;
              }) ||
                okShop)
            )
              dm.push(d);
          });
          if (okShop || dm.length) shops.push(s);
          dm.forEach(function (d) {
            dishes.push({ shop: s, dish: d });
          });
        });
        return { shops: shops, dishes: dishes };
      }
      var toastT;

      /* ---------------------------------------------------------------------
   [7] الرسالة اللي تحت
   رسالة صغيرة بتظهر ثانيتين وتختفي.
   --------------------------------------------------------------------- */

      function toast(msg) {
        var t = document.getElementById("toast");
        t.textContent = msg;
        t.className = "toast show";
        clearTimeout(toastT);
        toastT = setTimeout(function () {
          t.className = "toast";
        }, 2000);
      }
      function bstyle(s) {
        return "--b:" + s.b.c1 + ";--bd:" + s.b.c2 + ";--bs:" + s.b.cs;
      }

      /* ---------------------------------------------------------------------
   [8] كارت الأكلة
   HTML بتاع كارت الأكلة الواحدة.
   --------------------------------------------------------------------- */

      function dishHTML(s, d, i) {
        return (
          '<div class="dish" style="--i:' +
          i +
          ";--b:" +
          s.b.c1 +
          ";--bd:" +
          s.b.c2 +
          ";--bs:" +
          s.b.cs +
          '"><div class="dimg" style="background:' +
          dishBg(s, d) +
          '"><span>' +
          d.emoji +
          '</span></div><div class="dbody"><h4>' +
          esc(d.name) +
          "</h4><small>" +
          esc(s.name) +
          '</small><div class="drow"><b style="color:' +
          s.b.c2 +
          '">' +
          d.price +
          ' EGP</b><button class="add" style="background:linear-gradient(135deg,' +
          s.b.c1 +
          "," +
          s.b.c2 +
          ')!important" data-s="' +
          s.id +
          '" data-d="' +
          esc(d.name) +
          '">+ Add</button></div></div></div>'
        );
      }

      /* ---------------------------------------------------------------------
   [9] كارت المحل
   HTML بتاع كارت المحل.
   --------------------------------------------------------------------- */

      function shopCardHTML(s, i) {
        return (
          '<div class="rest-card" data-c="1" data-shop="' +
          s.id +
          '" style="--i:' +
          i +
          ";--c1:" +
          s.b.c1 +
          ";--c2:" +
          s.b.c2 +
          ";--cs:" +
          s.b.cs +
          '"><img class="lg" src="' +
          s.logo +
          '" loading="eager" decoding="sync"><h3>' +
          esc(s.name) +
          "</h3><p>" +
          esc(s.sub) +
          "</p></div>"
        );
      }

      /* ---------------------------------------------------------------------
   [10] صفحة المحل
   بنرسم المحل وأكلاته لما حد يفتحه.
   --------------------------------------------------------------------- */

      function renderShop(id) {
        var s = SHOPS[id];
        if (!s) {
          location.hash = "";
          return;
        }
        var bk = document.getElementById("shop-back");
        bk.setAttribute("href", "#/" + s.cat);
        bk.innerHTML = "&larr; Back to " + CATNAME[s.cat];
        var h =
          '<div class="shop-hero" style="' +
          bstyle(s) +
          '"><div class="shop-head"><img src="' +
          s.logo +
          '" loading="eager" decoding="sync"><div><h2>' +
          esc(s.name) +
          "</h2><p>" +
          esc(s.sub) +
          '</p></div></div><div class="sample-note">Sample menu with made-up dishes and prices, for preview only.</div></div><div class="dish-grid stagger" style="' +
          bstyle(s) +
          '">';
        s.dishes.forEach(function (d, i) {
          h += dishHTML(s, d, i);
        });
        document.getElementById("shop-out").innerHTML = h + "</div>";
      }

      /* ---------------------------------------------------------------------
   [11] صفحة نتايج البحث
   بنعرض نتيجة البحث.
   --------------------------------------------------------------------- */

      function renderSearch(q) {
        var inp = document.getElementById("bigq");
        if (inp.value !== q) inp.value = q;
        var r = search(q),
          h = "";
        if (!q.trim()) {
          h = '<div class="none">Type a shop name or a dish (English or Arabic).</div>';
        } else if (!r.shops.length && !r.dishes.length) {
          h =
            '<div class="none">Nothing found for "' +
            esc(q) +
            '". Try pizza, burger, coffee, roses or بيتزا.</div>';
        } else {
          if (r.shops.length) {
            h +=
              '<div class="sec-title">Shops (' +
              r.shops.length +
              ')</div><div class="cat-grid stagger">';
            r.shops.forEach(function (s, i) {
              h += shopCardHTML(s, i);
            });
            h += "</div>";
          }
          if (r.dishes.length) {
            h +=
              '<div class="sec-title">Dishes (' +
              r.dishes.length +
              ')</div><div class="dish-grid stagger">';
            r.dishes.slice(0, 40).forEach(function (x, i) {
              h += dishHTML(x.shop, x.dish, i);
            });
            h += "</div>";
          }
        }
        document.getElementById("search-out").innerHTML = h;
      }

      /* ---------------------------------------------------------------------
   [12] التنقل بين الصفحات
   بنفتح الصفحة اللي في اللينك ونقفل الباقي.
   --------------------------------------------------------------------- */

      function toTop() {
        var r = document.documentElement;
        r.style.scrollBehavior = "auto";
        window.scrollTo(0, 0);
        r.scrollTop = 0;
        document.body.scrollTop = 0;
        setTimeout(function () {
          r.style.scrollBehavior = "";
        }, 80);
      }
      function showPage() {
        var h = decodeURIComponent(location.hash || "");
        var name = h.indexOf("#/") === 0 ? h.slice(2) : "";
        var pages = document.querySelectorAll(".page"),
          page = null;
        for (var i = 0; i < pages.length; i++) {
          pages[i].style.display = "none";
          pages[i].classList.remove("view");
        }
        try {
          if (window.__mwSlim) window.__mwSlim(name);
        } catch (e) {}
        if (name.indexOf("shop/") === 0) {
          renderShop(parseInt(name.slice(5), 10));
          page = document.getElementById("page-shop");
        } else if (name.indexOf("search") === 0) {
          page = document.getElementById("page-search");
          renderSearch(name.indexOf("/") > -1 ? name.slice(7) : "");
        } else if (name) {
          page = document.getElementById("page-" + name);
        }
        var home = document.getElementById("home");
        home.style.display = page ? "none" : "block";
        if (page) {
          page.style.display = "block";
          void page.offsetWidth;
          page.classList.add("view");
        } else {
          home.classList.remove("view");
          void home.offsetWidth;
          home.classList.add("view");
        }
        var cg = page ? page.querySelectorAll(".cat-grid") : [];
        for (var j = 0; j < cg.length; j++) {
          cg[j].classList.add("stagger");
        }
        closeDrop();
        toTop();
      }
      /* page transition wipe */

      /* ---------------------------------------------------------------------
   [13] حركة الانتقال
   اللوجو اللي بيعدي على الشاشة وقت التنقل.
   --------------------------------------------------------------------- */

      var wipeBusy = false,
        firstLoad = true;
      function transition() {
        if (firstLoad) {
          firstLoad = false;
          showPage();
          return;
        }
        var w = document.getElementById("wipe");
        clearTimeout(w._t1);
        clearTimeout(w._t2);
        w.className = "wipe reset";
        void w.offsetWidth;
        w.className = "wipe in";
        w._t1 = setTimeout(function () {
          showPage();
          w.className = "wipe out";
        }, 360);
        w._t2 = setTimeout(function () {
          w.className = "wipe reset";
        }, 900);
      }
      /* click effects */

      /* ---------------------------------------------------------------------
   [14] حركة الخلفية
   نقط الألوان اللي بتطلع مع حركة الماوس.
   --------------------------------------------------------------------- */

      var bgx = 0,
        bgy = 0;
      function burst(x, y, n, cols) {
        for (var i = 0; i < n; i++) {
          var p = document.createElement("i");
          p.className = "burst";
          var a = Math.random() * 6.283,
            d = 30 + Math.random() * 60;
          p.style.left = x + "px";
          p.style.top = y + "px";
          p.style.setProperty("--dx", Math.cos(a) * d + "px");
          p.style.setProperty("--dy", Math.sin(a) * d + "px");
          p.style.background = cols[i % cols.length];
          document.body.appendChild(p);
          (function (q) {
            setTimeout(function () {
              q.remove();
            }, 750);
          })(p);
        }
      }
      function moveBg(x, y) {
        var bg = document.getElementById("bgfx");
        bg.style.setProperty("--mx", (x / window.innerWidth - 0.5) * 2);
        bg.style.setProperty("--my", (y / window.innerHeight - 0.5) * 2);
      }
      function flyToCart(el, emoji) {
        var tgt = document.getElementById("cartlink");
        if (!tgt || !el) return;
        var a = el.getBoundingClientRect(),
          b = tgt.getBoundingClientRect();
        var f = document.createElement("div");
        f.className = "flyer";
        f.textContent = emoji;
        f.style.left = a.left + a.width / 2 - 17 + "px";
        f.style.top = a.top + a.height / 2 - 17 + "px";
        document.body.appendChild(f);
        void f.offsetWidth;
        f.style.transform =
          "translate(" +
          (b.left + b.width / 2 - a.left - a.width / 2) +
          "px," +
          (b.top + b.height / 2 - a.top - a.height / 2) +
          "px) scale(.4) rotate(360deg)";
        f.style.opacity = ".4";
        setTimeout(function () {
          f.remove();
        }, 850);
      }
      /* cart + wallet */

      /* ---------------------------------------------------------------------
   [15] السلة والحساب
   إضافة ومسح وطرح، ومجموع الطلب.
   --------------------------------------------------------------------- */

      var CART = [],
        WALLET = 0,
        ORDERS = 0,
        store = null;
      try {
        store = window.localStorage;
      } catch (e) {
        store = null;
      }
      /* v67: the cart and the chosen payment method survive a refresh, so a reload mid-order loses nothing. */
      function cartSave() {
        try {
          if (!CART.length) {
            localStorage.removeItem("mw_cart");
            localStorage.removeItem("mw_pm");
          } else localStorage.setItem("mw_cart", JSON.stringify(CART));
        } catch (e) {}
      }
      function cartLoad() {
        try {
          var raw = localStorage.getItem("mw_cart");
          if (!raw) return;
          var a = JSON.parse(raw);
          if (!a || a.length !== +a.length) return;
          CART = a.filter(function (x) {
            return x && x.name && x.qty > 0 && x.price >= 0;
          });
        } catch (e) {}
      }
      function pmSave(v) {
        try {
          if (v) localStorage.setItem("mw_pm", v);
        } catch (e) {}
      }
      function pmLoad() {
        try {
          return localStorage.getItem("mw_pm") || "";
        } catch (e) {
          return "";
        }
      }
      cartLoad();
      function saveW() {}
      function cartCount() {
        return CART.reduce(function (a, c) {
          return a + c.qty;
        }, 0);
      }
      function FM(n) {
        return Math.floor(Number(n) || 0);
      }
      function cartTotal() {
        return CART.reduce(function (a, c) {
          return a + FM(c.qty * c.price);
        }, 0);
      }
      /* v26: صورة الصنف في السلة — الصورة الأصلية مصغّرة بنسبتها، مش ممدودة */
      function cartThumb(c) {
        var m = /<img[^>]+src="([^"]+)"/i.exec((c && c.emoji) || "");
        if (m) return '<img class="ci-thumb" src="' + m[1] + '" alt="" loading="eager" decoding="sync">';
        return (c && c.emoji) || "";
      }
      function drawCart(bump) {
        cartSave();
        var n = cartCount(),
          b = document.getElementById("cbadge");
        if (b) {
          b.textContent = n;
          b.style.display = n ? "inline-block" : "none";
          if (bump) {
            b.classList.remove("bump");
            void b.offsetWidth;
            b.classList.add("bump");
          }
        }
        var wl = document.getElementById("walletlink");
        if (wl)
          wl.innerHTML =
            'Wallet<span class="cart-badge" style="background:#0a8f86">' + WALLET + "</span>";
        var h = "";
        CART.forEach(function (c, i) {
          h +=
            '<div class="ci"><div class="e" style="background:' +
            c.bg +
            '">' +
            cartThumb(c) +
            '</div><div class="t">' +
            esc(c.name) +
            "<small>" +
            esc(c.shop) +
            " · " +
            c.price +
            ' EGP</small></div><div class="q"><button data-m="' +
            i +
            '">-</button> ' +
            c.qty +
            ' <button data-p="' +
            i +
            '">+</button></div></div>';
        });
        if (!CART.length) h = '<div class="none" style="margin:40px 0">Your cart is empty.</div>';
        document.getElementById("citems").innerHTML = h;
        document.getElementById("ctot").textContent = cartTotal() + " EGP";
      }
      function tab(n) {
        document.getElementById("tcart").className = n === "cart" ? "on" : "";
        document.getElementById("cartbox").style.display = n === "cart" ? "flex" : "none";
        document.getElementById("cartfoot").style.display = n === "cart" ? "block" : "none";
      }
      function openCart(o, t) {
        document.getElementById("drawer").classList.toggle("open", o);
        document.getElementById("dbg").classList.toggle("open", o);
        if (o) tab(t || "cart");
      }
      function addDish(sid, dname, src) {
        var s = SHOPS[sid],
          d = null;
        s.dishes.forEach(function (x) {
          if (x.name === dname) d = x;
        });
        if (!d) return;
        var f = null;
        CART.forEach(function (c) {
          if (c.shop === s.name && c.name === d.name) f = c;
        });
        if (f) f.qty++;
        else
          CART.push({
            shop: s.name,
            name: d.name,
            price: d.price,
            emoji: d.emoji,
            bg: dishBg(s, d),
            qty: 1,
          });
        flyToCart(src, d.emoji);
        setTimeout(function () {
          drawCart(true);
        }, 700);
        toast(d.name + " added to cart");
      }
      function topUp(n) {
        WALLET += n;
        saveW();
        drawCart();
        toast("Added " + n + " EGP test money to your wallet");
      }
      function checkout() {
        var t = cartTotal();
        if (!t) {
          toast("Your cart is empty");
          return;
        }
        if (WALLET < t) {
          tab("wal");
          toast("Not enough balance. Add " + (t - WALLET) + " EGP to your wallet");
          return;
        }
        WALLET -= t;
        saveW();
        CART = [];
        drawCart();
        burst(window.innerWidth / 2, window.innerHeight / 2, 26, [
          "#19d1c0",
          "#67e8f9",
          "#fde047",
          "#fb7185",
          "#0a8f86",
        ]);
        toast("Order placed (demo). Paid " + t + " EGP from wallet");
        openCart(false);
      }
      /* search dropdown */

      /* ---------------------------------------------------------------------
   [16] قايمة البحث اللي بتطلع تحت
   اقتراحات وانتي بتكتب.
   --------------------------------------------------------------------- */

      var drop = null;
      function closeDrop() {
        if (drop) drop.style.display = "none";
      }
      function openDrop(input, q) {
        if (!drop) {
          drop = document.createElement("div");
          drop.className = "search-drop";
          document.body.appendChild(drop);
        }
        if (!q.trim()) {
          closeDrop();
          return;
        }
        var r = search(q),
          items = "",
          n = 0;
        r.shops.slice(0, 4).forEach(function (s) {
          items +=
            '<div class="sd-item" data-go="#/shop/' +
            s.id +
            '"><span class="sd-ic"><img src="' +
            s.logo +
            '" loading="lazy" decoding="async"></span><span>' +
            esc(s.name) +
            "<small>" +
            esc(s.sub) +
            "</small></span></div>";
          n++;
        });
        r.dishes.slice(0, 4).forEach(function (x) {
          items +=
            '<div class="sd-item" data-go="#/shop/' +
            x.shop.id +
            '"><span class="sd-ic">' +
            x.dish.emoji +
            "</span><span>" +
            esc(x.dish.name) +
            "<small>" +
            esc(x.shop.name) +
            " · " +
            x.dish.price +
            " EGP</small></span></div>";
          n++;
        });
        if (!n) items = '<div class="sd-empty">No match. Try pizza, burger or coffee.</div>';
        items +=
          '<div class="sd-item" data-go="#/search/' +
          encodeURIComponent(q) +
          '"><span class="sd-ic">🔎</span><span>See all results for "' +
          esc(q) +
          '"</span></div>';
        drop.innerHTML = items;
        var b = input.getBoundingClientRect();
        drop.style.left =
          Math.max(8, Math.min(b.left + window.pageXOffset, window.innerWidth - 300)) + "px";
        drop.style.top = b.bottom + window.pageYOffset + 6 + "px";
        drop.style.width = Math.max(b.width, 280) + "px";
        drop.style.display = "block";
      }
      function go(hash) {
        if (location.hash === hash) {
          showPage();
        } else {
          location.hash = hash;
        }
      }

      /* ---------------------------------------------------------------------
   [17] تشغيل الموقع أول ما يفتح
   أول دالة بتشتغل: بتظبط الهيدر والبحث والسلة.
   --------------------------------------------------------------------- */

      function init() {
        buildCats();
        buildShops();
        var bgd = document.createElement("div");
        bgd.className = "bgfx";
        bgd.id = "bgfx";
        bgd.innerHTML = "<i></i><i></i><i></i>";
        document.body.insertBefore(bgd, document.body.firstChild);
        var wp = document.createElement("div");
        wp.className = "wipe reset";
        wp.id = "wipe";
        var lg = document.querySelector(".header .logo");
        wp.innerHTML = '<img src="' + (lg ? lg.getAttribute("src") : "") + '" loading="lazy" decoding="async">';
        document.body.appendChild(wp);
        var links = document.querySelectorAll(".header-link a");
        for (var i = 0; i < links.length; i++) {
          var tx = links[i].textContent.trim();
          if (/^cart$/i.test(tx)) {
            links[i].id = "cartlink";
            links[i].innerHTML =
              'Cart<span class="cart-badge" id="cbadge" style="display:none">0</span>';
            /* wallet link removed */
          }
        }
        var hl = document.querySelector(".header-link");
        var hs = document.createElement("input");
        hs.className = "hsearch";
        hs.placeholder = "Search...";
        hs.id = "hsearch";
        hl.insertBefore(hs, hl.firstChild);
        var cc = document.querySelectorAll(".trending-cards .card");
        for (var c = 0; c < cc.length; c++) {
          cc[c].style.setProperty("--i", c);
          cc[c].parentNode.style.setProperty("--i", c);
          if (cc[c].querySelector("h3").textContent === "Cart") {
            cc[c].style.cursor = "pointer";
            cc[c].id = "cartcard";
          }
        }
        var hi = document.querySelector(".landing-page-search input"),
          hb = document.querySelector(".landing-page-search button");
        hi.id = "heroq";
        [hi, hs].forEach(function (inp) {
          inp.addEventListener("input", function () {
            openDrop(inp, inp.value);
          });
          inp.addEventListener("keydown", function (e) {
            if (e.key === "Enter") {
              e.preventDefault();
              go("#/search/" + encodeURIComponent(inp.value));
            }
          });
        });
        hb.addEventListener("click", function () {
          go("#/search/" + encodeURIComponent(hi.value));
        });
        var bq = document.getElementById("bigq");
        bq.addEventListener("input", function () {
          renderSearch(bq.value);
          history.replaceState(null, "", "#/search/" + encodeURIComponent(bq.value));
        });
        document.addEventListener("click", function (e) {
          var t = e.target,
            cols = ["#19d1c0", "#67e8f9", "#0a8f86", "#99f6e4"];
          burst(e.clientX, e.clientY, 9, cols);
          moveBg(e.clientX, e.clientY);
          var btn = t.closest && t.closest(".btn");
          if (btn) {
            var r = btn.getBoundingClientRect(),
              sp = document.createElement("span");
            sp.className = "ripple";
            var sz = Math.max(r.width, r.height);
            sp.style.width = sp.style.height = sz + "px";
            sp.style.left = e.clientX - r.left - sz / 2 + "px";
            sp.style.top = e.clientY - r.top - sz / 2 + "px";
            btn.appendChild(sp);
            setTimeout(function () {
              sp.remove();
            }, 600);
          }
          if (t.closest && t.closest("#cartlink,#cartcard")) {
            e.preventDefault();
            openCart(true, "cart");
            return;
          }
          if (t.closest && t.closest("#walletlink")) {
            e.preventDefault();
            openCart(true, "wal");
            return;
          }
          if (t.id === "dx" || t.id === "dbg") {
            openCart(false);
            return;
          }
          if (t.id === "tcart") {
            tab("cart");
            return;
          }
          if (t.id === "chk") {
            checkout();
            return;
          }
          var tp = t.getAttribute && t.getAttribute("data-top");
          if (tp) {
            topUp(parseInt(tp, 10));
            return;
          }
          var a = t.closest && t.closest(".add");
          if (a) {
            e.stopPropagation();
            addDish(parseInt(a.getAttribute("data-s"), 10), a.getAttribute("data-d"), a);
            return;
          }
          var m = t.getAttribute && t.getAttribute("data-m"),
            p = t.getAttribute && t.getAttribute("data-p");
          if (
            m !== null &&
            m !== undefined &&
            t.tagName === "BUTTON" &&
            t.parentNode.className === "q"
          ) {
            var ci = CART[+m];
            ci.qty--;
            if (ci.qty < 1) CART.splice(+m, 1);
            drawCart();
            return;
          }
          if (
            p !== null &&
            p !== undefined &&
            t.tagName === "BUTTON" &&
            t.parentNode.className === "q"
          ) {
            CART[+p].qty++;
            drawCart();
            return;
          }
          var sd = t.closest && t.closest(".sd-item");
          if (sd) {
            go(sd.getAttribute("data-go"));
            return;
          }
          /* Explore icons: fly away, then open */
          var ex = t.closest && t.closest(".trending-cards a");
          if (ex) {
            e.preventDefault();
            var cd = ex.querySelector(".card");
            cd.classList.add("fly");
            var hh = ex.getAttribute("href");
            setTimeout(function () {
              cd.classList.remove("fly");
              go(hh);
            }, 430);
            return;
          }
          var d = t.closest && t.closest(".dish");
          if (d) {
            var ab = d.querySelector(".add");
            if (ab) {
              go("#/shop/" + ab.getAttribute("data-s"));
            }
            return;
          }
          var rc = t.closest && t.closest(".rest-card[data-shop]");
          if (rc) {
            rc.classList.add("zoom");
            var hs2 = "#/shop/" + rc.getAttribute("data-shop");
            setTimeout(function () {
              rc.classList.remove("zoom");
              go(hs2);
            }, 380);
            return;
          }
          if (drop && !(t.id === "heroq" || t.id === "hsearch")) closeDrop();
        });
        document.addEventListener("mousemove", function (e) {
          if (Math.random() < 0.08) moveBg(e.clientX, e.clientY);
        });
        drawCart();
        window.addEventListener("hashchange", transition);
        showPage();
        firstLoad = false;
      }

      /* ===== Amazon-style layer ===== */

      /* ---------------------------------------------------------------------
   [18] طبقة أمازون
   الترتيب والفلتر والتقييم ونجوم المحلات.
   --------------------------------------------------------------------- */

      var SCAT = "all",
        SF = { sort: "rel", minr: 0, maxp: 0 };
      function rate(s, d) {
        var h = hash(s.name + "|" + d.name);
        return {
          r: Math.round((3.7 + (h % 13) / 10) * 10) / 10,
          n: 40 + (h % 1900),
          best: h % 5 === 0,
        };
      }
      function starsHTML(r) {
        return '<span class="stars" style="--r:' + Math.round((r / 5) * 100) + '%">★★★★★</span>';
      }
      function fmtn(n) {
        return n >= 1000 ? (n / 1000).toFixed(1) + "K" : String(n);
      }
      function dIdx(s, d) {
        return s.dishes.indexOf(d);
      }
      function dishHTML(s, d, i) {
        var q = rate(s, d);
        var noImg = /abu basel/i.test(s.name) && !d.emoji;
        return (
          '<div class="dish' +
          (noImg ? " noimg" : "") +
          '" data-item="' +
          s.id +
          "/" +
          dIdx(s, d) +
          '" style="--i:' +
          i +
          ";--b:" +
          s.b.c1 +
          ";--bd:" +
          s.b.c2 +
          ";--bs:" +
          s.b.cs +
          '">' +
          (noImg
            ? ""
            : '<div class="dimg" style="background:' +
              dishBg(s, d) +
              '"><span>' +
              d.emoji +
              "</span></div>") +
          '<div class="dbody">' +
          (q.best
            ? '<span class="badge" style="background:' + s.b.c2 + '">Best seller</span>'
            : "") +
          "<h4>" +
          esc(d.name) +
          "</h4><small>" +
          esc(s.name) +
          '</small><div class="rt">' +
          starsHTML(q.r) +
          " <em>" +
          q.r +
          " (" +
          fmtn(q.n) +
          ')</em></div><div class="drow"><b style="color:' +
          s.b.c2 +
          '">' +
          d.price +
          ' EGP</b><button class="add" style="background:linear-gradient(135deg,' +
          s.b.c1 +
          "," +
          s.b.c2 +
          ')!important" data-s="' +
          s.id +
          '" data-d="' +
          esc(d.name) +
          '">+ Add</button></div></div></div>'
        );
      }
      function search(q) {
        var toks = norm(q).split(/\s+/).filter(Boolean);
        var shops = [],
          dishes = [];
        if (!toks.length) return { shops: shops, dishes: dishes };
        SHOPS.forEach(function (s) {
          if (SCAT !== "all" && s.cat !== SCAT) return;
          var hay = norm(s.name + " " + s.sub + " " + CATNAME[s.cat] + " " + s.alias);
          var okShop = toks.every(function (t) {
            return hay.indexOf(t) > -1;
          });
          var dm = [];
          s.dishes.forEach(function (d) {
            var h2 = norm(d.name + " " + s.name + " " + s.alias),
              nameOnly = norm(d.name);
            if (
              toks.every(function (t) {
                return h2.indexOf(t) > -1;
              }) &&
              (toks.some(function (t) {
                return nameOnly.indexOf(t) > -1;
              }) ||
                okShop)
            )
              dm.push(d);
          });
          if (okShop || dm.length) shops.push(s);
          dm.forEach(function (d) {
            dishes.push({ shop: s, dish: d });
          });
        });
        return { shops: shops, dishes: dishes };
      }
      function renderSearch(q) {
        var inp = document.getElementById("bigq");
        if (inp.value !== q) inp.value = q;
        var r = search(q),
          h = "";
        var ds = r.dishes.filter(function (x) {
          var rr = rate(x.shop, x.dish).r;
          return (!SF.minr || rr >= SF.minr) && (!SF.maxp || x.dish.price <= SF.maxp);
        });
        if (SF.sort === "pa")
          ds.sort(function (a, b) {
            return a.dish.price - b.dish.price;
          });
        if (SF.sort === "pd")
          ds.sort(function (a, b) {
            return b.dish.price - a.dish.price;
          });
        if (SF.sort === "rt")
          ds.sort(function (a, b) {
            return rate(b.shop, b.dish).r - rate(a.shop, a.dish).r;
          });
        var cats =
          '<span class="cc' + (SCAT === "all" ? " on" : "") + '" data-cat="all">All</span>';
        for (var k in CATNAME) {
          cats +=
            '<span class="cc' +
            (SCAT === k ? " on" : "") +
            '" data-cat="' +
            k +
            '">' +
            CATNAME[k] +
            "</span>";
        }
        function rad(v, l) {
          return (
            '<label><input type="radio" name="minr" data-minr="' +
            v +
            '"' +
            (SF.minr === v ? " checked" : "") +
            "> " +
            l +
            "</label>"
          );
        }
        function rp(v, l) {
          return (
            '<label><input type="radio" name="maxp" data-maxp="' +
            v +
            '"' +
            (SF.maxp === v ? " checked" : "") +
            "> " +
            l +
            "</label>"
          );
        }
        var side =
          '<div class="filters"><h5>Department</h5>' +
          cats +
          "<h5>Customer reviews</h5>" +
          rad(0, "Any") +
          rad(4, starsHTML(4) + " &amp; up") +
          rad(4.5, starsHTML(4.5) + " &amp; up") +
          "<h5>Price</h5>" +
          rp(0, "Any") +
          rp(50, "Up to 50 EGP") +
          rp(100, "Up to 100 EGP") +
          rp(250, "Up to 250 EGP") +
          '<h5>Sort by</h5><select id="sortsel"><option value="rel"' +
          (SF.sort === "rel" ? " selected" : "") +
          '>Featured</option><option value="pa"' +
          (SF.sort === "pa" ? " selected" : "") +
          '>Price: low to high</option><option value="pd"' +
          (SF.sort === "pd" ? " selected" : "") +
          '>Price: high to low</option><option value="rt"' +
          (SF.sort === "rt" ? " selected" : "") +
          ">Avg. customer review</option></select></div>";
        var main = "";
        if (!q.trim()) {
          main = '<div class="none">Type a shop name or a dish (English or Arabic).</div>';
        } else if (!r.shops.length && !ds.length) {
          main =
            '<div class="none">No results for "' +
            esc(q) +
            '". Try pizza, burger, coffee, roses or بيتزا.</div>';
        } else {
          if (window.MW_FB)
            main +=
              '<div class="none" style="margin:0 0 10px">Nothing in your area. Showing results from other areas.</div>';
          main +=
            '<p class="resinfo"><b>' +
            (r.shops.length + ds.length) +
            ' results</b> for "' +
            esc(q) +
            '"</p>';
          if (r.shops.length) {
            main +=
              '<div class="sec-title" style="margin-top:6px">Shops</div><div class="cat-grid stagger" style="max-width:none">';
            r.shops.forEach(function (s, i) {
              main += shopCardHTML(s, i);
            });
            main += "</div>";
          }
          if (ds.length) {
            main +=
              '<div class="sec-title">Dishes and products</div><div class="dish-grid stagger" style="max-width:none">';
            ds.slice(0, 60).forEach(function (x, i) {
              main += dishHTML(x.shop, x.dish, i);
            });
            main += "</div>";
          }
        }
        document.getElementById("search-out").innerHTML =
          '<div class="srch">' + side + "<div>" + main + "</div></div>";
      }
      var SHOPSORT = "rel";
      function renderShop(id) {
        var s = SHOPS[id];
        if (!s) {
          location.hash = "";
          return;
        }
        var bk = document.getElementById("shop-back");
        bk.setAttribute("href", "#/" + s.cat);
        bk.innerHTML = "&larr; Back to " + CATNAME[s.cat];
        var sr = Math.round((4 + (hash(s.name) % 10) / 10) * 10) / 10;
        var isRealShop = /abu basel/i.test(s.name);
        var dishCount = s.dishes.length;
        var list = s.dishes.slice();
        if (SHOPSORT === "pa")
          list.sort(function (a, b) {
            return a.price - b.price;
          });
        if (SHOPSORT === "pd")
          list.sort(function (a, b) {
            return b.price - a.price;
          });
        if (SHOPSORT === "rt")
          list.sort(function (a, b) {
            return rate(s, b).r - rate(s, a).r;
          });
        var h =
          '<div class="shop-hero" style="' +
          bstyle(s) +
          '"><div class="shop-head"><img src="' +
          s.logo +
          '" loading="eager" decoding="sync"><div><h2>' +
          esc(s.name) +
          "</h2><p>" +
          esc(s.sub) +
          '</p><div class="rt" style="color:#fff">' +
          starsHTML(sr) +
          ' <em style="color:#fff">' +
          sr +
          " · " +
          fmtn(200 + (hash(s.name) % 4000)) +
          ' ratings</em></div></div></div>' +
          (isRealShop ? "" : '<div class="sample-note">Sample menu with made-up dishes and prices, for preview only.</div>') +
          '</div>';
        h +=
          '<div class="shopbar"><span>' +
          dishCount +
          ' items</span><span>Sort by <select id="shopsort"><option value="rel">Featured</option><option value="pa"' +
          (SHOPSORT === "pa" ? " selected" : "") +
          '>Price: low to high</option><option value="pd"' +
          (SHOPSORT === "pd" ? " selected" : "") +
          '>Price: high to low</option><option value="rt"' +
          (SHOPSORT === "rt" ? " selected" : "") +
          ">Avg. customer review</option></select></span></div>";
        h +=
          '<div class="dish-grid stagger' +
          (isRealShop ? " real-shop" : "") +
          '" style="' +
          bstyle(s) +
          '">';
        list.forEach(function (d, i) {
          h += dishHTML(s, d, i);
        });
        document.getElementById("shop-out").innerHTML = h + "</div>";
      }
      var DESC = {
        burger: [
          "Freshly grilled to order",
          "Served with sauce and toppings",
          "Packed hot for delivery",
        ],
        pizza: [
          "Hand-stretched dough, baked fresh",
          "Generous toppings",
          "Cut into slices, ready to share",
        ],
        coffee: ["Made by a trained barista", "Hot or iced on request", "Sealed lid for delivery"],
      };
      function renderItem(sid, idx) {
        var s = SHOPS[sid],
          d = s && s.dishes[idx];
        if (!d) {
          location.hash = "";
          return;
        }
        setTimeout(toTop, 0);
        setTimeout(toTop, 120);
        var q = rate(s, d),
          pg = document.getElementById("item-out");
        var bk = document.getElementById("item-back");
        bk.setAttribute("href", "#/shop/" + s.id);
        bk.innerHTML = /abu basel/i.test(s.name)
          ? "&larr; رجوع إلى أبو باسل السوري"
          : "&larr; Back to " + esc(s.name);
        var lines = DESC[s.theme] || [
          "Prepared fresh by " + s.name,
          "Quality checked before delivery",
          "Sample product for preview",
        ];
        /* v28: صفحة الصنف بالعربي لمحل أبو باسل — نفس التصميم، نصوص ومحاذاة RTL */
        if (/abu basel/i.test(s.name)) {
          var sAr = (shopRec(s.name) || {}).nameAr || s.name;
          var bk2 = document.getElementById("shop-back");
          if (bk2) bk2.innerHTML = "&larr; رجوع إلى " + esc(sAr);
          var mins = (s.sub.split("·")[1] || "25-35 min")
            .replace(/\s*min\s*/i, "")
            .trim();
          var RLM = "\u200F";
          var arLines = [
            RLM + "يُحضَّر طازجاً في " + sAr,
            RLM + "يتم فحص الجودة قبل التوصيل",
            RLM + "وقت التوصيل: " + mins + " دقيقة",
          ];
          var ha =
            '<style>.fx2{display:none!important}</style><div class="pdp pdp-ar" style="' +
            bstyle(s) +
            '"><div class="big" style="background:' +
            dishBg(s, d) +
            '"><span>' +
            d.emoji +
            "</span></div><div><div class=\"pdp-from\">زيارة متجر <b>" +
            esc(sAr) +
            "</b></div><h1>" +
            esc(d.name) +
            '</h1><div class="rt">' +
            RLM +
            q.r +
            " <span class=\"st1\">★</span> · " +
            fmtn(q.n) +
            " تقييم</div>" +
            (q.best ? '<span class="badge">الأكثر مبيعاً</span>' : "") +
            '<hr style="border:none;border-top:1px solid #e3e3e3;margin:10px 0"><div class="price">' +
            RLM +
            d.price +
            " جنيه</div><ul><li>" +
            arLines.join("</li><li>") +
            '</li></ul><div style="color:#888;font-size:12px">منتج تجريبي بغرض العرض.</div></div><div class="buybox"><div class="price">' +
            RLM +
            d.price +
            " جنيه</div><div style=\"font-size:13px;margin-top:6px\">الكمية: <select id=\"qtysel\"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></div><button class=\"b1\" data-addq=\"" +
            s.id +
            "/" +
            idx +
            '">أضف إلى السلة</button><button class="b2" data-buy="' +
            s.id +
            "/" +
            idx +
            '">اشترِ الآن</button><small>يبيعه ' +
            esc(sAr) +
            "<br>التوصيل من مشوار</small></div></div>";
          ha +=
            '<div class="rowt">المزيد من ' +
            esc(sAr) +
            '</div><div class="dish-grid stagger real-shop" style="' +
            bstyle(s) +
            '">';
          var na = 0;
          s.dishes.forEach(function (x, i) {
            if (i !== idx && na < 4) {
              ha += dishHTML(s, x, na);
              na++;
            }
          });
          ha += "</div>";
          pg.innerHTML = ha;
          var othA = [];
          SHOPS.forEach(function (t) {
            if (t.cat === s.cat && t.id !== s.id) othA.push(t);
          });
          othA.sort(function (a, b) {
            return hash(a.name + s.name) - hash(b.name + s.name);
          });
          var oa = "";
          othA.slice(0, 3).forEach(function (t) {
            oa += shopCardHTML(t, 0);
          });
          if (oa) pg.innerHTML += '<div class="rowt">محلات تانية</div><div class="cat-grid">' + oa + "</div>";
          return;
        }
        var h =
          '<div class="pdp" style="' +
          bstyle(s) +
          '"><div class="big" style="background:' +
          dishBg(s, d) +
          '"><span>' +
          d.emoji +
          '</span></div><div><div style="color:' +
          s.b.c2 +
          ';font-size:13px">Visit the <b>' +
          esc(s.name) +
          "</b> store</div><h1>" +
          esc(d.name) +
          '</h1><div class="rt" style="font-size:14px">' +
          starsHTML(q.r) +
          " <em>" +
          q.r +
          " · " +
          fmtn(q.n) +
          " ratings</em></div>" +
          (q.best
            ? '<span class="badge" style="background:' +
              s.b.c2 +
              ';margin-top:8px">Best seller</span>'
            : "") +
          '<hr style="border:none;border-top:1px solid #e3e3e3;margin:12px 0"><div class="price"><small>EGP</small> <b>' +
          d.price +
          "</b></div><ul><li>" +
          lines.join("</li><li>") +
          "</li><li>Delivery time: " +
          esc(s.sub.split("·")[1] || "30-40 min") +
          '</li></ul><div style="color:#888;font-size:12px">Sample product with a made-up price, for preview only.</div></div><div class="buybox"><div class="price"><small>EGP</small> ' +
          d.price +
          '</div><div style="font-size:13px;margin-top:6px">Quantity: <select id="qtysel"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></div><button class="b1" data-addq="' +
          s.id +
          "/" +
          idx +
          '">Add to Cart</button><button class="b2" data-buy="' +
          s.id +
          "/" +
          idx +
          '">Buy Now</button><small>Sold by ' +
          esc(s.name) +
          "<br>Delivered by Mishwar</small></div></div>";
        h +=
          '<div class="rowt">More from ' +
          esc(s.name) +
          '</div><div class="dish-grid stagger" style="' +
          bstyle(s) +
          '">';
        var n = 0;
        s.dishes.forEach(function (x, i) {
          if (i !== idx && n < 4) {
            h += dishHTML(s, x, n);
            n++;
          }
        });
        h += "</div>";
        var oth = [];
        SHOPS.forEach(function (t) {
          if (t.cat === s.cat && t.id !== s.id) oth.push(t);
        });
        oth.sort(function (a, b) {
          return hash(a.name + s.name) - hash(b.name + s.name);
        });
        h +=
          '<div class="rowt">Customers also viewed</div><div class="dish-grid stagger" style="' +
          bstyle(s) +
          '">';
        oth.slice(0, 4).forEach(function (t, i) {
          h += dishHTML(t, t.dishes[0], i);
        });
        pg.innerHTML = h + "</div>";
      }
      function showPage() {
        var h = decodeURIComponent(location.hash || "");
        var name = h.indexOf("#/") === 0 ? h.slice(2) : "";
        var pages = document.querySelectorAll(".page"),
          page = null;
        for (var i = 0; i < pages.length; i++) {
          pages[i].style.display = "none";
          pages[i].classList.remove("view");
        }
        try {
          if (window.__mwSlim) window.__mwSlim(name);
        } catch (e) {}
        if (name.indexOf("shop/") === 0) {
          renderShop(parseInt(name.slice(5), 10));
          page = document.getElementById("page-shop");
        } else if (name.indexOf("item/") === 0) {
          var pp = name.slice(5).split("/");
          renderItem(parseInt(pp[0], 10), parseInt(pp[1], 10));
          page = document.getElementById("page-item");
        } else if (name.indexOf("search") === 0) {
          page = document.getElementById("page-search");
          renderSearch(name.indexOf("/") > -1 ? name.slice(7) : "");
        } else if (name) {
          page = document.getElementById("page-" + name);
        }
        var home = document.getElementById("home");
        home.style.display = page ? "none" : "block";
        if (page) {
          page.style.display = "block";
          void page.offsetWidth;
          page.classList.add("view");
        } else {
          home.classList.remove("view");
          void home.offsetWidth;
          home.classList.add("view");
        }
        var cg = page ? page.querySelectorAll(".cat-grid") : [];
        for (var j = 0; j < cg.length; j++) {
          cg[j].classList.add("stagger");
        }
        closeDrop();
        toTop();
      }
      function initAmazon() {
        var old = document.getElementById("hsearch"),
          hl = document.querySelector(".header-link");
        if (old) old.remove();
        var bx = document.createElement("div");
        bx.className = "hbox";
        var opts = '<option value="all">All</option>';
        for (var k in CATNAME) {
          opts += '<option value="' + k + '">' + CATNAME[k] + "</option>";
        }
        bx.innerHTML =
          '<select id="hcat">' +
          opts +
          '</select><input id="hsearch" placeholder="Search Mishwar" autocomplete="off"><button id="hgo" aria-label="Search">&#128269;</button>';
        hl.insertBefore(bx, hl.firstChild);
        var hs = document.getElementById("hsearch"),
          hc = document.getElementById("hcat");
        function doS() {
          SCAT = hc.value;
          go("#/search/" + encodeURIComponent(hs.value));
        }
        hs.addEventListener("input", function () {
          SCAT = hc.value;
          openDrop(hs, hs.value);
        });
        hs.addEventListener("keydown", function (e) {
          if (e.key === "Enter") {
            e.preventDefault();
            doS();
          }
        });
        document.getElementById("hgo").addEventListener("click", doS);
        var hw = document.querySelector(".landing-page-search"),
          hsel = document.getElementById("hcat2");
        if (hw && hsel) {
          hsel.innerHTML = opts;
          var hin = hw.querySelector("input");
          var syncCat = function () {
            SCAT = hsel.value;
          };
          hsel.addEventListener("change", syncCat);
          hsel.addEventListener("click", syncCat);
          if (hin) hin.addEventListener("input", syncCat);
        }
        document.addEventListener("change", function (e) {
          var t = e.target;
          if (t.id === "sortsel") {
            SF.sort = t.value;
            renderSearch(document.getElementById("bigq").value);
          }
          if (t.id === "shopsort") {
            SHOPSORT = t.value;
            var m = decodeURIComponent(location.hash).match(/shop\/(\d+)/);
            if (m) renderShop(+m[1]);
          }
          if (t.getAttribute && t.getAttribute("data-minr") !== null) {
            SF.minr = parseFloat(t.getAttribute("data-minr"));
            renderSearch(document.getElementById("bigq").value);
          }
          if (t.getAttribute && t.getAttribute("data-maxp") !== null) {
            SF.maxp = parseFloat(t.getAttribute("data-maxp"));
            renderSearch(document.getElementById("bigq").value);
          }
        });
        document.addEventListener(
          "click",
          function (e) {
            var t = e.target;
            if (!t.closest) return;
            var cc = t.closest(".cc[data-cat]");
            if (cc) {
              e.stopPropagation();
              SCAT = cc.getAttribute("data-cat");
              renderSearch(document.getElementById("bigq").value);
              return;
            }
            var aq = t.closest("[data-addq]"),
              bu = t.closest("[data-buy]");
            if (aq || bu) {
              e.stopPropagation();
              var p = (aq || bu).getAttribute(aq ? "data-addq" : "data-buy").split("/"),
                s = SHOPS[+p[0]],
                d = s.dishes[+p[1]];
              var n = parseInt(document.getElementById("qtysel").value, 10) || 1;
              for (var i = 0; i < n; i++) addDish(s.id, d.name, i === 0 ? aq || bu : null);
              if (bu)
                setTimeout(function () {
                  openCart(true, "cart");
                }, 800);
              return;
            }
            var dd = t.closest(".dish");
            if (dd && !t.closest(".add")) {
              e.stopPropagation();
              burst(e.clientX, e.clientY, 9, ["#19d1c0", "#67e8f9", "#0a8f86"]);
              go("#/item/" + dd.getAttribute("data-item"));
            }
          },
          true,
        );
        var t0 = document.querySelector(".tot span");
        if (t0) t0.textContent = "Subtotal";
        var ph = document.getElementById("bigq");
        if (ph)
          ph.addEventListener("input", function () {
            SCAT = SCAT;
          });
      }
      init();
      initAmazon();

      /* ===== v7: one realistic icon per category (floating background) =====
   Later: put real photo paths here, e.g. restaurants:"images/food.jpg"
   and that photo replaces the drawn icon (shown as a round picture). */

      /* ---------------------------------------------------------------------
   [19] صور التصنيفات
   أيقونات وصور التصنيفات.
   --------------------------------------------------------------------- */

      var CATEGORY_PHOTOS = {
        restaurants: "",
        pizza: "",
        sweets: "",
        bakery: "",
        coffee: "",
        flowers: "",
        pharmacy: "",
        groceries: "",
        shops: "",
      };
      var CAT_SVG = {
        restaurants:
          '<svg viewBox="0 0 100 100"><defs><radialGradient id="bn" cx="40%" cy="25%" r="80%"><stop offset="0" stop-color="#f6c36b"/><stop offset=".6" stop-color="#d9892b"/><stop offset="1" stop-color="#a65a14"/></radialGradient><linearGradient id="pt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a4125"/><stop offset="1" stop-color="#3f1f10"/></linearGradient><linearGradient id="bb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8a24a"/><stop offset="1" stop-color="#b8651a"/></linearGradient></defs><ellipse cx="50" cy="92" rx="34" ry="5" fill="#000" opacity=".18"/><path d="M14 52C14 24 30 12 50 12s36 12 36 40z" fill="url(#bn)"/><g fill="#fff3d1" opacity=".9"><ellipse cx="34" cy="32" rx="3.5" ry="1.8" transform="rotate(-30 34 32)"/><ellipse cx="50" cy="25" rx="3.5" ry="1.8"/><ellipse cx="66" cy="32" rx="3.5" ry="1.8" transform="rotate(30 66 32)"/><ellipse cx="44" cy="40" rx="3.5" ry="1.8" transform="rotate(-10 44 40)"/><ellipse cx="58" cy="41" rx="3.5" ry="1.8" transform="rotate(15 58 41)"/></g><path d="M10 54q5 7 10 0t10 0 10 0 10 0 10 0 10 0 10 0 10 0v5H10z" fill="#4fa63a"/><path d="M12 62h76l-4 7H16z" fill="#f2b705"/><rect x="12" y="65" width="76" height="12" rx="6" fill="url(#pt)"/><path d="M14 79h72c0 9-8 14-18 14H32c-10 0-18-5-18-14z" fill="url(#bb)"/></svg>',
        pizza:
          '<svg viewBox="0 0 100 100"><defs><linearGradient id="ch" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd35a"/><stop offset="1" stop-color="#f2a516"/></linearGradient><linearGradient id="cr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e0a24d"/><stop offset="1" stop-color="#a8651f"/></linearGradient></defs><ellipse cx="50" cy="92" rx="30" ry="4" fill="#000" opacity=".18"/><path d="M50 90L10 24Q50 6 90 24z" fill="url(#ch)"/><path d="M10 24Q50 6 90 24l-2 6Q50 14 12 30z" fill="url(#cr)"/><g fill="#b3261e"><circle cx="34" cy="38" r="7"/><circle cx="62" cy="36" r="7"/><circle cx="49" cy="58" r="7"/></g><g fill="#d44a3f" opacity=".7"><circle cx="32" cy="36" r="3"/><circle cx="60" cy="34" r="3"/><circle cx="47" cy="56" r="3"/></g><g fill="#3d8b2f"><ellipse cx="48" cy="40" rx="3" ry="1.5"/><ellipse cx="55" cy="72" rx="3" ry="1.5" transform="rotate(40 55 72)"/></g></svg>',
        sweets:
          '<svg viewBox="0 0 100 100"><defs><radialGradient id="dg" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#f3c27a"/><stop offset="1" stop-color="#c2842f"/></radialGradient><radialGradient id="gl" cx="35%" cy="25%" r="85%"><stop offset="0" stop-color="#ff9ccf"/><stop offset="1" stop-color="#e0488f"/></radialGradient></defs><ellipse cx="50" cy="88" rx="36" ry="5" fill="#000" opacity=".18"/><ellipse cx="50" cy="56" rx="40" ry="32" fill="url(#dg)"/><path d="M12 52C14 28 32 20 50 20s36 8 38 32c0 6-6 8-8 3-2-6-6 0-10 2s-8-2-10 4-8 6-10 0-8-4-10 0-8 2-10-3-6-8-10-4c-2 5-8 3-8-2z" fill="url(#gl)"/><ellipse cx="50" cy="52" rx="12" ry="9" fill="#e8f9f7"/><ellipse cx="50" cy="52" rx="12" ry="9" fill="none" stroke="#c2842f" stroke-width="2" opacity=".5"/><g stroke-linecap="round" stroke-width="3"><path d="M26 40l5-2" stroke="#fff"/><path d="M70 38l5 3" stroke="#ffe04a"/><path d="M38 30l4 3" stroke="#7bdcff"/><path d="M62 28l-4 4" stroke="#fff"/><path d="M24 54l4 1" stroke="#ffe04a"/><path d="M76 54l-4 2" stroke="#7bdcff"/></g></svg>',
        bakery:
          '<svg viewBox="0 0 100 100"><defs><linearGradient id="bg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1b957"/><stop offset=".6" stop-color="#cf8a2e"/><stop offset="1" stop-color="#8f5217"/></linearGradient></defs><ellipse cx="50" cy="90" rx="38" ry="4" fill="#000" opacity=".18"/><g transform="rotate(-30 50 50)"><rect x="4" y="34" width="92" height="32" rx="16" fill="url(#bg1)"/><g stroke="#fff0c9" stroke-width="3.5" stroke-linecap="round" opacity=".85"><path d="M22 40l8 20"/><path d="M38 38l8 24"/><path d="M54 38l8 24"/><path d="M70 40l8 20"/></g><rect x="10" y="38" width="80" height="6" rx="3" fill="#fff" opacity=".18"/></g></svg>',
        coffee:
          '<svg viewBox="0 0 100 100"><defs><linearGradient id="cp" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#dfe6e9"/><stop offset=".5" stop-color="#fff"/><stop offset="1" stop-color="#b8c2c7"/></linearGradient><radialGradient id="cf" cx="50%" cy="40%" r="60%"><stop offset="0" stop-color="#c98a52"/><stop offset="1" stop-color="#5d3418"/></radialGradient></defs><ellipse cx="50" cy="90" rx="38" ry="5" fill="#000" opacity=".2"/><ellipse cx="50" cy="82" rx="38" ry="8" fill="#cfd8dc"/><path d="M20 40h56v20c0 14-10 24-28 24S20 74 20 60z" fill="url(#cp)"/><path d="M76 46h6c8 0 8 16 0 16h-8" fill="none" stroke="#c4cdd2" stroke-width="5" stroke-linecap="round"/><ellipse cx="48" cy="40" rx="28" ry="7" fill="#e8ecee"/><ellipse cx="48" cy="40" rx="24" ry="5.5" fill="url(#cf)"/><path d="M40 40q8-4 16 0q-8 3-16 0z" fill="#f2d5b0" opacity=".9"/><g fill="none" stroke="#9aa6ab" stroke-width="3" stroke-linecap="round" opacity=".7"><path d="M38 28q-6-8 0-14q6-6 0-12"/><path d="M52 28q-6-8 0-14q6-6 0-12"/><path d="M64 28q-6-8 0-14"/></g></svg>',
        flowers:
          '<svg viewBox="0 0 100 100"><defs><radialGradient id="pr" cx="50%" cy="30%" r="80%"><stop offset="0" stop-color="#ff9fb8"/><stop offset="1" stop-color="#d9304f"/></radialGradient></defs><ellipse cx="50" cy="94" rx="20" ry="3" fill="#000" opacity=".15"/><path d="M50 52C50 70 52 80 50 92" stroke="#3f8a35" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M50 78c-14-2-20-10-22-18 12 0 20 6 22 18z" fill="#4fa63a"/><path d="M51 70c12-2 18-8 20-16-11 0-18 6-20 16z" fill="#3f8a35"/><g transform="translate(50 34)"><g fill="url(#pr)"><ellipse rx="12" ry="18" transform="rotate(0) translate(0 -12)"/><ellipse rx="12" ry="18" transform="rotate(72) translate(0 -12)"/><ellipse rx="12" ry="18" transform="rotate(144) translate(0 -12)"/><ellipse rx="12" ry="18" transform="rotate(216) translate(0 -12)"/><ellipse rx="12" ry="18" transform="rotate(288) translate(0 -12)"/></g><circle r="9" fill="#f6c33d"/><circle r="9" fill="none" stroke="#b97f10" stroke-width="1.5" opacity=".5"/></g></svg>',
        pharmacy:
          '<svg viewBox="0 0 100 100"><defs><linearGradient id="c1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5fe0d4"/><stop offset="1" stop-color="#0a8f86"/></linearGradient><linearGradient id="c2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb867"/><stop offset="1" stop-color="#e07a10"/></linearGradient></defs><ellipse cx="50" cy="90" rx="36" ry="4" fill="#000" opacity=".18"/><g transform="rotate(-40 50 50)"><rect x="8" y="34" width="84" height="32" rx="16" fill="#fff"/><path d="M50 34H24a16 16 0 0 0 0 32h26z" fill="url(#c1)"/><path d="M50 34h26a16 16 0 0 1 0 32H50z" fill="url(#c2)"/><rect x="14" y="38" width="72" height="7" rx="3.5" fill="#fff" opacity=".35"/></g><circle cx="78" cy="78" r="12" fill="#fff"/><circle cx="78" cy="78" r="12" fill="none" stroke="#d6dfe1" stroke-width="2"/><path d="M78 72v12M72 78h12" stroke="#0a8f86" stroke-width="4" stroke-linecap="round"/></svg>',
        groceries:
          '<svg viewBox="0 0 100 100"><defs><radialGradient id="ap" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#ff7a6b"/><stop offset=".6" stop-color="#d4242a"/><stop offset="1" stop-color="#8e1218"/></radialGradient></defs><ellipse cx="50" cy="92" rx="28" ry="4" fill="#000" opacity=".2"/><path d="M50 30c-10-8-34-6-34 22 0 22 14 40 26 40 4 0 5-2 8-2s4 2 8 2c12 0 26-18 26-40 0-28-24-30-34-22z" fill="url(#ap)"/><path d="M50 30c0-8 2-14 8-20" stroke="#5a3a1a" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M54 20c6-10 18-10 24-6-4 10-14 12-24 6z" fill="#4fa63a"/><ellipse cx="34" cy="48" rx="6" ry="12" fill="#fff" opacity=".28" transform="rotate(20 34 48)"/></svg>',
        shops:
          '<svg viewBox="0 0 100 100"><defs><linearGradient id="sb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2fd3c4"/><stop offset="1" stop-color="#087a72"/></linearGradient></defs><ellipse cx="50" cy="93" rx="32" ry="4" fill="#000" opacity=".2"/><path d="M34 34v-6a16 16 0 0 1 32 0v6" fill="none" stroke="#e07a10" stroke-width="5" stroke-linecap="round"/><path d="M20 34h60l6 54a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4z" fill="url(#sb)"/><path d="M20 34h60l1 8H19z" fill="#fff" opacity=".18"/><circle cx="38" cy="46" r="3.5" fill="#fff"/><circle cx="62" cy="46" r="3.5" fill="#fff"/><path d="M38 70q12 12 24 0" stroke="#ffb867" stroke-width="4" stroke-linecap="round" fill="none"/></svg>',
      };

      /* ===== v4 motion ===== */
      (function () {
        var fx = document.createElement("div");
        fx.className = "fx2";
        var h = "";
        for (var i = 0; i < 5; i++)
          h +=
            '<div class="cl" style="top:' +
            (6 + i * 17) +
            "%;animation-duration:" +
            (38 + i * 9) +
            "s;animation-delay:-" +
            i * 11 +
            "s;opacity:" +
            (0.35 + i * 0.08) +
            ";transform:scale(" +
            (0.7 + i * 0.15) +
            ')"></div>';
        var em = ["🍔", "🍕", "☕", "🌸", "💊", "🛒", "🍰", "🥖", "🍦", "🛵", "🥗", "🍩"];
        var ck = Object.keys(CAT_SVG),
          pos = [6, 17, 28, 39, 50, 61, 72, 83, 93];
        for (i = 0; i < ck.length; i++) {
          var ph = CATEGORY_PHOTOS[ck[i]];
          h +=
            '<div class="fl" style="left:' +
            pos[i] +
            "%;width:" +
            (54 + (i % 3) * 10) +
            "px;animation-duration:" +
            (22 + ((i * 4) % 13)) +
            "s;animation-delay:-" +
            ((i * 7) % 19) +
            's">' +
            (ph ? '<img src="' + ph + '" alt="" class="flp" loading="lazy" decoding="async">' : CAT_SVG[ck[i]]) +
            "</div>";
        }
        for (i = 0; i < 3; i++)
          h +=
            '<div class="ring" style="width:260px;height:260px;left:' +
            (15 + i * 30) +
            "%;top:" +
            (20 + (i % 2) * 35) +
            "%;animation-delay:-" +
            i * 2 +
            's"></div>';
        fx.innerHTML = h;
        document.body.insertBefore(fx, document.body.firstChild);
        var bg = document.getElementById("bgfx");
        if (bg && bg.children.length < 5) {
          bg.insertAdjacentHTML("beforeend", "<i></i><i></i>");
        }
        function dust(x, y) {
          for (var k = 0; k < 14; k++) {
            var d = document.createElement("div");
            d.className = "dust";
            d.style.left = x + "px";
            d.style.top = y + "px";
            var a = Math.random() * 6.28,
              r = 40 + Math.random() * 90;
            d.style.setProperty("--dx", Math.cos(a) * r + "px");
            d.style.setProperty("--dy", Math.sin(a) * r - 30 + "px");
            if (k % 2) d.style.background = "rgba(20,200,184,.85)";
            document.body.appendChild(d);
            setTimeout(
              function (e) {
                e.remove();
              },
              1000,
              d,
            );
          }
        }
        function bike() {
          var b = document.createElement("div");
          b.className = "bike-run";
          b.innerHTML = "<span>🛵💨</span>";
          document.body.appendChild(b);
          setTimeout(function () {
            b.remove();
          }, 7200);
        }
        document.addEventListener("click", function (e) {
          var p = e.target.closest && e.target.closest(".person-box");
          if (!p) return;
          var r = p.getBoundingClientRect();
          dust(r.left + r.width / 2, r.bottom - 10);
          p.classList.remove("go");
          void p.offsetWidth;
          p.classList.add("go");
          setTimeout(function () {
            dust(r.left + r.width / 2, r.bottom - 10);
          }, 900);
          bike();
          var hint = p.querySelector(".rider-hint");
          if (hint) hint.remove();
        });
        function addHint() {
          var p = document.querySelector(".person-box");
          if (p && !p.querySelector(".rider-hint") && !p.dataset.h) {
            p.dataset.h = 1;
            clearInterval(hintT);
            hintT = 0;
            p.style.position = getComputedStyle(p).position;
            p.insertAdjacentHTML("beforeend", '<div class="rider-hint">Tap me! 🛵</div>');
          }
        }
        var hintT = setInterval(addHint, 800);
        window.addEventListener("hashchange", function () {
          if (!hintT) hintT = setInterval(addHint, 800);
        });
      })();

      /* ================= v16: DISTRICTS (auto location, area bar, per-district sections) ================= */

      /* ---------------------------------------------------------------------
   [20] المناطق والموقع
   أبو حمص ودمنهور وكفر الدوار، ومحاولة نعرف انت فين.
   --------------------------------------------------------------------- */

      var MWD = (function () {
        var LIST = [
          { id: "abu-humus", en: "Abu Humus", lat: 31.0957, lon: 30.314 },
          { id: "damanhur", en: "Damanhur", lat: 31.0341, lon: 30.4682 },
          { id: "kafr-el-dawwar", en: "Kafr El Dawwar", lat: 31.1333, lon: 30.1333 },
          { id: "kafr-el-sheikh", en: "Kafr El Sheikh", lat: 31.3815, lon: 30.8514 },
          { id: "tanta", en: "Tanta", lat: 30.7834, lon: 30.9983 },
          { id: "alexandria", en: "Alexandria", lat: 31.2001, lon: 29.9187 },
        ];
        /* Put a shop in a district by name, for example: 'Tabali':'damanhur'. Shops not listed are spread evenly by order. */
        var SHOP_DISTRICT = {
          "Abu Basel Syrian": "abu-humus",
          "Tabali": "abu-humus",
          "Heart Attack": "damanhur",
          "Abu Tarek": "kafr-el-dawwar",
          "Sheikh El Mandi": "abu-humus",
          "Sobhy Kaber": "damanhur",
          "B Laban": "kafr-el-dawwar",
          "Mo'men": "abu-humus",
          "Pizza King": "damanhur",
          "KFC": "kafr-el-dawwar",
          "McDonald's": "abu-humus",
          "Pizza Hut": "damanhur",
          "Cook Door": "kafr-el-dawwar",
          "Hardee's": "abu-humus",
          "Papa John's": "damanhur",
          "Spinneys": "abu-humus",
          "Seoudi": "damanhur",
          "Fathalla Market": "kafr-el-dawwar",
          "Metro Markets": "abu-humus",
          "Hyper One": "damanhur",
          "Kazyon": "kafr-el-dawwar",
          "Gomla Market": "abu-humus",
          "Gourmet Egypt": "damanhur",
          "Awlad Ragab": "kafr-el-dawwar",
          "El Ezaby": "abu-humus",
          "Seif": "damanhur",
          "Misr Pharmacies": "kafr-el-dawwar",
          "Roshdy": "abu-humus",
          "Al Dawaa": "damanhur",
          "19011 Pharmacies": "kafr-el-dawwar",
          "Flowrista": "abu-humus",
          "FloraDoor": "damanhur",
          "Florchet": "kafr-el-dawwar",
          "Bloom Flower": "abu-humus",
          "Interflora": "damanhur",
          "Ezhir": "kafr-el-dawwar",
          "100wardeh": "abu-humus",
          "Panini": "abu-humus",
          "Le Pain du Jour": "damanhur",
          "Le Pain Quotidien": "kafr-el-dawwar",
          "Paul": "abu-humus",
          "RichBake": "damanhur",
          "Monginis": "kafr-el-dawwar",
          "Exception Patissier": "abu-humus",
          "Starbucks": "abu-humus",
          "Costa Coffee": "damanhur",
          "Cilantro": "kafr-el-dawwar",
          "Tim Hortons": "abu-humus",
          "Caribou": "damanhur",
          "Dunkin": "kafr-el-dawwar",
          "Gloria Jean's": "abu-humus",
          "Espressolab": "damanhur",
          "Caffe Nero": "kafr-el-dawwar",
          "El Abd": "abu-humus",
          "Mandarine Koueider": "damanhur",
          "Cinnabon": "kafr-el-dawwar",
          "Baskin Robbins": "abu-humus",
          "Cold Stone": "damanhur",
          "Krispy Kreme": "kafr-el-dawwar",
          "Gelato Mio": "abu-humus",
          "Jumia": "abu-humus",
          "noon": "damanhur",
          "B.TECH": "kafr-el-dawwar",
          "2B": "abu-humus",
          "Tradeline": "damanhur",
          "Raya Shop": "kafr-el-dawwar",
          "Dream 2000": "abu-humus",
          "Fresh Electric": "damanhur",
          "Tornado": "kafr-el-dawwar",
          "El Araby": "abu-humus",
          "Amazon Egypt": "damanhur",
          "Khodeir Fruit Shop": "abu-humus",
          "Sabah El Kheir Veg": "damanhur",
          "El Sayed Fruit Market": "kafr-el-dawwar",
          "Abo Zeid Vegetables": "kafr-el-sheikh",
          "El Nasr Cleaning": "tanta",
          "Dar El Adawat": "alexandria",
          "Home Plus Market": "abu-humus",
          "El Amal Paper": "damanhur",
          "Delta Water": "kafr-el-sheikh",
          "El Baraka Drinks": "tanta",
          "Aqua Abu Humus": "abu-humus",
          "Fresh Juice Corner": "alexandria",
          "El Gazzar": "kafr-el-dawwar",
          "Sabah Chicken": "kafr-el-sheikh",
          "El Wafaa Meat": "tanta",
          "Tarek Poultry": "alexandria",
          "Baby Care": "damanhur",
          "El Tefl World": "kafr-el-dawwar",
          "Mama Store": "kafr-el-sheikh",
          "Happy Baby": "alexandria",
          "Tech Corner": "abu-humus",
          "Laptop Store": "damanhur",
          "El Mohandes Tech": "kafr-el-dawwar",
          "Gadget Point": "tanta",
          "El Nasr Clothes": "tanta",
          "Cotton House": "abu-humus",
          "Abo Ahmed Fashion": "damanhur",
          "City Style": "alexandria",
          "Layla Fashion": "kafr-el-sheikh",
          "Rose Wear": "tanta",
          "Nour Boutique": "abu-humus",
          "El Basha Style": "alexandria",

          "Tanta Fruit": "tanta",
          "Alex Veg": "alexandria",
          "Kafr Home": "kafr-el-sheikh",
          "Damanhur Home": "kafr-el-dawwar",
          "Damanhur Water": "damanhur",
          "Kafr Water": "kafr-el-dawwar",
          "Abu Humus Meat": "abu-humus",
          "Damanhur Poultry": "damanhur",
          "Abu Humus Baby": "abu-humus",
          "Tanta Baby": "tanta",
          "Kafr Tech": "kafr-el-sheikh",
          "Alex Tech": "alexandria",
          "Kafr Fashion": "kafr-el-sheikh",
          "Dawwar Style": "kafr-el-dawwar",
          "Damanhur Boutique": "damanhur",
          "Dawwar Boutique": "kafr-el-dawwar",
          "Pizza Roma": "alexandria",
          "El Sheikh Grill": "kafr-el-sheikh",
          "Tanta Koshary": "tanta",
          "Alex Market": "alexandria",
          "Kafr Fresh Market": "kafr-el-sheikh",
          "Tanta Supermarket": "tanta",
          "Alex Pharmacy": "alexandria",
          "Kafr Pharmacy": "kafr-el-sheikh",
          "Tanta Pharmacy": "tanta",
          "Alex Flowers": "alexandria",
          "Kafr Roses": "kafr-el-sheikh",
          "Tanta Bloom": "tanta",
          "Alex Bakery": "alexandria",
          "Kafr Bakery": "kafr-el-sheikh",
          "Tanta Bakery": "tanta",
          "Alex Coffee": "alexandria",
          "Kafr Cafe": "kafr-el-sheikh",
          "Tanta Cafe": "tanta",
          "Alex Sweets": "alexandria",
          "Kafr Sweets": "kafr-el-sheikh",
          "Tanta Sweets": "tanta",
          "Alex Store": "alexandria",
          "Kafr Store": "kafr-el-sheikh",
          "Tanta Store": "tanta",
        };
        var MAX_KM = 45;
        var cur = LIST[0].id,
          hasChoice = false,
          groups = {};
        function ls(k) {
          try {
            return localStorage.getItem(k);
          } catch (e) {
            return null;
          }
        }
        function ss(k, v) {
          try {
            localStorage.setItem(k, v);
          } catch (e) {}
        }
        function byId(id) {
          for (var i = 0; i < LIST.length; i++) if (LIST[i].id === id) return LIST[i];
          return null;
        }
        function km(a, b, c, d) {
          var R = 6371,
            r = Math.PI / 180,
            x = (c - a) * r,
            y = (d - b) * r,
            h =
              Math.sin(x / 2) * Math.sin(x / 2) +
              Math.cos(a * r) * Math.cos(c * r) * Math.sin(y / 2) * Math.sin(y / 2);
          return 2 * R * Math.asin(Math.sqrt(h));
        }
        function nearest(lat, lon) {
          var best = null,
            bd = 1e9;
          LIST.forEach(function (d) {
            var k = km(lat, lon, d.lat, d.lon);
            if (k < bd) {
              bd = k;
              best = d;
            }
          });
          return { d: best, km: bd };
        }
        function assign() {
          var seen = {};
          SHOPS.forEach(function (s) {
            var id = SHOP_DISTRICT[s.name];
            if (!id || !byId(id)) {
              var n = seen[s.cat] || 0;
              seen[s.cat] = n + 1;
              id = LIST[n % LIST.length].id;
            }
            s.district = id;
          });
        }
        /* split each category page into one section per district */
        function buildGroups() {
          var pages = document.querySelectorAll('.page[id^="page-"]');
          for (var p = 0; p < pages.length; p++) {
            var cat = pages[p].id.slice(5);
            if (!CATDEF[cat]) continue;
            var grid = pages[p].querySelector(".cat-grid");
            if (!grid) continue;
            var cards = [].slice.call(grid.querySelectorAll(".rest-card[data-shop]"));
            var wrap = document.createElement("div");
            wrap.className = "dgroups";
            var secs = {};
            LIST.forEach(function (d) {
              var sec = document.createElement("div");
              sec.className = "dsec";
              sec.setAttribute("data-d", d.id);
              var h = document.createElement("h2");
              h.className = "sec-title";
              h.textContent = d.en + " " + CATNAME[cat];
              var g = document.createElement("div");
              g.className = "cat-grid";
              sec.appendChild(h);
              sec.appendChild(g);
              wrap.appendChild(sec);
              secs[d.id] = g;
            });
            cards.forEach(function (c) {
              var s = SHOPS[parseInt(c.getAttribute("data-shop"), 10)];
              if (s) secs[s.district].appendChild(c);
            });
            LIST.forEach(function (d) {
              if (!secs[d.id].children.length) {
                var e = document.createElement("div");
                e.className = "sec-title";
                e.style.fontSize = "15px";
                e.textContent = "Coming soon";
                secs[d.id].appendChild(e);
              }
            });
            grid.parentNode.replaceChild(wrap, grid);
            groups[cat] = wrap;
          }
        }
        function order() {
          for (var cat in groups) {
            var wrap = groups[cat],
              secs = wrap.querySelectorAll(".dsec"),
              arr = [].slice.call(secs);
            arr.sort(function (a, b) {
              return (
                (a.getAttribute("data-d") === cur ? 0 : 1) -
                (b.getAttribute("data-d") === cur ? 0 : 1)
              );
            });
            arr.forEach(function (s) {
              wrap.appendChild(s);
              var on = s.getAttribute("data-d") === cur;
              s.classList.toggle("first", on);
              s.style.display = on ? "" : "none";
            });
          }
          paintBars();
        }
        /* v26: القايمة بتتغيّر في نفس اللحظة — كل كارت محل بيتخفي لو مش في المدينة المختارة */
        function filterCards() {
          var cards = document.querySelectorAll(".rest-card[data-shop]");
          for (var i = 0; i < cards.length; i++) {
            var s = SHOPS[parseInt(cards[i].getAttribute("data-shop"), 10)];
            if (!s) continue;
            cards[i].style.display = s.district === cur ? "" : "none";
          }
        }
        function set(id, byUser) {
          if (!byId(id)) return;
          cur = id;
          hasChoice = true;
          ss("mw_dist", id);
          if (byUser) ss("mw_dist_user", "1");
          order();
          filterCards();
          var h = decodeURIComponent(location.hash || "");
          if (h.indexOf("#/search") === 0 && typeof renderSearch === "function") {
            var q = h.indexOf("/", 2) > -1 ? h.slice(9) : "";
            renderSearch(q);
          }
          document.dispatchEvent(new CustomEvent("mwdistrict", { detail: id }));
          /* v26: القايمة تتغيّر في نفس اللحظة، وأي رسم بعد كده يفضل مقيّد بالمدينة */
          filterCards();
          setTimeout(filterCards, 60);
          setTimeout(filterCards, 300);
        }
        function mapFor(lat, lon, zoomBox) {
          var b = zoomBox || 0.12;
          var f = document.getElementById("distmap");
          if (!f) return;
          f.src =
            "https://www.openstreetmap.org/export/embed.html?bbox=" +
            (lon - b) +
            "%2C" +
            (lat - b * 0.6) +
            "%2C" +
            (lon + b) +
            "%2C" +
            (lat + b * 0.6) +
            "&layer=mapnik&marker=" +
            lat +
            "%2C" +
            lon;
        }
        function openModal() {
          var m = document.getElementById("distm");
          if (!m) return;
          var o = document.getElementById("distOpts");
          o.innerHTML = LIST.map(function (d) {
            return (
              '<button type="button" class="dopt' +
              (d.id === cur ? " on" : "") +
              '" data-pick="' +
              d.id +
              '">' +
              d.en +
              "</button>"
            );
          }).join("");
          var c = byId(cur);
          mapFor(c.lat, c.lon);
          document.getElementById("distStat").textContent = "";
          m.classList.add("open");
        }
        function closeModal() {
          var m = document.getElementById("distm");
          if (m) m.classList.remove("open");
        }
        /* auto = silent on page load (modal only if no area is known); manual = opened by the user */
        function detect(manual) {
          var st = document.getElementById("distStat");
          function fail(msg) {
            if (!manual && hasChoice) return;
            openModal();
            var s2 = document.getElementById("distStat");
            if (s2) s2.textContent = msg;
          }
          if (!navigator.geolocation) {
            fail("Location is not available on this device. Choose your area.");
            return;
          }
          if (manual && typeof toast === "function") toast("Finding your location...");
          navigator.geolocation.getCurrentPosition(
            function (p) {
              var lat = p.coords.latitude,
                lon = p.coords.longitude,
                n = nearest(lat, lon);
              if (n.km > MAX_KM) {
                mapFor(lat, lon, 0.08);
                fail("You are outside our delivery areas. Please choose one.");
                return;
              }
              try {
                localStorage.removeItem("mw_dist_user");
              } catch (e) {}
              set(n.d.id, false);
              closeModal();
              if (manual && typeof toast === "function") toast("Showing " + n.d.en);
            },
            function (err) {
              fail(
                err && err.code === 1
                  ? "Location permission was denied. Choose your area below."
                  : "Could not get your location. Choose your area below.",
              );
            },
            { enableHighAccuracy: false, timeout: 12000, maximumAge: 300000 },
          );
        }
        function barHTML() {
          var c0 = byId(cur) || LIST[0];
          var rows = LIST.map(function (d) {
            return (
              '<button type="button" class="arearow' +
              (d.id === c0.id ? " on" : "") +
              '" data-d="' +
              d.id +
              '"><span class="aretick"></span><span class="areanm">' +
              d.en +
              "</span></button>"
            );
          }).join("");
          return (
            '<button type="button" class="areachip" data-areatoggle="1" aria-expanded="false" aria-haspopup="listbox">' +
            '<span class="areapin"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11z"></path><circle cx="12" cy="10" r="2.6"></circle></svg></span>' +
            '<span class="areatxt"><span class="arealab">Your area</span><span class="areacur">' +
            c0.en +
            "</span></span>" +
            '<span class="areachev"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="#0a8f86" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"></path></svg></span></button>' +
            '<button type="button" class="arealocbtn" data-detect="1" aria-label="Use my location">' +
            '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#0a8f86" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"></circle><path d="M12 2.8v2.6M12 18.6v2.6M2.8 12h2.6M18.6 12h2.6"></path></svg>' +
            "<span>Use my location</span></button>" +
            '<div class="areamenu" hidden>' +
            rows +
            '<button type="button" class="arealoc" data-detect="1"><span class="areadot"></span>Use my location</button>' +
            "</div>"
          );
        }
        function paintBars() {
          var rows = document.querySelectorAll(".distbar .arearow");
          for (var j = 0; j < rows.length; j++) {
            var on = rows[j].getAttribute("data-d") === cur;
            rows[j].className = "arearow" + (on ? " on" : "");
          }
          var d0 = byId(cur);
          var cs = document.querySelectorAll(".distbar .areacur");
          for (var k = 0; k < cs.length; k++) if (d0) cs[k].textContent = d0.en;
        }
        function mountBars() {
          var targets = [];
          var home = document.getElementById("home");
          var tr = home && home.querySelector(".trending");
          if (tr) targets.push([tr, "before"]);
          var pages = document.querySelectorAll('.page[id^="page-"]');
          for (var i = 0; i < pages.length; i++) {
            var c = pages[i].id.slice(5);
            if (CATDEF[c]) {
              var sec = pages[i].querySelector(".popular");
              if (sec) {
                var hd = sec.querySelector(".popular-header");
                if (hd) targets.push([hd, "after"]);
              }
            }
          }
          targets.forEach(function (t) {
            var b = document.createElement("div");
            b.className = "distbar";
            b.innerHTML = barHTML();
            if (t[1] === "before") t[0].parentNode.insertBefore(b, t[0]);
            else t[0].parentNode.insertBefore(b, t[0].nextSibling);
          });
        }
        function init() {
          assign();
          buildGroups();
          mountBars();
          var saved = ls("mw_dist");
          if (saved && byId(saved)) {
            cur = saved;
            hasChoice = true;
          }
          paintBars();
          order();
          document.addEventListener("click", function (e) {
            var t = e.target;
            if (!t.closest) return;
            var tg = t.closest("[data-areatoggle]");
            if (tg) {
              var mn = tg.parentNode && tg.parentNode.querySelector(".areamenu");
              if (mn) {
                var hid = mn.hasAttribute("hidden");
                if (hid) {
                  mn.removeAttribute("hidden");
                  mn.classList.remove("up");
                  try {
                    var mr = mn.getBoundingClientRect();
                    if (mr.bottom > (window.innerHeight || 0) - 12) mn.classList.add("up");
                  } catch (e) {}
                } else mn.setAttribute("hidden", "");
                tg.setAttribute("aria-expanded", hid ? "true" : "false");
              }
              return;
            }
            var p = t.closest(".dpill, .arearow");
            if (p) {
              set(p.getAttribute("data-d"), true);
              var mm = p.closest(".areamenu");
              if (mm) {
                mm.setAttribute("hidden", "");
                var ch = mm.parentNode && mm.parentNode.querySelector(".areachip");
                if (ch) ch.setAttribute("aria-expanded", "false");
              }
              return;
            }
            if (t.closest("[data-detect]")) {
              e.preventDefault();
              detect(true);
              return;
            }
            var pk = t.closest("[data-pick]");
            if (pk) {
              set(pk.getAttribute("data-pick"), true);
              closeModal();
              return;
            }
            if (t.id === "distx" || t.id === "distm") closeModal();
          });
          /* v26: كل ما الصفحة تتغيّر نعيد تطبيق فلتر المدينة كام مرة، لأن الصفحة
             بترسم كروتها بعد الانتقال. */
          window.addEventListener("hashchange", function () {
            [30, 150, 350, 700, 1200].forEach(function (ms) {
              setTimeout(function () {
                try { filterCards(); } catch (e) {}
              }, ms);
            });
          });
          if (!ls("mw_dist_user")) {
            setTimeout(function () {
              detect(false);
            }, 600);
          }
          document.addEventListener("click", function (e) {
            var t = e.target;
            if (!t.closest) return;
            if (t.closest(".areachip") || t.closest(".areamenu")) return;
            var ms = document.querySelectorAll(".areamenu:not([hidden])");
            for (var i = 0; i < ms.length; i++) ms[i].setAttribute("hidden", "");
            var cs = document.querySelectorAll('.areachip[aria-expanded="true"]');
            for (var j = 0; j < cs.length; j++) cs[j].setAttribute("aria-expanded", "false");
          });
        }
        return {
          list: LIST,
          cur: function () {
            return byId(cur);
          },
          set: set,
          init: init,
          byId: byId,
          fromProfile: function (id) {
            if (id && byId(id) && !ls("mw_dist_user")) set(id, false);
          },
        };
      })();
      (function () {
        /* search shows the chosen area */
        var _s = search;
        search = function (q) {
          var r = _s(q),
            d = MWD.cur().id;
          var sh = r.shops.filter(function (s) {
            return s.district === d;
          });
          var di = r.dishes.filter(function (x) {
            return x.shop.district === d;
          });
          window.MW_FB = "";
          if (!sh.length && !di.length && (r.shops.length || r.dishes.length)) {
            window.MW_FB = "1";
            return r;
          }
          r.shops = sh;
          r.dishes = di;
          return r;
        };
        MWD.init();
      })();

      /* v79: SUPPORT_PHONE is used by the order card and payment text far below this
         block, so it has to live in the outer scope, not inside it. */
      var SUPPORT_PHONE = "01011423619";
      /* ================= v15: nav pages (Home, Services, Contact) ================= */
      (function () {
        var SUPPORT_PHONE = "01011423619"; /* the support number shown on the Contact page */
        var NOTIFY_BASE = "https://mishwar-notify.mishwar-app.workers.dev";
        var VAPID_PUB =
          "BEO2yN5cTdefzPlog6xYgDVfXNGpCZ7ZgLpFDgyOEaa5LRtIMXFtG7VymRn8651xc90rhObdwM1u02ll9-ajKRo";
        function pushReady() {
          return "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
        }
        function b64u8(s) {
          var p = "=".repeat((4 - (s.length % 4)) % 4),
            b = atob((s + p).replace(/-/g, "+").replace(/_/g, "/")),
            a = new Uint8Array(b.length);
          for (var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i);
          return a;
        }
        function pushState() {
          if (!pushReady()) return Promise.resolve("unsupported");
          return navigator.serviceWorker.ready
            .then(function (r) { return r.pushManager.getSubscription(); })
            .then(function (s) { return s ? "on" : "off"; })
            .catch(function () { return "off"; });
        }
        function isWebView() {
          var ua = navigator.userAgent || "";
          if (/(FBAN|FBAV|Instagram|WhatsApp|Line\/|MicroMessenger|Snapchat|TikTok|musical_ly)/i.test(ua)) return true;
          if (/Android/i.test(ua) && /; wv\)/.test(ua)) return true;
          if (/iPhone|iPad|iPod/i.test(ua) && !/Safari\/|CriOS|FxiOS|EdgiOS/i.test(ua)) return true;
          return false;
        }
        function pushBlocker() {
          if (isWebView()) return "webview";
          if (!pushReady()) return "unsupported";
          if (Notification.permission === "denied") return "denied";
          return "";
        }
        function enablePush(opts) {
          var who = opts || {};
          if (isWebView()) return Promise.reject(new Error("webview"));
          if (!pushReady()) return Promise.reject(new Error("unsupported"));
          if (Notification.permission === "denied") return Promise.reject(new Error("denied"));
          var ask;
          try {
            ask = Notification.permission === "granted" ? Promise.resolve("granted") : Notification.requestPermission();
          } catch (e) {
            ask = Promise.resolve(Notification.permission);
          }
          return ask
            .then(function (p) {
              if (p !== "granted") throw new Error("denied");
              return Promise.race([
                navigator.serviceWorker.ready,
                new Promise(function (_, rej) {
                  setTimeout(function () {
                    rej(new Error("sw-timeout"));
                  }, 8000);
                }),
              ]);
            })
            .then(function (r) {
              return r.pushManager.getSubscription().then(function (s) {
                return (
                  s ||
                  r.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64u8(VAPID_PUB) })
                );
              });
            })
            .then(function (s) {
              return idTok().then(function (t) {
                return notifyPost(
                  "/subscribe",
                  {
                    endpoint: s.endpoint,
                    keys: s.toJSON().keys,
                    role: who.role || "admin",
                    uid: who.uid || "",
                  },
                  t,
                );
              });
            })
            .then(function (r) {
              if (!r.ok) throw new Error("subscribe " + r.status);
              return true;
            });
        }
        function idTok(force) {
          try {
            var u = window.firebase && firebase.auth && firebase.auth().currentUser;
            if (!u) return Promise.resolve("");
            return u.getIdToken(!!force).catch(function () { return ""; });
          } catch (e) {
            return Promise.resolve("");
          }
        }
        function notifyPost(path, p, token) {
          var h = { "Content-Type": "application/json" };
          if (token) h.Authorization = "Bearer " + token;
          return fetch(NOTIFY_BASE + path, { method: "POST", headers: h, body: JSON.stringify(p) });
        }
        /* v65: never fail silently. A 401/403 means the ID token was missing or
           stale, so refresh it once and retry; if it still fails, say so. */
        function notifyFail() {
          try {
            toast2(
              isAr()
                ? "الأوردر اتعمل، بس إشعار التليجرام ما اتبعتش. راجع الدفع من لوحة الإدارة."
                : "The order was placed, but the Telegram alert did not go through. Check the payment from the admin panel."
            );
          } catch (e) {}
        }
        function notifyTry(path, p, attempt) {
          return idTok(attempt > 0).then(function (t) {
            if (!t) {
              if (attempt < 1) return notifyTry(path, p, attempt + 1);
              notifyFail();
              return false;
            }
            return fetch(NOTIFY_BASE + path, {
              method: "POST",
              headers: { "Content-Type": "application/json", Authorization: "Bearer " + t },
              body: JSON.stringify(p),
            }).then(
              function (r) {
                if ((r.status === 401 || r.status === 403) && attempt < 1) return notifyTry(path, p, attempt + 1);
                if (!r.ok) {
                  notifyFail();
                  return false;
                }
                return r
                  .json()
                  .then(function (j) {
                    if (j && j.telegram === "error") notifyFail();
                    return true;
                  })
                  .catch(function () { return true; });
              },
              function () {
                if (attempt < 1) return notifyTry(path, p, attempt + 1);
                notifyFail();
                return false;
              }
            );
          });
        }
        function notifyAccount(uid) {
          if (!uid) return;
          idTok().then(function (tok) {
            if (!tok) return;
            notifyPost("/notify-account", { uid: uid, at: Date.now() }, tok).catch(function () {});
          });
        }
        function notifyAdmin(p) {
          try {
            notifyTry("/notify", p, 0);
          } catch (e) {}
        }
        function notifyRiders(uids, p) {
          if (!uids || !uids.length) return;
          idTok().then(function (tok) {
          for (var i = 0; i < uids.length && i < 5; i++) {
            (function (u) {
              if (!u) return;
              var q = {};
              for (var k in p) q[k] = p[k];
              q.to = "rider";
              q.uid = u;
              notifyPost("/notify", q, tok).catch(function () {});
            })(uids[i]);
          }
          });
        }
        window.__mwNotify = { state: pushState, enable: enablePush, blocker: pushBlocker, isWebView: isWebView, notify: notifyAdmin, account: notifyAccount, riders: notifyRiders };
        /* v70: a small build tag so anyone can tell which version their browser is running. */
        (function mwVersionTag() {
          /* v95: the build tag is for diagnostics only, never shown on page. */
          try {
            var old = document.getElementById("mwVer");
            if (old && old.parentNode) old.parentNode.removeChild(old);
            var m = document.querySelector('meta[name="mw-build"]');
            if (!m) {
              m = document.createElement("meta");
              m.setAttribute("name", "mw-build");
              document.head.appendChild(m);
            }
            m.setAttribute("content", "v4");
            if (window.console && console.log) console.log("[mishwar] build v4");
          } catch (e) {}
        })();
        function wire() {
          var links = document.querySelectorAll(".header-link a");
          for (var i = 0; i < links.length; i++) {
            var tx = links[i].textContent.trim();
            if (/^home$/i.test(tx)) {
              links[i].setAttribute("href", "#");
              links[i].setAttribute("data-home", "1");
            } else if (/^services$/i.test(tx)) links[i].setAttribute("href", "#/services");
            else if (/^contact us$/i.test(tx)) links[i].setAttribute("href", "#/contact");
          }
          var lg = document.querySelector(".header .logo");
          if (lg) {
            lg.style.cursor = "pointer";
            lg.setAttribute("data-home", "1");
          }
          document.addEventListener(
            "click",
            function (e) {
              var h = e.target.closest && e.target.closest("[data-home]");
              if (!h) return;
              e.preventDefault();
              if (!location.hash || location.hash === "#") {
                showPage();
              } else {
                location.hash = "";
              }
            },
            true,
          );
          var cl = document.getElementById("contactLinks");
          var rows = "";
          if (SUPPORT_PHONE)
            rows +=
              '<a class="crow" href="tel:' +
              SUPPORT_PHONE.replace(/[^\d+]/g, "") +
              '">📞 Support: ' +
              SUPPORT_PHONE +
              "</a>";
          if (!rows)
            rows =
              '<div class="cnote" style="font-size:14px">Send us a message and we will reply to your phone number.</div>';
          cl.innerHTML = rows;
          document.getElementById("cSend").addEventListener("click", function () {
            var n = document.getElementById("cName").value.trim(),
              p = document.getElementById("cPhone").value.trim(),
              m = document.getElementById("cMsg").value.trim(),
              er = document.getElementById("cErr");
            er.textContent = "";
            if (n.length < 2 || p.length < 7 || m.length < 3) {
              er.textContent = "Enter your name, phone and message.";
              return;
            }
            if (!window.MW || !MW.sendContact) {
              er.textContent = "Messages are not available right now.";
              return;
            }
            var b = this;
            b.disabled = true;
            MW.sendContact({ name: n, phone: p, message: m })
              .then(function () {
                document.getElementById("cMsg").value = "";
                toast("Message sent. We will contact you soon.");
              })
              .catch(function (x) {
                er.textContent =
                  x && x.code === "permission-denied"
                    ? "Please sign in to send a message."
                    : (x && x.message) || "Could not send.";
              })
              .then(function () {
                b.disabled = false;
              });
          });
        }
        wire();
      })();

      /* ================================================================
   MISHWAR ACCOUNTS + RIDERS + PWA   (v5)
   STEP 1 for you: paste your Firebase keys below (see the steps).
   Leave apiKey empty = DEMO MODE (works in this browser only).
   ================================================================ */

      /* ---------------------------------------------------------------------
   [21] Firebase
   الإعداد بتاع قاعدة البيانات وتسجيل الدخول.
   --------------------------------------------------------------------- */

      var MISHWAR_FIREBASE = window.MISHWAR_FIREBASE_CFG || {
        apiKey: "AIzaSyB9myyBB31LECBGgdgUKyTYaSDLBWLUEJk",
        authDomain: "mishwar-70598.firebaseapp.com",
        projectId: "mishwar-70598",
        storageBucket: "mishwar-70598.firebasestorage.app",
        messagingSenderId: "444656714401",
        appId: "1:444656714401:web:180481c6b0d662080fa6e0",
      };
      (function () {
        /* ---------------------------------------------------------------------
   [22] أدوات صغيرة للـ Firebase
   اختصارات وحفظ في المتصفح.
   --------------------------------------------------------------------- */

        var $ = function (i) {
          return document.getElementById(i);
        };
        var FB_ON = !!(MISHWAR_FIREBASE.apiKey && MISHWAR_FIREBASE.projectId);
        var ME = null,
          onAuthCbs = [],
          B = null,
          offerTimers = {},
          seenOffers = {};
        function ls(k, d) {
          try {
            return JSON.parse(localStorage.getItem(k)) || d;
          } catch (e) {
            return d;
          }
        }
        function lw(k, v) {
          try {
            localStorage.setItem(k, JSON.stringify(v));
          } catch (e) {}
        }
        function uid() {
          return "u" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
        }
        function pickNext(riders, last, excl) {
          var l = riders
            .filter(function (r) {
              return r.online && excl.indexOf(r.uid) < 0;
            })
            .map(function (r) {
              return r.uid;
            })
            .sort();
          if (!l.length) return null;
          for (var i = 0; i < l.length; i++) if (l[i] > last) return l[i];
          return l[0];
        }
        /* ---------- DEMO backend (localStorage, same browser) ---------- */

        /* ---------------------------------------------------------------------
   [23] وضع الديمو
   نسخة بتشتغل من غير Firebase، للتجربة.
   --------------------------------------------------------------------- */

        var Demo = {
          init: function () {
            var s = localStorage.getItem("mw_sess");
            if (s) {
              var u = ls("mw_users", {})[s];
              if (u) ME = u;
            }
          },
          signUp: function (d) {
            return new Promise(function (res, rej) {
              var us = ls("mw_users", {});
              for (var k in us)
                if (us[k].email === d.email)
                  return rej(new Error("This email is already registered."));
              var u = {
                uid: uid(),
                name: d.name,
                phone: d.phone,
                email: d.email,
                pass: d.pass,
                role: d.role,
                vehicle: d.vehicle || "",
                district: d.district || "",
                online: false,
                approved: true,
              };
              us[u.uid] = u;
              lw("mw_users", us);
              localStorage.setItem("mw_sess", u.uid);
              ME = u;
              res(u);
            });
          },
          signIn: function (e, p) {
            return new Promise(function (res, rej) {
              var us = ls("mw_users", {});
              for (var k in us)
                if (us[k].email === e && us[k].pass === p) {
                  localStorage.setItem("mw_sess", k);
                  ME = us[k];
                  return res(us[k]);
                }
              rej(new Error("Wrong email or password."));
            });
          },
          signOut: function () {
            localStorage.removeItem("mw_sess");
            ME = null;
            return Promise.resolve();
          },
          setOnline: function (v) {
            var us = ls("mw_users", {});
            if (us[ME.uid]) {
              us[ME.uid].online = v;
              lw("mw_users", us);
              ME.online = v;
            }
            return Promise.resolve();
          },
          riders: function () {
            var us = ls("mw_users", {});
            return Object.keys(us)
              .filter(function (k) {
                return us[k].role === "rider";
              })
              .map(function (k) {
                return {
                  uid: k,
                  online: us[k].online,
                  name: us[k].name,
                  approved: us[k].approved !== false,
                  lat: us[k].lat,
                  lng: us[k].lng,
                  locAt: us[k].locAt,
                };
              });
          },
          createOrder: function (o) {
            var p = pickTop(this.riders(), orderPt(o), [], 3);
            var os = ls("mw_orders", []);
            o.id = "o" + Date.now();
            o.customerId = ME.uid;
            o.customerName = ME.name;
            o.offeredTo = p;
            o.status = p.length ? "offered" : "waiting";
            o.declined = [];
            o.createdAt = Date.now();
            o.offeredAt = Date.now();
            os.push(o);
            lw("mw_orders", os);
            return Promise.resolve(o.id);
          },
          watchMy: function (cb) {
            function t() {
              cb(
                ls("mw_orders", [])
                  .filter(function (o) {
                    return o.customerId === ME.uid;
                  })
                  .sort(function (a, b) {
                    return b.createdAt - a.createdAt;
                  }),
              );
            }
            t();
            var i = setInterval(function () {
              if (document.hidden) return;
              t();
            }, 1000);
            return function () {
              clearInterval(i);
            };
          },
          watchRider: function (cb) {
            function t() {
              var os = ls("mw_orders", []);
              cb({
                offers: os.filter(function (o) {
                  return (o.offeredTo || []).indexOf(ME.uid) >= 0 && o.status === "offered";
                }),
                active: os.filter(function (o) {
                  return o.riderId === ME.uid && o.status !== "delivered" && o.status !== "canceled";
                }),
                open: os.filter(function (o) {
                  return o.status === "unassigned";
                }),
                done: os.filter(function (o) {
                  return o.riderId === ME.uid && o.status === "delivered";
                }).length,
                all: os.filter(function (o) {
                  return o.riderId === ME.uid;
                }),
              });
            }
            t();
            var i = setInterval(function () {
              if (document.hidden) return;
              t();
            }, 1000);
            return function () {
              clearInterval(i);
            };
          },
          _upd: function (id, fn) {
            var os = ls("mw_orders", []);
            os.forEach(function (o) {
              if (o.id === id) fn(o);
            });
            lw("mw_orders", os);
            return Promise.resolve();
          },
          accept: function (id) {
            return this._upd(id, function (o) {
              if (
                !o.riderId &&
                ((o.offeredTo || []).indexOf(ME.uid) >= 0 || o.status === "unassigned")
              ) {
                o.riderId = ME.uid;
                o.riderName = ME.name;
                o.riderPhone = ME.phone;
                o.status = "accepted";
                o.acceptedAt = Date.now();
                o.offeredTo = [];
              }
            });
          },
          riderDispatch: function () {
            var self = this,
              os = ls("mw_orders", []);
            os.filter(function (o) {
              return o.status === "waiting";
            }).forEach(function (o) {
              self.redispatch(o);
            });
            return Promise.resolve();
          },
          redispatch: function (o) {
            var self = this;
            return this._upd(o.id, function (x) {
              if (x.status !== "waiting") return;
              var n = pickTop(self.riders(), orderPt(x), x.declined || [], 3);
              if (n.length) {
                x.offeredTo = n;
                x.status = "offered";
                x.offeredAt = Date.now();
              }
            });
          },
          decline: function (id) {
            var self = this;
            return this._upd(id, function (o) {
              o.declined.push(ME.uid);
              var rem = (o.offeredTo || []).filter(function (u) {
                return u !== ME.uid && o.declined.indexOf(u) < 0;
              });
              var n = rem.length ? rem : pickTop(self.riders(), orderPt(o), o.declined, 3);
              o.offeredTo = n;
              o.status = n.length ? "offered" : "waiting";
              o.offeredAt = Date.now();
            });
          },
          setStatus: function (id, s, x) {
            return this._upd(id, function (o) {
              if (o.riderId === ME.uid) {
                o.status = s;
                if (x) for (var k in x) o[k] = x[k];
              }
            });
          },
          setLoc: function (a, b) {
            var us = ls("mw_users", {});
            if (us[ME.uid]) {
              us[ME.uid].lat = a;
              us[ME.uid].lng = b;
              us[ME.uid].locAt = Date.now();
              lw("mw_users", us);
            }
            return Promise.resolve();
          },
          setOrderLoc: function (id, a, b) {
            return this._upd(id, function (o) {
              if (o.riderId === ME.uid) {
                o.riderLat = a;
                o.riderLng = b;
                o.riderLocAt = Date.now();
              }
            });
          },
          refreshMe: function () {
            return Promise.resolve();
          },
          saveRiderDocs: function () {
            ME.hasId = true;
            return Promise.resolve();
          },
          walletGet: function () {
            /* wallet removed */
            return Promise.resolve(0);
          },
          walletAdd: function (n) {
            /* wallet removed */
            return Promise.reject(new Error("Wallet is not available"));
            var k = "mw_wallet_" + ME.uid,
              b = (parseInt(localStorage.getItem(k) || "0", 10) || 0) + n;
            if (b < 0) return Promise.reject(new Error("Not enough wallet balance."));
            localStorage.setItem(k, String(b));
            return Promise.resolve(b);
          },
        };
        /* ---------- FIREBASE backend ---------- */

        /* ---------------------------------------------------------------------
   [24] وضع Firebase الحقيقي
   القراية والكتابة في قاعدة البيانات.
   --------------------------------------------------------------------- */

        var Fire = {
          auth: null,
          db: null,
          signingUp: false,
          load: function () {
            return new Promise(function (res, rej) {
              var base = "https://www.gstatic.com/firebasejs/10.12.2/",
                n = 0,
                L = [
                  "firebase-app-compat.js",
                  "firebase-auth-compat.js",
                  "firebase-firestore-compat.js",
                ];
              (function nx() {
                if (n >= L.length) return res();
                var s = document.createElement("script");
                s.src = base + L[n++];
                s.onload = nx;
                s.onerror = function () {
                  rej(new Error("Could not load Firebase (check internet)."));
                };
                document.head.appendChild(s);
              })();
            });
          },
          init: function () {
            var self = this;
            return this.load().then(function () {
              firebase.initializeApp(MISHWAR_FIREBASE);
              self.auth = firebase.auth();
              /* v73: keep the session across refreshes and tab closes. */
              try {
                self.auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL).catch(function () {});
              } catch (e) {}
              self.db = firebase.firestore();
              self.auth.onAuthStateChanged(function (u) {
                if (self.signingUp) return;
                if (!u) {
                  ME = null;
                  fire();
                  return;
                }
                /* v78: flip the header and rebind the orders listener from the auth
                   session right away, then let the profile read fill in the name. */
                if (!ME || ME.uid !== u.uid) {
                  ME = {
                    uid: u.uid,
                    email: u.email || "",
                    name: (u.email || "there").split("@")[0],
                    role: "customer",
                  };
                  fire();
                }
                self.loadUser(u.uid).then(fire);
              });
            });
          },
          loadUser: function (id) {
            return this.db
              .doc("users/" + id)
              .get()
              .then(function (d) {
                if (!d.exists) {
                  /* v78: a signed-in user with no profile doc must still count as
                     signed in, otherwise ME stays null and the UI never updates. */
                  var cu = firebase.auth().currentUser;
                  ME = {
                    uid: id,
                    email: (cu && cu.email) || "",
                    name: ((cu && cu.email) || "there").split("@")[0],
                    role: "customer",
                  };
                  return;
                }
                if (d.exists) {
                  /* v74: the doc id always wins, so a stray uid field can never blank it. */
                  ME = Object.assign({}, d.data(), { uid: id });
                  if (ME.role === "rider")
                    return Fire.db
                      .doc("riders/" + id)
                      .get()
                      .then(function (r) {
                        if (r.exists) {
                          ME.online = !!r.data().online;
                          ME.approved = r.data().approved === true;
                          ME.rejected = r.data().rejected === true;
                        } else {
                          ME.online = false;
                          ME.approved = false;
                          return Fire.db
                            .doc("riders/" + id)
                            .set({
                              name: ME.name,
                              phone: ME.phone || "",
                              online: false,
                              approved: false,
                            })
                            .then(function () {
                              ME.hasId = false;
                            });
                        }
                        if (!ME.approved)
                          return Fire.db
                            .doc("riders_private/" + id)
                            .get()
                            .then(function (p) {
                              ME.hasId = p.exists;
                            })
                            .catch(function () {});
                      });
                }
              });
          },
          signUp: function (d) {
            var self = this,
              stage = "account";
            self.signingUp = true;
            return this.auth
              .createUserWithEmailAndPassword(d.email, d.pass)
              .catch(function (e) {
                if (e.code !== "auth/email-already-in-use") throw e;
                return self.auth.signInWithEmailAndPassword(d.email, d.pass).then(function (c) {
                  return self.db
                    .doc("users/" + c.user.uid)
                    .get()
                    .then(function (x) {
                      if (x.exists)
                        throw new Error(
                          "Account already exists. Sign in to finish your rider documents.",
                        );
                      return c;
                    });
                });
              })
              .then(function (c) {
                stage = "profile";
                var id = c.user.uid;
                return self.db
                  .doc("users/" + id)
                  .set({
                    name: d.name,
                    phone: d.phone,
                    email: d.email,
                    role: d.role,
                    district: d.district || "",
                  })
                  .then(function () {
                    if (d.role === "rider") {
                      stage = "rider profile";
                      return self.db
                        .doc("riders/" + id)
                        .set({
                          vehicle: d.vehicle || "",
                          online: false,
                          approved: false,
                        })
                        .then(function () {
                          stage = "ID photos";
                          return self.db.doc("riders_private/" + id).set({
                            name: d.name,
                            phone: d.phone,
                            idNumber: d.nid,
                            selfie: d.selfie,
                            idPhoto: d.idp,
                            createdAt: Date.now(),
                          })
                          .then(function () {
                            try {
                              if (window.__mwNotify && window.__mwNotify.account) window.__mwNotify.account(id);
                            } catch (e) {}
                          });
                        });
                    }
                  })
                  .then(function () {
                    ME = {
                      uid: id,
                      name: d.name,
                      phone: d.phone,
                      email: d.email,
                      role: d.role,
                      district: d.district || "",
                      online: false,
                      approved: false,
                      hasId: d.role === "rider",
                    };
                    return ME;
                  });
              })
              .catch(function (e) {
                if (e.code === "permission-denied")
                  throw new Error(
                    "Permission denied while saving " +
                      stage +
                      ". Publish the matching Firestore rules, then sign in or retry.",
                  );
                throw e;
              })
              .finally(function () {
                self.signingUp = false;
              });
          },
          signIn: function (e, p) {
            var self = this;
            return this.auth.signInWithEmailAndPassword(e, p).then(function (c) {
              return self.loadUser(c.user.uid).then(function () {
                return ME;
              });
            });
          },
          signOut: function () {
            return this.auth.signOut();
          },
          setOnline: function (v) {
            ME.online = v;
            return this.db.doc("riders/" + ME.uid).update({ online: v });
          },
          riders: function () {
            /* v68: a rider no longer has to flip an online switch; every approved rider is a candidate. */
            return this.db
              .collection("riders")
              .get()
              .then(function (s) {
                return s.docs.map(function (d) {
                  var x = d.data();
                  return {
                    uid: d.id,
                    online: x.online === true,
                    name: x.name,
                    approved: x.approved === true,
                    lat: x.lat,
                    lng: x.lng,
                    locAt: x.locAt,
                  };
                });
              });
          },
          createOrder: function (o) {
            var db = this.db;
            if (o.payMethod === "vcash") {
              var vref = db.collection("orders").doc();
              return vref
                .set(
                  Object.assign({}, o, {
                    customerId: ME.uid,
                    customerName: ME.name,
                    offeredTo: [],
                    paymentStatus: "pending",
                    status: "pending_payment",
                    declined: [],
                    createdAt: firebase.firestore.FieldValue.serverTimestamp(),
                    offeredAt: 0,
                  }),
                )
                .then(function () {
                  return vref.id;
                });
            }
            return this.riders().then(function (rs) {
              var p = pickTop(rs, orderPt(o), [], 3),
                oref = db.collection("orders").doc();
              var full = Object.assign({}, o, {
                customerId: ME.uid,
                customerName: ME.name,
                offeredTo: p,
                status: p.length ? "offered" : "waiting",
                declined: [],
                createdAt: firebase.firestore.FieldValue.serverTimestamp(),
                offeredAt: Date.now(),
              });
              var bt = db.batch();
              bt.set(oref, full);
              if (!p.length)
                bt.set(db.doc("dispatch/" + oref.id), {
                  customerId: ME.uid,
                  shopLat: full.shopLat,
                  shopLng: full.shopLng,
                  declined: [],
                  status: "waiting",
                  createdAt: Date.now(),
                });
              return bt.commit().then(function () {
                if (p.length)
                  window.__mwNotify.riders(p, { kind: "riderorder", orderId: oref.id, amount: full.total != null ? full.total : 0, shop: full.shopName || "", district: full.district || "", at: Date.now() });
                return oref.id;
              });
            });
          },
          cancelOrder: function (id, by) {
            var db = this.db;
            /* Cancel the order on its own first: the rules allow that status change.
               The dispatch doc is cleaned up separately so a refused delete can never
               make the whole cancel fail. */
            return db
              .doc("orders/" + id)
              .update({
                status: "canceled",
                canceledAt: Date.now(),
                canceledBy: by || "customer",
              })
              .then(function () {
                return db
                  .doc("dispatch/" + id)
                  .delete()
                  .catch(function () {
                    return null;
                  });
              });
          },
          _o: function (d) {
            var o = Object.assign({ id: d.id }, d.data());
            if (o.createdAt && o.createdAt.toMillis) o.createdAt = o.createdAt.toMillis();
            else if (!o.createdAt) o.createdAt = Date.now();
            return o;
          },
          watchMy: function (cb) {
            var self = this,
              byUid = [],
              byPhone = [],
              unPhone = null;
            function emit() {
              var seen = {},
                all = [];
              byUid.concat(byPhone).forEach(function (o) {
                if (o && o.id && !seen[o.id]) {
                  seen[o.id] = 1;
                  all.push(o);
                }
              });
              cb(all);
            }
            /* v75: also match the phone saved on the order, so an order is not lost
               when the account changed. A refusal here is ignored silently. */
            try {
              if (ME && ME.phone)
                unPhone = this.db
                  .collection("orders")
                  .where("phone", "==", ME.phone)
                  .onSnapshot(
                    function (s) {
                      byPhone = s.docs.map(self._o);
                      emit();
                    },
                    function () {},
                  );
            } catch (e) {}
            var unUid = this.db
              .collection("orders")
              .where("customerId", "==", ME.uid)
              .onSnapshot(
                function (s) {
                  byUid = s.docs.map(self._o).sort(function (a, b) {
                    return b.createdAt - a.createdAt;
                  });
                  emit();
                },
                function () {
                  var box = document.getElementById("ordList");
                  if (box)
                    box.innerHTML =
                      '<div class="none" style="margin:40px 0">Could not load orders. Check your connection and try Track Order again.</div>';
                },
              );
            return function () {
              try {
                unUid();
              } catch (e) {}
              try {
                if (unPhone) unPhone();
              } catch (e) {}
            };
          },
          watchRider: function (cb) {
            var self = this,
              st = { offers: [], active: [], open: [], done: 0, all: [] },
              c = this.db.collection("orders");
            function push() {
              cb(st);
            }
            var u1 = c.where("offeredTo", "array-contains", ME.uid).onSnapshot(function (s) {
              st.offers = s.docs
                .map(self._o)
                .filter(function (o) {
                  return o.status === "offered";
                })
                .sort(newestFirst);
              push();
            });
            var u2 = c.where("riderId", "==", ME.uid).onSnapshot(function (s) {
              var a = s.docs.map(self._o);
              st.active = a.filter(function (o) {
                return o.status !== "delivered" && o.status !== "canceled";
              });
              st.done = a.filter(function (o) { return o.status === "delivered"; }).length;
              st.all = a;
              push();
            });
            var u3 = c.where("status", "==", "unassigned").onSnapshot(function (s) {
              st.open = s.docs.map(self._o).sort(newestFirst);
              push();
            });
            return function () {
              u1();
              u2();
              u3();
            };
          },
          accept: function (id, fee) {
            var db = this.db,
              ref = db.doc("orders/" + id);
            var num = fee == null || fee === "" ? null : Number(fee);
            var hasFee = num != null && isFinite(num) && num >= 0;
            return db.runTransaction(function (t) {
              return t.get(ref).then(function (d) {
                if (!d.exists) throw new Error("Gone");
                var o = d.data() || {};
                if (o.riderId && o.riderId !== ME.uid) throw new Error("Taken");
                /* v81: decide from the order itself, not from what the card looked like.
                   The rules only allow the accept while the order is still offered to us
                   (or open/unassigned) with no rider on it, and a quote order only counts
                   once the rider's price is saved in the same write. */
                var isQuote = o.pricingMode === "quote";
                var ours =
                  o.status === "offered"
                    ? (o.offeredTo || []).indexOf(ME.uid) >= 0
                    : o.status === "unassigned";
                if (!ours) throw new Error("Expired");
                if (isQuote && !hasFee) throw new Error("NeedsFee");
                var patch = {
                  status: "accepted",
                  riderId: ME.uid,
                  riderName: ME.name,
                  riderPhone: ME.phone || "",
                  acceptedAt: Date.now(),
                  offeredTo: [],
                };
                if (isQuote) {
                  patch.deliveryFee = num;
                  patch.quotedAt = Date.now();
                }
                t.update(ref, patch);
              });
            });
          },
          riderDispatch: function () {
            var db = this.db;
            return Promise.all([
              db.collection("dispatch").where("status", "==", "waiting").limit(20).get(),
              this.riders(),
            ])
              .then(function (x) {
                var jobs = [];
                x[0].docs.forEach(function (d) {
                  var o = d.data();
                  var offd = o.offered || [];
                  if (offd.indexOf(ME.uid) >= 0 || offd.length >= 3) return;
                  if (pickTop(x[1], orderPt(o), o.declined || [], 3).indexOf(ME.uid) < 0) return;
                  var bt = db.batch();
                  bt.update(db.doc("orders/" + d.id), {
                    status: "offered",
                    offeredTo: firebase.firestore.FieldValue.arrayUnion(ME.uid),
                    offeredAt: Date.now(),
                  });
                  if (offd.length + 1 >= 3) bt.delete(d.ref);
                  else
                    bt.update(d.ref, { offered: firebase.firestore.FieldValue.arrayUnion(ME.uid) });
                  jobs.push(bt.commit().catch(function () {}));
                });
                return Promise.all(jobs);
              })
              .catch(function () {});
          },
          redispatch: function (o) {
            var db = this.db;
            return this.riders()
              .then(function (rs) {
                var n = pickTop(rs, orderPt(o), o.declined || [], 3);
                if (!n.length) return;
                var bt = db.batch();
                bt.update(db.doc("orders/" + o.id), {
                  status: "offered",
                  offeredTo: n,
                  offeredAt: Date.now(),
                });
                bt.delete(db.doc("dispatch/" + o.id));
                return bt.commit().then(function () {
                  window.__mwNotify.riders(n, { kind: "riderorder", orderId: o.id, amount: o.payMethod === "cod" ? (o.total != null ? o.total : gt(o)) : 0, shop: o.shopName || "", district: o.district || "", at: Date.now() });
                });
              })
              .catch(function () {});
          },
          decline: function (id) {
            var db = this.db,
              ref = db.doc("orders/" + id);
            return this.riders().then(function (rs) {
              return ref.get().then(function (d) {
                var o = d.data();
                var ex = (o.declined || []).concat([ME.uid]);
                var rem = (o.offeredTo || []).filter(function (u) {
                  return u !== ME.uid && ex.indexOf(u) < 0;
                });
                var n = rem.length ? rem : pickTop(rs, orderPt(o), ex, 3);
                var bt = db.batch();
                bt.update(ref, {
                  offeredTo: n,
                  status: n.length ? "offered" : "waiting",
                  declined: ex,
                  offeredAt: Date.now(),
                });
                if (!n.length)
                  bt.set(db.doc("dispatch/" + id), {
                    customerId: o.customerId,
                    shopLat: o.shopLat,
                    shopLng: o.shopLng,
                    declined: ex,
                    status: "waiting",
                    createdAt: Date.now(),
                  });
                return bt.commit().then(function () {
                  if (n.length)
                    window.__mwNotify.riders(n, { kind: "riderorder", orderId: id, amount: o.payMethod === "cod" ? (o.total != null ? o.total : gt(o)) : 0, shop: o.shopName || "", district: o.district || "", at: Date.now() });
                });
              });
            });
          },
          setStatus: function (id, s, x) {
            return this.db.doc("orders/" + id).update(Object.assign({ status: s }, x || {}));
          },
          setLoc: function (a, b) {
            return this.db.doc("riders/" + ME.uid).update({ lat: a, lng: b, locAt: Date.now() });
          },
          setOrderLoc: function (id, a, b) {
            return this.db
              .doc("orders/" + id)
              .update({ riderLat: a, riderLng: b, riderLocAt: Date.now() });
          },
          refreshMe: function () {
            return this.loadUser(ME.uid);
          },
          saveRiderDocs: function (nid, selfie, idp) {
            return this.db
              .doc("riders_private/" + ME.uid)
              .set(
                { idNumber: nid, selfie: selfie, idPhoto: idp, createdAt: Date.now() },
                { merge: true },
              )
              .then(function () {
                ME.hasId = true;
              });
          },
          /* Wallet balance (demo money) lives in Firestore: wallets/{uid} = {balance}. */
          walletGet: function () {
            return this.db
              .doc("wallets/" + ME.uid)
              .get()
              .then(function (d) {
                return 0; /* wallet removed */
              });
          },
          walletAdd: function (n) {
            /* wallet removed */
            return Promise.reject(new Error("Wallet is not available"));
            var db = this.db,
              ref = db.doc("wallets/" + ME.uid);
            return db.runTransaction(function (t) {
              return t.get(ref).then(function (d) {
                var b = (d.exists ? d.data().balance || 0 : 0) + n;
                if (b < 0) throw new Error("Not enough wallet balance.");
                t.set(ref, { balance: b });
                return b;
              });
            });
          },
        };
        function fire() {
          onAuthCbs.forEach(function (f) {
            f();
          });
        }
        /* ---------- UI helpers ---------- */
        function toast2(m) {
          if (typeof toast === "function") toast(m);
        }
        function openM(id, o) {
          $(id).classList.toggle("open", o);
        }
        var mode = "in",
          role = "customer";

        /* ---------------------------------------------------------------------
   [25] تسجيل الدخول
   نافذة الدخول وإنشاء الحساب (عميل أو مندوب).
   --------------------------------------------------------------------- */

        function setMode(m) {
          mode = m;
          $("aIn").className = m === "in" ? "on" : "";
          $("aUp").className = m === "up" ? "on" : "";
          $("upF").style.display = m === "up" ? "block" : "none";
          $("roleSeg").style.display = m === "up" ? "flex" : "none";
          $("authT").textContent = m === "in" ? "Sign in" : "Create your account";
          $("aGo").textContent = m === "in" ? "Sign in" : "Sign up";
          $("aForgot").style.display = m === "in" ? "inline-block" : "none";
          $("aErr").textContent = "";
        }
        function forgotPass() {
          var em = ($("aMail").value || "").trim(),
            err = $("aErr"),
            ar = (function () {
              try {
                return localStorage.getItem("mw_lang") === "ar";
              } catch (e) {
                return false;
              }
            })();
          if (!em) {
            err.textContent = ar ? "اكتب إيميلك الأول." : "Type your email first.";
            return;
          }
          var go = $("aGo");
          go.disabled = true;
          firebase
            .auth()
            .sendPasswordResetEmail(em)
            .then(function () {
              err.textContent = ar
                ? "بعتنا لينك تعيين كلمة مرور جديدة على " + em + ". بص في الإيميل والسبام."
                : "Reset link sent to " + em + ". Check your inbox and spam.";
            })
            .catch(function (x) {
              var m = (x && x.message) || "";
              m = m.replace("Firebase: ", "").replace(/\(auth\/[^)]*\)\.?/, "").trim();
              err.textContent = m || (ar ? "معرفناش نبعت اللينك. جرب تاني." : "Could not send the reset link.");
            })
            .then(function () {
              go.disabled = false;
            });
        }
        function setRole(r) {
          role = r;
          $("rCus").className = r === "customer" ? "on" : "";
          $("rRid").className = r === "rider" ? "on" : "";
          $("aVeh").style.display = r === "rider" ? "block" : "none";
          $("aRidF").style.display = r === "rider" ? "block" : "none";
        }
        function openAuth(m, r) {
          setMode(m || "in");
          setRole(r || "customer");
          openM("authm", true);
        }
        function submitAuth() {
          var e = $("aMail").value.trim(),
            p = $("aPass").value,
            err = $("aErr");
          err.textContent = "";
          if (!/^\S+@\S+\.\S+$/.test(e)) {
            err.textContent = "Enter a valid email.";
            return;
          }
          if (p.length < 6) {
            err.textContent = "Password must be 6+ characters.";
            return;
          }
          var pr;
          if (mode === "in") pr = B.signIn(e, p);
          else {
            var n = $("aName").value.trim(),
              ph = $("aPhone").value.trim();
            if (n.length < 2 || ph.length < 7) {
              err.textContent = "Enter your name and phone number.";
              return;
            }
            if (role === "rider") {
              var nid = $("aNid").value.replace(/\s/g, ""),
                f1 = $("aSelf").files[0],
                f2 = $("aIdp").files[0];
              if (!/^\d{14}$/.test(nid)) {
                err.textContent = "Enter your 14-digit national ID number.";
                return;
              }
              if (!f1 || !f2) {
                err.textContent = "Add your photo and a photo of your ID card.";
                return;
              }
              pr = Promise.all([pic(f1, 900), pic(f2, 1100)]).then(function (x) {
                return B.signUp({
                  email: e,
                  pass: p,
                  name: n,
                  phone: ph,
                  role: role,
                  vehicle: $("aVeh").value.trim(),
                  district: MWD.cur().id,
                  nid: nid,
                  selfie: x[0],
                  idp: x[1],
                });
              });
            } else
              pr = B.signUp({
                email: e,
                pass: p,
                name: n,
                phone: ph,
                role: role,
                vehicle: $("aVeh").value.trim(),
                district: MWD.cur().id,
              });
          }
          $("aGo").disabled = true;
          pr.then(function () {
            openM("authm", false);
            $("aPass").value = "";
            fire();
            toast2("Welcome " + ((ME && ME.name) || "") + "!");
            if (ME && ME.role === "rider") go("#/rider");
          })
            .catch(function (x) {
              var m = (x && x.message) || "Error";
              err.textContent =
                m
                  .replace("Firebase: ", "")
                  .replace(/\(auth\/[^)]*\)\.?/, "")
                  .trim() || "Error";
            })
            .then(function () {
              $("aGo").disabled = false;
            });
        }
        function sbtn() {
          var e = document.getElementById("signbtn");
          if (e) return e;
          var l = document.querySelectorAll(".header-link button");
          for (var i = 0; i < l.length; i++) {
            if (/sign (in|out)/i.test(l[i].textContent)) {
              l[i].id = "signbtn";
              return l[i];
            }
          }
          return null;
        }
        function trackLink() {
          var el = document.getElementById("tracklink");
          if (el) {
            el.href = "#/orders";
            el.onclick = function (e) {
              e.preventDefault();
              go("#/orders");
            };
          }
        }
        /* v77: only treat the visitor as signed in when Firebase really has a user,
           so a stale in-memory profile can never paint a name over a dead session. */
        function authLive() {
          try {
            if (!FB_ON) return true;
            return !!(window.firebase && firebase.auth && firebase.auth().currentUser);
          } catch (e) {
            return false;
          }
        }
        function signedIn() {
          return !!ME && authLive();
        }
        function renderHeader() {
          trackLink();
          var b = sbtn();
          if (!b) return;
          b.onclick = function (e) {
            e.preventDefault();
            if (signedIn()) {
              B.signOut().then(function () {
                ME = null;
                fire();
                toast2("Signed out");
                go("#");
              });
            } else openAuth("in");
          };
          var chip = $("userchip");
          if (!chip) {
            chip = document.createElement("span");
            chip.id = "userchip";
            chip.className = "userchip";
            b.parentNode.insertBefore(chip, b.nextSibling);
          }
          if (signedIn()) {
            b.textContent = "SIGN OUT";
            var nm = " · " + ME.name.split(" ")[0];
            chip.innerHTML =
              ME.role === "rider"
                ? '<a class="ridchip" href="#/rider">Rider Panel' +
                  (badgeN ? '<span class="ridbadge" id="ridbadge">' + badgeN + "</span>" : "") +
                  nm +
                  "</a>" +
                  (isAdmin() ? '<a href="#/admin"> · Admin</a>' : "")
                : isAdmin()
                ? '<a href="#/admin">Admin</a>' + nm
                : '<a href="#/orders">My Orders</a>' + nm;
            /* v103: admin session shows admin entries only - no customer orders, cart or tracking. */
            var admn = isAdmin();
            var _tl = $("tracklink");
            if (_tl) _tl.style.display = admn ? "none" : "";
            var _cl = $("cartlink");
            if (_cl) _cl.style.display = admn ? "none" : "";
            var _cc = $("cartcard");
            if (_cc) _cc.style.display = admn ? "none" : "";
            if (admn) {
              CART = [];
              try { localStorage.removeItem("mw_cart"); } catch (e) {}
              var _cb = $("cbadge");
              if (_cb) { _cb.textContent = "0"; _cb.style.display = "none"; }
            }
          } else {
            b.textContent = "SIGN IN";
            chip.innerHTML = '<a href="#" id="ridlink">Rider? Join</a>';
            var rl = $("ridlink");
            if (rl)
              rl.onclick = function (ev) {
                ev.preventDefault();
                openAuth("up", "rider");
              };
          }
        }

        /* ---------------------------------------------------------------------
   [26] الطلبات والتتبع
   حالة الطلب خطوة بخطوة وكارت الطلب.
   --------------------------------------------------------------------- */

        var STEPS = ["offered", "accepted", "picked", "ontheway", "delivered"];
        var LBL = {
          quoted: "Confirm the delivery price",
          offered: "Finding a rider...",
          unassigned: "Waiting for a rider...",
          waiting:
            "Waiting for the nearest online rider (location updated in the last 10 minutes). Keep the app open.",
          accepted: "Rider accepted",
          picked: "Left the shop",
          ontheway: "On the way to you",
          delivered: "Arrived. Enjoy!",
          pending_payment: "Payment under review",
          canceled: "Order canceled",
          payment_failed: "Payment not confirmed",
        };
        /* v25: سطر الأصناف بلوك RTL، كل صنف معزول، عشان الكمية والاسم يقرأوا صح من اليمين. */
        function itemsTxt(o) {
          return (
            '<span dir="rtl" style="display:block;text-align:right">' +
            (o.items || [])
              .map(function (i) {
                return '<bdi dir="rtl">' + i.qty + " × " + esc(i.name) + "</bdi>";
              })
              .join(" · ") +
            "</span>"
          );
        }
        var lastMy = [];

        /* ---------------------------------------------------------------------
   [27] الإدارة
   صفحة صاحب التطبيق: المندوبين والموافقة عليهم.
   --------------------------------------------------------------------- */

        var ADMIN_EMAIL = "ahmedelsherif0635@gmail.com";
        /* v4: بيانات المحلات كلها بقت في shops-data.js (سجل لكل محل)، مش هنا. */
        var feeDraft = {},
          statMonth = "";
        var VC_DRAFT_KEY = "mw_vc_draft";
        function vcDraftGet() {
          try {
            var s = localStorage.getItem(VC_DRAFT_KEY);
            if (!s) return null;
            var d = JSON.parse(s);
            return d && d.txn ? d : null;
          } catch (e) {
            return null;
          }
        }
        function vcDraftSave(txn, from, amount) {
          try {
            txn = String(txn || "").trim();
            from = String(from || "").trim();
            if (!txn && !from) localStorage.removeItem(VC_DRAFT_KEY);
            else
              localStorage.setItem(
                VC_DRAFT_KEY,
                JSON.stringify({ txn: txn, from: from, amount: FM(amount), at: Date.now() }),
              );
          } catch (e) {}
        }
        function vcDraftClear() {
          try {
            localStorage.removeItem(VC_DRAFT_KEY);
          } catch (e) {}
        }
        function vcDraftHtml() {
          var d = vcDraftGet();
          if (!d) return "";
          var ar = isAr(),
            sup = SUPPORT_PHONE
              ? tel(SUPPORT_PHONE)
              : ar
                ? "«كلّم صاحب التطبيق»"
                : "the app owner";
          return (
            '<div class="ordcard" style="border-right:4px solid #b45f06"><h4>' +
            (ar ? "عندك تحويل مسجل لسه مكمّلش" : "You have a transfer that was not completed") +
            "</h4><div>" +
            (ar ? "المبلغ: " : "Amount: ") +
            "<b>" +
            FM(d.amount) +
            " EGP</b>" +
            (d.txn ? " · " + (ar ? "رقم العملية: " : "Transfer no.: ") + "<b>" + esc(d.txn) + "</b>" : "") +
            "</div><div style=\"font-size:13px;color:#666\">" +
            (ar
              ? "لو إنت حوّلت فعلًا ومكملتش الأوردر، اكتب نفس رقم العملية في الشيك أوت عشان الأوردر يتم."
              : "If you already transferred and did not finish the order, enter the same transfer number at checkout so the order goes through.") +
            "</div><div style=\"font-size:13px\">" +
            (ar
              ? "ولو الأوردر ضاع خالص، ابعت رقم العملية والمبلغ لـ "
              : "If the order is lost, send the transfer number and amount to ") +
            sup +
            "</div></div>"
          );
        }
        function fmtWhen(ms) {
          try {
            var d = new Date(ms || 0);
            if (!ms) return "";
            return d.toLocaleString(isAr() ? "ar-EG" : "en-GB", {
              day: "2-digit",
              month: "2-digit",
              hour: "2-digit",
              minute: "2-digit",
            });
          } catch (e) {
            return "";
          }
        }
        function gt(o) {
          return FM(FM(o.total) + FM(o.deliveryFee) + FM(o.appFee));
        }
        /* v85: newest order first on the rider screen. */
        function newestFirst(a, b) {
          return (Number(b && b.createdAt) || 0) - (Number(a && a.createdAt) || 0);
        }
        function isAdmin() {
          return !!(ME && ME.email && ME.email.toLowerCase() === ADMIN_EMAIL);
        }
        /* v65: never let a stalled write leave the order button disabled forever. */
        function withTimeout(p, ms, code) {
          return new Promise(function (resolve, reject) {
            var done = false;
            var t = setTimeout(function () {
              if (done) return;
              done = true;
              var e = new Error(code || "timeout");
              e.code = code || "timeout";
              reject(e);
            }, ms);
            Promise.resolve(p).then(
              function (v) { if (!done) { done = true; clearTimeout(t); resolve(v); } },
              function (e) { if (!done) { done = true; clearTimeout(t); reject(e); } }
            );
          });
        }
        /* v65: a canceled / delivered / failed order never shows in any panel list. */
        function liveOrd(o) {
          return !!o && o.status !== "canceled" && o.status !== "delivered" && o.status !== "payment_failed";
        }
        /* v65: one clear step for a blocked or in-app browser, with a copy-link button. */
        function pushHint(kind) {
          var msg =
            kind === "webview"
              ? (isAr()
                  ? "اللينك ده مفتوح جوه تطبيق. افتحه في كروم عشان تقدر تفعّل الإشعارات."
                  : "This link is open inside an app. Open it in Chrome to enable notifications.")
              : (isAr()
                  ? "الإشعارات متقفلة للموقع ده في المتصفح. افتحها مرة واحدة من إعدادات الموقع ← الإشعارات ← السماح"
                  : "Notifications are blocked for this site in the browser. Allow them once from the site settings.");
          return (
            '<span style="font-size:13px;color:#b45f06;line-height:1.7">' +
            msg +
            '</span><button type="button" data-mwcopy="1" style="background:#b45f06;color:#fff;border:0;border-radius:8px;padding:6px 12px;font-size:12px;font-family:Arial,sans-serif;cursor:pointer;white-space:nowrap">' +
            (isAr() ? "نسخ اللينك" : "Copy link") +
            "</button>"
          );
        }
        function copyPageLink() {
          var url = location.origin + location.pathname;
          var done = function (ok) {
            toast2(ok ? (isAr() ? "اللينك اتنسخ" : "Link copied") : url);
          };
          try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(url).then(function () { done(true); }, function () { done(false); });
              return;
            }
          } catch (e) {}
          var t = document.createElement("textarea");
          t.value = url;
          t.setAttribute("readonly", "");
          t.style.position = "fixed";
          t.style.top = "-1000px";
          document.body.appendChild(t);
          t.select();
          var ok = false;
          try { ok = document.execCommand("copy"); } catch (e) {}
          document.body.removeChild(t);
          done(ok);
        }
        document.addEventListener("click", function (e) {
          var t = e.target;
          while (t && t !== document) {
            if (t.getAttribute && t.getAttribute("data-mwcopy")) {
              e.preventDefault();
              copyPageLink();
              return;
            }
            t = t.parentNode;
          }
        });
        function pendingQuoteText(f) {
          return localStorage.getItem("mw_lang") === "ar"
            ? "سعر التوصيل لسه متحددش · رسوم التطبيق: " + f + " جنيه. المندوب بيحدد سعر التوصيل."
            : "Delivery price pending · App fee: " +
                f +
                " EGP. The rider sets the delivery price.";
        }
        function supNote() {
          return localStorage.getItem("mw_lang") === "ar"
            ? "لو حسّيت إن سعر التوصيل مش عادل، كلّم الدعم وهنحلّها معاك."
            : "If the delivery price feels unfair, contact support and we will sort it out.";
        }
        function feeBlock(o) {
          if (o.pricingMode === "quote" && o.deliveryFee == null)
            return '<div class="feeline">' + pendingQuoteText(o.appFee) + "</div>";
          if (o.pricingMode === "quote" && o.deliveryFee != null) {
            return (
              '<div class="feebox"><div>Delivery price from ' +
              esc(o.riderName || "your rider") +
              ": <strong>" +
              FM(o.deliveryFee) +
              ' EGP</strong></div><div style="margin-top:4px;font-size:13px">Items ' +
              FM(o.total) +
              " EGP + delivery " +
              FM(o.deliveryFee) +
              " EGP + app fee " +
              FM(o.appFee) +
              " EGP = <b>" +
              gt(o) +
              ' EGP</b> <span>The price will not change at delivery.</span></div>' +
              '<div class="feeline" style="font-size:13px;opacity:.85">' +
              supNote() +
              "</div></div>"
            );
          }
          if (o.deliveryFee != null && o.appFee != null)
            return (
              '<div class="feeline">Delivery: ' +
              FM(o.deliveryFee) +
              " EGP · App fee: " +
              FM(o.appFee) +
              " EGP · Total: " +
              gt(o) +
              " EGP</div>" +
              '<div class="feeline" style="font-size:13px;opacity:.85">' +
              supNote() +
              "</div>"
            );
          if (
            o.deliveryFee != null &&
            o.status !== "offered" &&
            o.status !== "unassigned" &&
            o.status !== "waiting"
          )
            return (
              '<div class="feeline">Delivery: ' +
              o.deliveryFee +
              " EGP · Total: " +
              gt(o) +
              " EGP</div>" +
              '<div class="feeline" style="font-size:13px;opacity:.85">' +
              supNote() +
              "</div>"
            );
          return "";
        }
        function monthKey(ms) {
          var d = new Date(ms);
          return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2);
        }
        function monthLabel(k) {
          var p = k.split("-");
          return new Date(+p[0], +p[1] - 1, 1).toLocaleString("en", {
            month: "long",
            year: "numeric",
          });
        }
        function monthOptions(sel) {
          var h = "",
            d = new Date();
          d.setDate(1);
          for (var i = 0; i < 12; i++) {
            var k = d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2);
            h +=
              '<option value="' +
              k +
              '"' +
              (k === sel ? " selected" : "") +
              ">" +
              monthLabel(k) +
              "</option>";
            d.setMonth(d.getMonth() - 1);
          }
          return h;
        }
        function delivered(list, key) {
          return list.filter(function (o) {
            return o.status === "delivered" && monthKey(o.deliveredAt || o.createdAt) === key;
          });
        }
        function sums(list) {
          var v = 0,
            f = 0,
            c = 0;
          list.forEach(function (o) {
            v += FM(o.total);
            f += FM(o.deliveryFee);
            if (o.payMethod === "cod") c += gt(o);
          });
          return { n: list.length, value: v, fees: f, cash: c };
        }
        function ordRows(list, withRider) {
          var l = list.slice().sort(function (a, b) {
            return (b.deliveredAt || b.createdAt || 0) - (a.deliveredAt || a.createdAt || 0);
          });
          return l
            .map(function (o) {
              var t = new Date(o.deliveredAt || o.createdAt || Date.now());
              return (
                "<tr><td>" +
                t.getDate() +
                "/" +
                (t.getMonth() + 1) +
                "</td>" +
                (withRider ? "<td>" + esc(o.riderName || "Rider") + "</td>" : "") +
                "<td>" +
                esc(shopsOf(o).join(", ") || "-") +
                "</td><td>" +
                (+o.total || 0) +
                " EGP</td><td>" +
                (+o.deliveryFee || 0) +
                " EGP</td><td><b>" +
                gt(o) +
                " EGP</b></td></tr>"
              );
            })
            .join("");
        }
        function ordTable(list, withRider) {
          var n = withRider ? 6 : 5;
          return (
            '<div class="admwrap" style="margin-top:14px"><table class="admtbl"><tr><th>Date</th>' +
            (withRider ? "<th>Rider</th>" : "") +
            "<th>Shop</th><th>Order</th><th>Delivery</th><th>Total</th></tr>" +
            (ordRows(list, withRider) ||
              '<tr><td colspan="' + n + '">No delivered orders this month.</td></tr>') +
            "</table></div>"
          );
        }
        function statsHTML(all) {
          if (!statMonth) statMonth = monthKey(Date.now());
          var dl = delivered(all || [], statMonth),
            s = sums(dl);
          return (
            '<div class="statmon"><span>Month:</span><select id="statSel">' +
            monthOptions(statMonth) +
            "</select></div>" +
            '<div class="statcards"><div><b>' +
            s.n +
            "</b><small>Orders delivered</small></div><div><b>" +
            s.value +
            " EGP</b><small>Orders value</small></div><div><b>" +
            s.fees +
            " EGP</b><small>Delivery fees</small></div></div>" +
            '<div class="statcards" style="grid-template-columns:1fr"><div><b>' +
            s.cash +
            " EGP</b><small>Cash collected from customers (orders + delivery)</small></div></div>" +
            ordTable(dl, false)
          );
        }
        /* v25: رسالة المحل — اسم المحل، كود الأوردر، والأصناف بس. */
        function waLabel(o, sn) {
          var nm = (shopRec(sn) || {}).nameAr || sn;
          return shopsOf(o).length > 1
            ? "ابعت رسالة لـ " + nm + " على واتساب"
            : "ابعت رسالة للمطعم على واتساب";
        }
        /* كود قصير للأوردر، نفس الكود عند المندوب وفي رسالة المحل */
        function waOrderCode(o) {
          var id = String((o && o.id) || "").replace(/[^0-9A-Za-z]/g, "");
          if (id.length >= 4) return id.slice(-4).toUpperCase();
          var seed = ((o && o.createdAt) || 0) + ((o && o.total) || 0);
          return String(1000 + (seed % 9000));
        }
        function waShopNames(o) {
          return shopsOf(o)
            .map(function (sn) {
              return (shopRec(sn) || {}).nameAr || sn;
            })
            .join(" + ");
        }
        function waMoney(n) {
          return Math.floor(Number(n) || 0);
        }
        function waLink(o, shop) {
          var rec = shopRec(shop) || {},
            /* رسالة المحل: اسم المحل والأصناف بس. مفيش إجمالي ولا وقت ولا عنوان
               ولا تليفون — دي حاجات المندوب مش المحل. */
            lines = [
              "\u200Fطلب جديد من " +
                (rec.nameAr || shop) +
                " — أوردر " +
                "\u2066#" + waOrderCode(o) + "\u2069",
              "",
            ];
          (o.items || []).forEach(function (i) {
            if (i.shop !== shop) return;
            var lt = waMoney(i.qty * i.price);
            /* RLM في أول السطر عشان الكمية تفضل في الأول على اليمين في واتساب */
            lines.push(
              "\u200F" + i.qty + " × " + i.name + " — " + lt + " جنيه",
            );
          });
          return (
            "https://wa.me/" +
            (((rec.phone) || "").replace(/\D/g, "")) +
            "?text=" +
            encodeURIComponent(lines.join("\n"))
          );
        }
        function shopsOf(o) {
          var seen = [];
          (o.items || []).forEach(function (i) {
            if (i.shop && seen.indexOf(i.shop) < 0) seen.push(i.shop);
          });
          return seen;
        }
        function notDeclined(o) {
          return (o.declined || []).indexOf(ME.uid) < 0;
        }
        /* rider badge: number of new orders waiting */
        var unBadge = null,
          badgeN = 0,
          badgeSeen = {};
        function paintBadge() {
          renderHeader();
          try {
            if (navigator.setAppBadge) {
              if (badgeN) navigator.setAppBadge(badgeN);
              else navigator.clearAppBadge();
            }
          } catch (e) {}
          var t = document.title.replace(/^\(\d+\)\s*/, "");
          document.title = badgeN ? "(" + badgeN + ") " + t : t;
        }
        function watchBadge() {
          if (unBadge) {
            unBadge();
            unBadge = null;
          }
          badgeN = 0;
          if (ME && ME.role === "rider" && ME.approved) {
            unBadge = B.watchRider(function (st) {
              ridSt = st;
              var list = st.offers.concat(st.open.filter(notDeclined)),
                n = list.length,
                fresh = false;
              list.forEach(function (o) {
                if (!badgeSeen[o.id]) {
                  badgeSeen[o.id] = 1;
                  fresh = true;
                }
              });
              if (fresh && location.hash !== "#/rider" && badgeN < n) beep();
              if (n !== badgeN) {
                badgeN = n;
                paintBadge();
              }
            });
          }
          paintBadge();
        }
        /* admin page */
        var admOrders = null,
          admMonth = "";
        var unAdm = null,
          admSeen = {},
          admFirst = true;
        function admBeep() {
          try {
            var C = window.AudioContext || window.webkitAudioContext;
            if (!C) return;
            var c = new C(),
              o = c.createOscillator(),
              g = c.createGain();
            o.type = "sine";
            o.frequency.value = 880;
            g.gain.value = 0.07;
            o.connect(g);
            g.connect(c.destination);
            o.start();
            setTimeout(function () {
              try {
                o.stop();
                c.close();
              } catch (e) {}
            }, 200);
          } catch (e) {}
        }
        /* Global Vodafone Cash banner: shows on any page for the admin while an order waits for payment confirmation. */
        var vcBanUn = null,
          vcBanSeen = {},
          vcBanFirst = true;
        function vcBannerShow(n, o) {
          var b = document.getElementById("vcBan");
          if (!b) {
            b = document.createElement("div");
            b.id = "vcBan";
            b.setAttribute(
              "style",
              "position:fixed;bottom:16px;right:14px;left:auto;top:auto;z-index:9999;display:none;align-items:center;gap:8px;max-width:calc(100% - 28px);background:#b45f06;color:#fff;padding:7px 13px 7px 8px;border-radius:999px;font-family:Arial,sans-serif;font-size:13px;line-height:1;box-shadow:0 4px 14px rgba(0,0,0,.18);cursor:pointer;white-space:nowrap",
            );
            b.innerHTML =
              '<span id="vcBanN" style="display:inline-flex;align-items:center;justify-content:center;min-width:20px;height:20px;padding:0 6px;border-radius:999px;background:#fff;color:#b45f06;font-weight:bold;font-size:12px;box-sizing:border-box"></span><span id="vcBanTxt"></span>';
            document.body.appendChild(b);
            b.onclick = function () {
              location.hash = "#/admin";
              setTimeout(function () {
                var t = document.getElementById("admVC");
                if (t && t.scrollIntoView) t.scrollIntoView({ behavior: "smooth", block: "center" });
              }, 1400);
            };
          }
          b.style.display = "inline-flex";
          var num = document.getElementById("vcBanN");
          if (num) num.textContent = String(n);
          var txt = document.getElementById("vcBanTxt");
          if (txt) txt.textContent = isAr() ? "راجع الدفع" : "Review payment";
          b.title =
            (isAr()
              ? "أوردر فودافون كاش مستني تأكيد الدفع (" + n + ")"
              : "Vodafone Cash order waiting for payment confirmation (" + n + ")") +
            (o && o.payAmount != null ? " · " + FM(o.payAmount) + (isAr() ? " جنيه" : " EGP") : "");
        }
        function vcBannerHide() {
          var b = document.getElementById("vcBan");
          if (b) b.style.display = "none";
        }
        function stopVCBanner() {
          if (vcBanUn) {
            try {
              vcBanUn();
            } catch (e) {}
            vcBanUn = null;
          }
          vcBanSeen = {};
          vcBanFirst = true;
          vcBannerHide();
        }
        function startVCBanner() {
          if (vcBanUn || !FB_ON || !isAdmin()) return;
          try {
            vcBanUn = Fire.db
              .collection("orders")
              .where("paymentStatus", "==", "pending")
              .onSnapshot(function (s) {
                var docs = s.docs.map(Fire._o).filter(liveOrd),
                  ids = {};
                docs.forEach(function (o) {
                  ids[o.id] = 1;
                });
                var fresh = Object.keys(ids).filter(function (id) {
                  return !vcBanSeen[id];
                });
                vcBanSeen = ids;
                if (!docs.length) {
                  vcBannerHide();
                  return;
                }
                vcBannerShow(docs.length, docs[0]);
                if (fresh.length && !vcBanFirst) admBeep();
                vcBanFirst = false;
              }, function () {});
          } catch (e) {
            vcBanUn = null;
          }
        }
        function vcAlert() {
          var now = {};
          (admOrders || []).forEach(function (o) {
            if (o.payMethod === "vcash" && o.paymentStatus === "pending" && liveOrd(o)) now[o.id] = 1;
          });
          if (!admFirst) {
            var fresh = Object.keys(now).filter(function (id) {
              return !admSeen[id];
            });
            if (fresh.length) admBeep();
          }
          admFirst = false;
          admSeen = now;
        }
        function admVC(o, ok) {
          var db = Fire.db,
            ref = db.doc("orders/" + o.id);
          if (!ok)
            return ref.update({
              paymentStatus: "rejected",
              status: "payment_failed",
              payCheckedAt: Date.now(),
            });
          /* v80: one atomic write. Firestore rules only let an admin change status /
             offeredTo / offeredAt while the order's paymentStatus is still "pending",
             so confirming the payment and moving the order into dispatch has to happen
             in the same update. Two separate writes left the order stuck in
             pending_payment with paymentStatus already confirmed. */
          return Fire.riders()
            .then(function (rs) {
              var p = pickTop(rs, orderPt(o), [], 3);
              return ref
                .update({
                  paymentStatus: "confirmed",
                  payCheckedAt: Date.now(),
                  status: p.length ? "offered" : "waiting",
                  offeredTo: p,
                  offeredAt: Date.now(),
                })
                .then(function () {
                  if (!p.length)
                    db.doc("dispatch/" + o.id)
                      .set({
                        customerId: o.customerId,
                        shopLat: o.shopLat,
                        shopLng: o.shopLng,
                        declined: [],
                        status: "waiting",
                        createdAt: Date.now(),
                      })
                      .catch(function () {});
                  window.__mwNotify.riders(p, { kind: "riderorder", orderId: o.id, amount: o.payMethod === "cod" ? (o.total != null ? o.total : gt(o)) : 0, shop: o.shopName || "", district: o.district || "", at: Date.now() });
                  return true;
                });
            })
            .catch(function () {
              /* never leave the customer without the confirmation itself */
              return ref
                .update({ paymentStatus: "confirmed", payCheckedAt: Date.now() })
                .then(function () { return true; })
                .catch(function () { return false; });
            });
        }
        function admDraw() {
          var A = $("admBody");
          if (!admMonth) admMonth = monthKey(Date.now());
          var d = delivered(admOrders, admMonth),
            by = {};
          d.forEach(function (o) {
            var k = o.riderId || "?";
            (by[k] = by[k] || { name: o.riderName || "Rider", list: [] }).list.push(o);
          });
          var rows = Object.keys(by)
            .map(function (k) {
              var s = sums(by[k].list);
              var owedSum = 0;
              by[k].list.forEach(function (o) {
                owedSum += owedBy(o);
              });
              return (
                "<tr><td>" +
                esc(by[k].name) +
                "</td><td>" +
                s.n +
                "</td><td>" +
                s.value +
                " EGP</td><td>" +
                s.fees +
                " EGP</td><td><b>" +
                r2(owedSum) +
                " EGP</b></td></tr>"
              );
            })
            .join("");
          function r2(x) {
            return FM(x);
          }
          function owedBy(o) {
            if (o.payMethod !== "cod") return 0;
            var v = o.total != null ? o.total : gt(o);
            var f = o.deliveryFee == null ? 0 : o.deliveryFee;
            var x = v - f;
            return x > 0 ? x : 0;
          }
          var detailRows = d
            .map(function (o) {
              var fee = o.deliveryFee == null ? 0 : o.deliveryFee,
                com = o.appFee == null ? APP_FEE : o.appFee,
                cash = o.payMethod === "cod",
                how =
                  o.payMethod === "cod"
                    ? "Cash on delivery"
                    : o.payMethod === "vcash"
                      ? "Vodafone Cash"
                      : "Wallet";
              return (
                "<tr><td>" +
                esc(o.riderName || "Rider") +
                "</td><td>#" +
                esc(o.id.slice(-5)) +
                "</td><td>" +
                r2(o.total != null ? o.total : gt(o)) +
                " EGP</td><td>" +
                r2(com) +
                " EGP</td><td>" +
                r2(fee) +
                " EGP</td><td><b>" +
                r2(owedBy(o)) +
                " EGP</b></td><td>" +
                how +
                "</td></tr>"
              );
            })
            .join("");
          var totBy = {};
          d.forEach(function (o) {
            var k = o.riderId || "?",
              fee = o.deliveryFee == null ? 0 : o.deliveryFee,
              t = (totBy[k] = totBy[k] || { name: o.riderName || "Rider", n: 0, due: 0, hand: 0, owed: 0 });
            t.n += 1;
            t.due += fee;
            t.owed += owedBy(o);
          });
          var totRows = Object.keys(totBy)
            .map(function (k) {
              var t = totBy[k];
              return (
                "<tr><td>" +
                esc(t.name) +
                "</td><td>" +
                t.n +
                "</td><td>" +
                r2(t.due) +
                " EGP</td><td><b>" +
                r2(t.owed) +
                " EGP</b></td></tr>"
              );
            })
            .join("");
          var all = sums(d),
            open = admOrders.filter(function (o) {
              return o.status !== "delivered" && o.status !== "canceled";
            }).length;
          A.innerHTML =
            '<div class="admwrap"><div class="statmon" style="max-width:none"><span>Month:</span><select id="admSel">' +
            monthOptions(admMonth) +
            "</select></div>" +
            '<div class="statcards" style="max-width:none"><div><b>' +
            all.n +
            "</b><small>Orders delivered</small></div><div><b>" +
            all.value +
            " EGP</b><small>Orders value</small></div><div><b>" +
            all.fees +
            " EGP</b><small>Delivery fees</small></div></div>" +
            '<div style="margin:14px 0;font-family:Arial,sans-serif;display:flex;align-items:center;gap:10px;flex-wrap:wrap"><button class="bnext" id="admPush">' + (isAr() ? "فعّل الإشعارات" : "Enable notifications") + '</button><span id="admPushSt" style="font-size:13px;color:#06655f"></span></div>' +
            '<p style="font-family:Arial,sans-serif;color:#06655f">' + (isAr() ? "أوردرات لسه مفتوحة: " : "Orders still open: ") + '<b>' +
            open +
            "</b></p>" +
            '<table class="admtbl"><tr><th>Rider</th><th>Orders</th><th>Orders value</th><th>Delivery fees</th><th>Cash owed to Ahmed</th></tr>' +
            (rows || '<tr><td colspan="5">No delivered orders this month.</td></tr>') +
            "</table>" +
            '<h3 class="sec-title" style="margin-top:24px">Rider money — every delivered order</h3>' +
            '<p style="font-family:Arial,sans-serif;color:#06655f;font-size:13px;line-height:1.7">' + (isAr() ? "فلوس التوصيل بتتحصل كاش من العميل للمندوب عند الباب، ومش بتعدّي على محفظة أحمد. في أوردرات فودافون كاش العميل بيحوّل قيمة الطلب + عمولة 15 جنيه بس، من غير التوصيل. المندوب بيدفع لأحمد قيمة الطلب + العمولة في أوردرات الكاش، وبيحتفظ بفلوس التوصيل." : "The delivery fee is paid in cash by the customer to the rider at the door, and never passes through Ahmed's wallet. On Vodafone Cash orders the customer transfers the order value + the 15 EGP commission only, without delivery. The rider owes Ahmed the order value + commission on cash orders, and keeps the delivery fee.") + '</p>' +
            '<table class="admtbl"><tr><th>Rider</th><th>Order</th><th>Order value</th><th>App commission</th><th>Delivery fee</th><th>Cash owed to Ahmed</th><th>Payment</th></tr>' +
            (detailRows || '<tr><td colspan="7">No delivered orders this month.</td></tr>') +
            "</table>" +
            '<h3 class="sec-title" style="margin-top:24px">Rider totals for the month</h3>' +
            '<table class="admtbl"><tr><th>Rider</th><th>Orders</th><th>Delivery fees collected by the rider</th><th>Cash owed to Ahmed</th></tr>' +
            (totRows || '<tr><td colspan="4">Nothing yet.</td></tr>') +
            "</table>" +
            '<h3 class="sec-title" style="margin-top:24px">Delivered orders</h3>' +
            ordTable(d, true) +
            '<h3 class="sec-title" style="margin-top:24px">Riders</h3><div id="admRiders" style="font-family:Arial,sans-serif"></div>' +
            '<h3 class="sec-title" style="margin-top:24px">Vodafone Cash — waiting for confirmation</h3><div id="admVC" style="font-family:Arial,sans-serif"></div>' +
            '<h3 class="sec-title" style="margin-top:24px">Open orders</h3><div id="admOpen" style="font-family:Arial,sans-serif"></div>' +
            '<h3 class="sec-title" style="margin-top:24px">Messages</h3><div id="admMsgs" style="font-family:Arial,sans-serif"></div>' +
            '<h3 class="sec-title" style="margin-top:24px">' + (isAr() ? "تحليلات الطلبات" : "Order analytics") + '</h3><div id="admStats" style="font-family:Arial,sans-serif"></div>' +
            '<h3 class="sec-title" style="margin-top:24px">' + (isAr() ? "تحليل المسافات والتجميع" : "Distance & grouping") + '</h3><div id="admGroups" style="font-family:Arial,sans-serif"></div></div>';
          var pb = $("admPush");
          if (pb) {
            pb.textContent = isAr() ? "فعّل الإشعارات" : "Enable notifications";
            var admPushPaint = function () {
              var st = $("admPushSt");
              if (!st) return;
              window.__mwNotify.state().then(function (s) {
                var bl = window.__mwNotify.blocker ? window.__mwNotify.blocker() : "";
                if (s === "on") {
                  st.textContent = isAr() ? "الإشعارات مفعّلة على الجهاز ده" : "Notifications on";
                  pb.style.display = "none";
                  return;
                }
                pb.style.display = "";
                if (bl === "webview" || bl === "denied") {
                  st.innerHTML = pushHint(bl);
                  pb.style.display = "none";
                  return;
                }
                st.textContent =
                  bl === "unsupported"
                    ? (isAr() ? "المتصفح ده مش بيدعم الإشعارات" : "This browser does not support notifications")
                    : (isAr() ? "الإشعارات مش مفعّلة" : "Notifications off");
              });
            };
            admPushPaint();
            pb.onclick = function () {
              var st = $("admPushSt");
              var bl = window.__mwNotify.blocker ? window.__mwNotify.blocker() : "";
              if (bl === "webview" || bl === "denied") {
                if (st) st.innerHTML = pushHint(bl);
                pb.style.display = "none";
                return;
              }
              pb.disabled = true;
              window.__mwNotify.enable()
                .then(function () {
                  toast2(isAr() ? "الإشعارات اتفعّلت" : "Notifications on");
                  renderAdmin();
                })
                .catch(function (e) {
                  pb.disabled = false;
                  var msg = (e && e.message) || "";
                  if (msg === "webview" || msg === "denied") {
                    if (st) st.innerHTML = pushHint(msg);
                    pb.style.display = "none";
                    return;
                  }
                  toast2(
                    msg === "unsupported"
                      ? (isAr() ? "المتصفح ده مش بيدعم الإشعارات" : "This browser does not support notifications")
                      : msg === "sw-timeout"
                        ? (isAr() ? "المتصفح مش جاهز للإشعارات. اقفل الصفحة وافتحها تاني وجرب" : "The browser is not ready for notifications. Close the page, open it again and retry.")
                        : (isAr() ? "مش قادر أفعّل الإشعارات" : "Could not enable notifications") + (msg ? " (" + msg + ")" : ""),
                  );
                });
            };
          }
          var pend = (admOrders || []).filter(function (o) {
            return o.payMethod === "vcash" && o.paymentStatus === "pending" && liveOrd(o);
          });
          var txnCount = {};
          (admOrders || []).forEach(function (x) {
            if (x.payMethod === "vcash" && x.payTxn && x.paymentStatus !== "rejected")
              txnCount[x.payTxn] = (txnCount[x.payTxn] || 0) + 1;
          });
          var pbox = document.getElementById("admVC");
          if (pbox)
            pbox.innerHTML = pend.length
              ? pend
                  .map(function (o) {
                    var dup = !!(o.payTxn && txnCount[o.payTxn] > 1),
                      twin = dup
                        ? (admOrders || [])
                            .filter(function (y) {
                              return y.id !== o.id && y.payTxn === o.payTxn;
                            })
                            .map(function (y) {
                              return "#" + y.id.slice(-5);
                            })
                            .join(", ")
                        : "";
                    return (
                      '<div class="ordcard" style="max-width:none"><h4>Order #' +
                      esc(o.id.slice(-5)) +
                      " · " +
                      esc(FM(o.payAmount != null ? o.payAmount : gt(o))) +
                      ' EGP · Vodafone Cash</h4><div style="color:#666;font-size:12px">Order time: ' +
                      esc(fmtWhen(o.createdAt)) +
                      "</div><div>Transfer number: <b>" +
                      esc(o.payTxn || "") +
                      "</b> · Sent from: <b>" +
                      esc(o.paySender || "") +
                      "</b></div><div>Customer: " +
                      esc(o.customerName || "") +
                      " · " +
                      esc(o.phone || "") +
                      "</div>" +
                      (dup
                        ? '<div style="margin:6px 0;color:#b00020;font-weight:bold">Same transfer number is used in another order (' +
                          esc(twin) +
                          "). Check the Vodafone Cash statement before confirming. The button below still works.</div>"
                        : "") +
                      '<div class="btns"><button class="bacc" data-vc="' +
                      esc(o.id) +
                      '" data-act="pay">Payment received</button><button class="bnext" data-vc="' +
                      esc(o.id) +
                      '" data-act="no">Payment not received</button></div></div>'
                    );
                  })
                  .join("")
              : '<div class="none">No Vodafone Cash orders waiting for confirmation.</div>';
          var opn = (admOrders || []).filter(liveOrd);
          var obox = document.getElementById("admOpen");
          if (obox)
            obox.innerHTML = opn.length
              ? opn
                  .map(function (o) {
                    return (
                      '<div class="ordcard" style="max-width:none"><h4>Order #' +
                      esc(o.id.slice(-5)) +
                      " · " +
                      esc(gt(o)) +
                      " EGP · " +
                      esc(o.status) +
                      "</h4><div>" +
                      esc(o.customerName || "") +
                      " · " +
                      esc(o.phone || "") +
                      " · " +
                      esc(o.address || "") +
                      "</div>" +
                      (o.riderName
                        ? "<div>Rider: " + esc(o.riderName) + " · " + tel(o.riderPhone) + "</div>"
                        : "") +
                      (["offered", "waiting", "unassigned", "pending_payment"].indexOf(o.status) >= 0 &&
                      !o.riderId
                        ? '<div class="btns"><button class="bnext" data-cx="' +
                          esc(o.id) +
                          '">Cancel order</button></div>'
                        : "") +
                      "</div>"
                    );
                  })
                  .join("")
              : '<div class="none">No open orders.</div>';
          $("admSel").onchange = function () {
            admMonth = this.value;
            admDraw();
          };
          A.onclick = function (e) {
            var cx = e.target && e.target.closest ? e.target.closest("[data-cx]") : null;
            if (cx) {
              var cid = cx.getAttribute("data-cx");
              if (!cid) return;
              if (!window.confirm(isAr() ? "تلغي الأوردر ده؟" : "Cancel this order?")) return;
              cx.disabled = true;
              Fire.cancelOrder(cid, "admin")
                .then(function () {
                  toast2("Order canceled");
                })
                .catch(function (err) {
                  cx.disabled = false;
                  var ec = (err && err.code) || "";
                  toast2(
                    (isAr() ? "مش قادر ألغي الأوردر" : "Could not cancel the order") +
                      (ec ? " (" + ec + ")" : ""),
                  );
                });
              return;
            }
            var b = e.target && e.target.closest ? e.target.closest("[data-vc]") : null;
            if (!b) return;
            var id = b.getAttribute("data-vc"),
              act = b.getAttribute("data-act"),
              o = (admOrders || []).filter(function (x) {
                return x.id === id;
              })[0];
            if (!o) return;
            if (act === "pay") {
              var twinO = (admOrders || []).filter(function (y) {
                return (
                  y.id !== o.id && y.payTxn && y.payTxn === o.payTxn && y.paymentStatus !== "rejected"
                );
              });
              if (twinO.length) {
                toast2(
                  "Blocked: the same transfer number is on order #" +
                    twinO[0].id.slice(-5) +
                    ". Check the Vodafone Cash statement first.",
                );
                return;
              }
              var amtC = FM(o.payAmount != null ? o.payAmount : gt(o));
              if (
                !window.confirm(
                  isAr()
                    ? "تأكيد استلام " +
                        amtC +
                        " جنيه؟\nرقم التحويل: " +
                        (o.payTxn || "") +
                        "\nالمرسل من: " +
                        (o.paySender || "") +
                        "\nالأوردر بيروح لأقرب مندوبين بعد ما تأكد."
                    : "Confirm " +
                        amtC +
                        " EGP received?\nTransfer no.: " +
                        (o.payTxn || "") +
                        "\nSent from: " +
                        (o.paySender || "") +
                        "\nThe order goes to the nearest riders right after you confirm.",
                )
              )
                return;
            }
            b.disabled = true;
            withTimeout(admVC(o, act === "pay"), 8000, "timeout")
              .then(function () {
                b.disabled = false;
                toast2(act === "pay" ? "Payment confirmed" : "Recorded: payment not received");
              })
              .catch(function (x) {
                b.disabled = false;
                var ec = (x && x.code) || "",
                  em = (x && x.message) || "";
                toast2(
                  "Could not update the payment: " +
                    (ec === "timeout"
                      ? "no answer from Firestore in 8 seconds"
                      : (ec || em || "unknown error") + (ec && em ? " - " + em : "")),
                );
              });
          };
          loadAdmRiders();
        }
        function renderAdmin() {
          var A = $("admBody");
          if (!A) return;
          if (!isAdmin() || !FB_ON) {
            A.innerHTML =
              '<div class="none" style="margin:40px 0">Admin only. Sign in with the admin account.</div>';
            return;
          }
          var u = Fire.auth.currentUser;
          if (!u) {
            A.innerHTML = '<div class="none" style="margin:40px 0">Please sign in.</div>';
            return;
          }
          if (!u.emailVerified) {
            A.innerHTML = isAr()
              ? '<div class="ordcard"><h4>أكد إيميلك</h4><div>لحماية لوحة الإدارة، أكد إيميلك الأول. دوس الزرار، افتح الإيميل اللي بعتناه، دوس على اللينك، وارجع دوس «أكدت».</div><div class="btns"><button class="bacc" id="vSend">ابعت إيميل التأكيد</button><button class="bnext" id="vDone">أكدت</button></div><div id="vMsg" style="margin-top:8px;font-size:13px"></div></div>'
              : '<div class="ordcard"><h4>Verify your email</h4><div>To protect the admin area, confirm your email first. Tap the button, open the email we send you, tap its link, then come back and tap "I verified".</div><div class="btns"><button class="bacc" id="vSend">Send verification email</button><button class="bnext" id="vDone">I verified</button></div><div id="vMsg" style="margin-top:8px;font-size:13px"></div></div>';
            $("vSend").onclick = function () {
              u.sendEmailVerification()
                .then(function () {
                  $("vMsg").textContent =
                    "Email sent to " + u.email + ". Check your inbox and spam.";
                })
                .catch(function (x) {
                  $("vMsg").textContent = (x && x.message) || "Could not send.";
                });
            };
            $("vDone").onclick = function () {
              u.reload()
                .then(function () {
                  return u.getIdToken(true);
                })
                .then(renderAdmin);
            };
            return;
          }
          A.innerHTML = '<div class="none" style="margin:40px 0">Loading...</div>';
          var slowTok = new Promise(function (_, rej) {
            setTimeout(function () {
              rej({ message: "The panel is taking too long to load. Refresh and try again." });
            }, 8000);
          });
          Promise.race([u.getIdToken(true), slowTok])
            .then(function () {
              if (unAdm) {
                unAdm();
                unAdm = null;
              }
              unAdm = Fire.db.collection("orders").onSnapshot(
                function (s) {
                  admOrders = s.docs.map(Fire._o);
                  admDraw();
                  vcAlert();
                },
                function (x) {
                  A.innerHTML =
                    '<div class="none" style="margin:40px 0">Could not load orders: ' +
                    esc((x && x.code) || (x && x.message) || "error") +
                    "</div>";
                },
              );
              return Fire.db
                .collection("contacts")
                .orderBy("createdAt", "desc")
                .limit(20)
                .get()
                .then(function (m) {
                  var el = $("admMsgs");
                  if (!el) return;
                  el.innerHTML = m.docs.length
                    ? m.docs
                        .map(function (d) {
                          var x = d.data();
                          return (
                            '<div class="ordcard" style="max-width:none"><h4>' +
                            esc(x.name || "") +
                            " · " +
                            esc(x.phone || "") +
                            "</h4><div>" +
                            esc(x.message || "") +
                            "</div></div>"
                          );
                        })
                        .join("")
                    : '<div class="none">No messages yet.</div>';
                })
                .catch(function () {
                  return null;
                });
            })
            .catch(function (x) {
              A.innerHTML =
                '<div class="none" style="margin:40px 0">Could not load: ' +
                esc((x && x.message) || "error") +
                "</div>";
            });
          admStats(); // تحليلات الطلبات (بتقرأ التقرير من Firestore)
          admGroups(); // تحليل المسافات والتجميع (بيقرأ التحليل من Firestore)
        }
        // --- قراءة التقرير من Firestore (مجموعة reports، مستند latest) ----------
        // القراءة مسموحة للأدمن بس حسب قواعد Firestore.
        function readReportDoc() {
          if (!FB_ON || !Fire.db) return Promise.reject(new Error("Firestore not ready"));
          return Fire.db.collection("reports").doc("latest").get().then(function (snap) {
            if (!snap.exists) return { txt: "", groups: "", lm: null };
            var d = snap.data() || {};
            var ts = d.updatedAt && d.updatedAt.toDate ? d.updatedAt.toDate() : null;
            return { txt: String(d.text || ""), groups: String(d.groupsText || ""), lm: ts ? ts.toISOString() : null };
          });
        }
        // --- تحليلات الطلبات: بتقرأ تقرير اليوم من Firestore ---------------------
        function statsNum(v) {
          return v == null ? "—" : v;
        }
        function parseLatestReport(txt) {
          var out = { count: null, avg: null, total: null, shops: [], items: [], hours: [] };
          var lines = String(txt || "").split(/\r?\n/);
          var mode = "";
          for (var i = 0; i < lines.length; i++) {
            var L = lines[i], m;
            if ((m = L.match(/عدد الطلبات:\s*([\d,]+)/))) { out.count = m[1]; mode = ""; continue; }
            if ((m = L.match(/متوسط قيمة الطلب:\s*([\d.,]+)/))) { out.avg = m[1]; continue; }
            if ((m = L.match(/إجمالي قيمة الطلبات:\s*([\d.,]+)/))) { out.total = m[1]; continue; }
            if (/محلات/.test(L)) { mode = "shops"; continue; }
            if (/أصناف/.test(L)) { mode = "items"; continue; }
            if (/حسب الساعة/.test(L)) { mode = "hours"; continue; }
            if (!L.trim()) continue;
            if (mode === "shops" && (m = L.match(/^\s*(.+?)\s+(\d+)\s+طلب\s*$/))) out.shops.push([m[1].trim(), m[2]]);
            else if (mode === "items" && (m = L.match(/^\s*(.+?)\s+(\d+)\s+وحدة\s*$/))) out.items.push([m[1].trim(), m[2]]);
            else if (mode === "hours" && (m = L.match(/^\s*(\d{1,2}):00\s*#*\s*(\d+)\s*$/))) out.hours.push([m[1] + ":00", m[2]]);
          }
          return out;
        }
        function statsRows(list, unit, one) {
          if (!list.length) return '<tr><td colspan="2">—</td></tr>';
          return list.map(function (r) {
            var u = one && String(r[1]) === "1" ? one : unit; // المفرد في الإنجليزي
            return "<tr><td>" + esc(r[0]) + "</td><td>" + esc(r[1]) + " " + u + "</td></tr>";
          }).join("");
        }
        function admStats() {
          var box = $("admStats");
          if (!box) return;
          var ar = isAr();
          box.innerHTML = '<div class="none">' + (ar ? "بنقرأ آخر تقرير..." : "Loading the latest report...") + "</div>";
          readReportDoc()
            .then(function (res) {
              var d = parseLatestReport(res.txt);
              var empty = !String(res.txt || "").trim() || (d.count == null && !d.shops.length && !d.items.length && !d.hours.length);
              if (empty) {
                box.innerHTML = '<div class="ordcard" style="max-width:none"><h4>' + (ar ? "تحليلات الطلبات" : "Order analytics") + "</h4><div>" + (ar ? "التقرير لسه مش موجود أو فاضي. أول ما التشغيل اليومي يكتب التقرير هتلاقي الأرقام هنا." : "The report is missing or empty. Once the daily run writes the report the numbers appear here.") + "</div></div>";
                return;
              }
              var stamp = res.lm ? new Date(res.lm) : new Date();
              var when = stamp.toLocaleString(ar ? "ar-EG" : "en-GB", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
              var maxH = 1;
              d.hours.forEach(function (h) { if (+h[1] > maxH) maxH = +h[1]; });
              var hoursRows = d.hours.length ? d.hours.map(function (h) {
                var w = Math.max(4, Math.round((+h[1] / maxH) * 100));
                return '<tr><td style="white-space:nowrap">' + esc(h[0]) + '</td><td style="width:100%"><div style="background:#e6f2f1;border-radius:4px;height:10px"><div style="width:' + w + '%;background:#0e8f8a;height:10px;border-radius:4px"></div></div></td><td style="text-align:center">' + esc(h[1]) + "</td></tr>";
              }).join("") : '<tr><td colspan="3">—</td></tr>';
              box.innerHTML =
                '<div class="ordcard" style="max-width:none"><h4>' + (ar ? "تحليلات الطلبات — آخر تقرير" : "Order analytics — latest report") + "</h4>" +
                '<div class="statcards" style="max-width:none;margin:6px 0 12px">' +
                  "<div><b>" + esc(statsNum(d.count)) + "</b><small>" + (ar ? "عدد الطلبات" : "Orders") + "</small></div>" +
                  "<div><b>" + esc(statsNum(d.avg)) + " " + (ar ? "جنيه" : "EGP") + "</b><small>" + (ar ? "متوسط الطلب" : "Average order") + "</small></div>" +
                  "<div><b>" + esc(statsNum(d.total)) + " " + (ar ? "جنيه" : "EGP") + "</b><small>" + (ar ? "إجمالي الطلبات" : "Total value") + "</small></div>" +
                "</div>" +
                '<h4 style="margin:10px 0 4px">' + (ar ? "أكتر المحلات" : "Top shops") + '</h4><table class="admtbl">' + statsRows(d.shops, ar ? "طلب" : "orders", ar ? "طلب" : "order") + "</table>" +
                '<h4 style="margin:14px 0 4px">' + (ar ? "أكتر الأصناف" : "Top items") + '</h4><table class="admtbl">' + statsRows(d.items, ar ? "وحدة" : "units", ar ? "وحدة" : "unit") + "</table>" +
                '<h4 style="margin:14px 0 4px">' + (ar ? "الطلبات حسب الساعة" : "Orders by hour") + '</h4><table class="admtbl">' + hoursRows + "</table>" +
                '<small class="hint">' + (ar ? "آخر تحديث للتقرير: " : "Report last updated: ") + esc(when) + " · " + (ar ? "اتقري دلوقتي " : "read now ") + esc(new Date().toLocaleTimeString(ar ? "ar-EG" : "en-GB", { hour: "2-digit", minute: "2-digit" })) + "</small></div>";
            })
            .catch(function (e) {
              box.innerHTML = '<div class="ordcard" style="max-width:none"><h4>' + (ar ? "تحليلات الطلبات" : "Order analytics") + "</h4><div>" + (ar ? "مش قادرين نقرأ التقرير دلوقتي (" : "Could not read the report (") + esc((e && e.message) || "error") + (ar ? "). جرّب تحديث الصفحة." : "). Try refreshing.") + "</div></div>";
            });
        }
        // --- تحليل المسافات والتجميع: بيقرأ التحليل من Firestore ------------------
        function parseGroupsReport(txt) {
          var out = { withCoords: null, total: null, groups: null, multi: null, radius: null, list: [] };
          var lines = String(txt || "").split(/\r?\n/);
          var cur = null, m;
          for (var i = 0; i < lines.length; i++) {
            var L = lines[i];
            if ((m = L.match(/طلبات ليها إحداثيات:\s*(\d+)\s*\(من\s*(\d+)\)/))) { out.withCoords = m[1]; out.total = m[2]; continue; }
            if ((m = L.match(/عدد المجموعات:\s*(\d+)\s*—\s*منها\s*(\d+)/))) { out.groups = m[1]; out.multi = m[2]; continue; }
            if ((m = L.match(/أقصى مسافة داخل المجموعة:\s*(\d+)/))) { out.radius = m[1]; continue; }
            if ((m = L.match(/^المجموعة\s+(\d+)\s*—\s*(\d+)\s*طلب\s*—\s*إجمالي\s*([\d.]+)/))) {
              cur = { n: m[1], count: m[2], total: m[3], rider: "", km: "", orders: [] };
              out.list.push(cur);
              continue;
            }
            if (!cur) continue;
            if ((m = L.match(/^\s*أقرب مندوب:\s*(.+?)\s*(?:—\s*([\d.]+)\s*كم.*)?$/))) {
              cur.rider = m[1].replace(/\s+$/, "");
              cur.km = m[2] || "";
              continue;
            }
            if ((m = L.match(/^\s*•\s*#(\S+)\s*·\s*(.+?)\s*·\s*([\d.]+)\s*جنيه(.*)$/))) {
              cur.orders.push({ id: m[1], shop: m[2], total: m[3], note: (m[4] || "").trim() });
            }
          }
          return out;
        }
        function admGroups() {
          var box = $("admGroups");
          if (!box) return;
          var ar = isAr();
          box.innerHTML = '<div class="none">' + (ar ? "بنقرأ تحليل المسافات..." : "Loading the distance report...") + "</div>";
          readReportDoc()
            .then(function (all) { return { txt: all.groups, lm: all.lm }; })
            .then(function (res) {
              var d = parseGroupsReport(res.txt);
              var empty = !String(res.txt || "").trim() || (d.groups == null && !d.list.length);
              if (empty) {
                box.innerHTML = '<div class="ordcard" style="max-width:none"><h4>' + (ar ? "تحليل المسافات والتجميع" : "Distance & grouping") + "</h4><div>" + (ar ? "ملف التحليل لسه مش موجود أو فاضي. أول ما التشغيل اليومي يكتب التحليل هتلاقي المجموعات هنا." : "The grouping report is missing or empty. Once the daily run writes the analysis the groups appear here.") + "</div></div>";
                return;
              }
              var stamp = res.lm ? new Date(res.lm) : new Date();
              var when = stamp.toLocaleString(ar ? "ar-EG" : "en-GB", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
              var rows = d.list.map(function (g) {
                var orders = g.orders.map(function (o) {
                  return '<div style="font-size:12.5px;color:#4a5b59;margin:2px 0">#' + esc(o.id) + " · " + esc(o.shop) + " · " + esc(o.total) + " " + (ar ? "جنيه" : "EGP") + (ar && o.note ? " · " + esc(o.note.replace(/^·\s*/, "")) : "") + "</div>";
                }).join("");
                return '<tr><td style="white-space:nowrap">' + (ar ? "مجموعة " : "Group ") + esc(g.n) + "</td><td>" + esc(g.count) + "</td><td>" + esc(g.total) + " " + (ar ? "جنيه" : "EGP") + "</td><td>" + (g.rider ? esc(g.rider) + (g.km ? " — " + esc(g.km) + " " + (ar ? "كم" : "km") : "") : (ar ? "—" : "—")) + "</td></tr><tr><td colspan=\"4\" style=\"border-top:none;padding-top:0\">" + orders + "</td></tr>";
              }).join("");
              box.innerHTML =
                '<div class="ordcard" style="max-width:none"><h4>' + (ar ? "تحليل المسافات والتجميع — آخر تقرير" : "Distance & grouping — latest report") + "</h4>" +
                '<div class="statcards" style="max-width:none;margin:6px 0 12px">' +
                  "<div><b>" + esc(d.withCoords == null ? "—" : d.withCoords) + (d.total ? " / " + esc(d.total) : "") + "</b><small>" + (ar ? "طلبات ليها إحداثيات" : "Orders with coordinates") + "</small></div>" +
                  "<div><b>" + esc(d.groups == null ? "—" : d.groups) + "</b><small>" + (ar ? "عدد المجموعات" : "Groups") + (d.multi != null ? " (" + esc(d.multi) + " " + (ar ? "فيها أكتر من طلب" : "with 2+ orders") + ")" : "") + "</small></div>" +
                  "<div><b>" + esc(d.radius == null ? "—" : d.radius + " " + (ar ? "متر" : "m")) + "</b><small>" + (ar ? "أقصى مسافة داخل المجموعة" : "Max distance in a group") + "</small></div>" +
                "</div>" +
                '<table class="admtbl"><tr><th>' + (ar ? "المجموعة" : "Group") + "</th><th>" + (ar ? "طلبات" : "Orders") + "</th><th>" + (ar ? "الإجمالي" : "Total") + "</th><th>" + (ar ? "أقرب مندوب" : "Nearest rider") + "</th></tr>" +
                (rows || '<tr><td colspan="4">—</td></tr>') + "</table>" +
                '<small class="hint">' + (ar ? "آخر تحديث للتقرير: " : "Report last updated: ") + esc(when) + " · " + (ar ? "اتقري دلوقتي " : "read now ") + esc(new Date().toLocaleTimeString(ar ? "ar-EG" : "en-GB", { hour: "2-digit", minute: "2-digit" })) + "</small></div>";
            })
            .catch(function (e) {
              box.innerHTML = '<div class="ordcard" style="max-width:none"><h4>' + (ar ? "تحليل المسافات والتجميع" : "Distance & grouping") + "</h4><div>" + (ar ? "مش قادرين نقرأ ملف التحليل دلوقتي (" : "Could not read the grouping report (") + esc((e && e.message) || "error") + (ar ? "). جرّب تحديث الصفحة." : "). Try refreshing.") + "</div></div>";
            });
        }
        window.MW = {
          sendContact: function (d) {
            if (!FB_ON || !ME) return Promise.reject({ code: "permission-denied" });
            return Fire.db.collection("contacts").add({
              name: d.name,
              phone: d.phone,
              message: d.message,
              uid: ME.uid,
              createdAt: firebase.firestore.FieldValue.serverTimestamp(),
            });
          },
        };
        var unMy = null;
        function payInfo(o, rider) {
          var quoteWait =
            o.pricingMode === "quote" &&
            o.status !== "accepted" &&
            o.status !== "picked" &&
            o.status !== "ontheway" &&
            o.status !== "delivered";
          if (quoteWait && o.payMethod !== "vcash")
            return "<div>Not charged. The rider sets the delivery price.</div>";
          var tot = gt(o);
          if (o.payMethod === "cod") {
            if (o.cashCollected)
              return '<div style="margin:4px 0"><span class="paytag g">Cash collected</span></div>';
            return (
              '<div style="margin:4px 0;font-weight:bold;color:#b45f06">' +
              (rider
                ? "COLLECT " + tot + " EGP CASH from the customer"
                : "Cash on delivery: pay " + tot + " EGP to the rider") +
              "</div>"
            );
          }
          if (o.payMethod === "vcash") {
            var st = o.paymentStatus,
              col = st === "rejected" ? "#b00020" : st === "confirmed" ? "#0a8f86" : "#b45f06",
              line =
                st === "rejected"
                  ? "Payment not confirmed"
                  : st === "confirmed"
                    ? "Payment confirmed"
                    : "Payment under review";
            return (
              '<div style="margin:4px 0;font-weight:bold;color:' +
              col +
              '">' +
              line +
              "</div>" +
              '<div style="margin:4px 0">Vodafone Cash transfer: <b>' +
              esc(FM(o.payAmount != null ? o.payAmount : gt(o))) +
              " EGP</b>" +
              (o.payTxn ? " · Transfer no. " + esc(o.payTxn) : "") +
              "</div>" +
              '<div style="margin:4px 0">' +
              (o.deliveryFee != null
                ? "Delivery " + esc(FM(o.deliveryFee)) + " EGP, paid to the rider in cash on arrival."
                : "Delivery is set and paid to the rider in cash on arrival.") +
              "</div>" +
              (st === "rejected"
                ? '<div style="margin:6px 0;font-size:13px;color:#b00020">' +
                  (isAr()
                    ? "الدفع مش اتأكد. لو إنت حوّلت " +
                      FM(o.payAmount != null ? o.payAmount : gt(o)) +
                      " جنيه برقم العملية " +
                      esc(o.payTxn || "") +
                      "، كلّم صاحب التطبيق" +
                      (SUPPORT_PHONE ? " على " + tel(SUPPORT_PHONE) : "") +
                      " وابعتله رقم العملية والمبلغ."
                    : "Payment not confirmed. If you transferred " +
                      FM(o.payAmount != null ? o.payAmount : gt(o)) +
                      " EGP with transfer no. " +
                      esc(o.payTxn || "") +
                      ", contact the app owner" +
                      (SUPPORT_PHONE ? " on " + tel(SUPPORT_PHONE) : "") +
                      " and send the transfer number and amount.") +
                  "</div>"
                : "")
            );
          }
          return '<div style="margin:4px 0"><span class="paytag g">Paid with wallet (demo)</span></div>';
        }
        function tracker(o) {
          var st = o.status,
            idx = {
              offered: -1,
              unassigned: -1,
              waiting: -1,
              quoted: -1,
              accepted: 0,
              picked: 1,
              ontheway: 2,
              delivered: 3,
            }[st];
          if (idx === undefined) idx = -1;
          var pos = idx < 0 ? 0 : [8, 36, 66, 92][idx];
          var names = ["Accepted", "Left the shop", "On the way", st === "delivered" ? "Enjoy your meal!" : "Arrived"],
            ico = ["\u2705", "\ud83c\udfea", "\ud83d\udee3\ufe0f", "\ud83c\udfe0"];
          var h = '<div class="trk"><div class="trk-line"><b style="width:' + pos + '%"></b></div>';
          for (var i = 0; i < 4; i++)
            h +=
              '<div class="trk-st' +
              (i <= idx ? " on" : "") +
              '" style="left:' +
              [8, 36, 66, 92][i] +
              '%"><span>' +
              ico[i] +
              "</span><small>" +
              names[i] +
              "</small></div>";
          h +=
            '<div class="trk-bike' +
            (st === "ontheway" ? " mv" : "") +
            (st === "delivered" ? " done" : "") +
            '" style="left:' +
            pos +
            '%">' +
            (st === "delivered" ? "\ud83c\udf89" : "\ud83d\udef5") +
            "</div></div>";
          return h;
        }
        function renderOrders() {
          if (unMy) {
            unMy();
            unMy = null;
          }
          var L = $("ordList");
          /* v74: fall back to the signed-in auth user, so the list never shows the
             sign-in prompt to someone the header already shows as signed in. */
          try {
            /* v79: the auth session is the source of truth, so a render that runs
               before the profile loads never falls back to the sign-in prompt. */
            var cu = window.firebase && firebase.auth && firebase.auth().currentUser;
            if (cu && cu.uid) {
              if (!ME)
                ME = {
                  uid: cu.uid,
                  email: cu.email || "",
                  name: (cu.email || "there").split("@")[0],
                  role: "customer",
                };
              else if (!ME.uid) ME.uid = cu.uid;
            }
          } catch (e) {}
          if (!ME || !ME.uid) {
            L.innerHTML =
              '<div class="none" style="margin:40px 0">Please sign in to see your orders.</div><button class="btn" id="trackSignIn">SIGN IN</button>';
            document.getElementById("trackSignIn").onclick = function () {
              openAuth("in");
            };
            return;
          }
          var sig0 = "";
          unMy = B.watchMy(function (os) {
            lastMy = os;
            os = (os || []).filter(function (o) {
              if (o.status === "canceled") return false;
              if (o.status === "delivered") {
                var dt = o.deliveredAt;
                if (dt && dt.toDate) dt = dt.toDate().getTime();
                else if (typeof dt === "string") dt = new Date(dt).getTime();
                else if (!dt) dt = 0;
                return !!dt && Date.now() - dt < 48 * 3600 * 1000;
              }
              return true;
            });
            if (!window.__mwDisp)
              window.__mwDisp = setInterval(function () {
                if (document.hidden) return;
                if (ME && location.hash === "#/orders")
                  (lastMy || []).forEach(function (o) {
                    if (o.status === "waiting" && o.customerId === ME.uid) B.redispatch(o);
                  });
              }, 15000);
            (os || []).forEach(function (o) {
              if (o.status === "waiting" && o.customerId === ME.uid && !o._rd) {
                o._rd = 1;
                B.redispatch(o);
              }
            });
            var sg = JSON.stringify(os);
            if (sg === sig0) return;
            sig0 = sg;
            if (!os.length) {
              L.innerHTML =
                vcDraftHtml() + '<div class="none" style="margin:40px 0">No orders yet.</div>';
              return;
            }
            L.innerHTML = vcDraftHtml() + os
              .map(function (o) {
                var si = Math.max(
                  STEPS.indexOf(
                    o.status === "unassigned" || o.status === "waiting" ? "offered" : o.status,
                  ),
                  0,
                );
                return (
                  '<div class="ordcard"><h4>Order #' +
                  esc(o.id.slice(-5)) +
                  " · " +
                  (o.pricingMode === "quote" && o.deliveryFee == null
                    ? "Delivery price pending"
                    : gt(o) + " EGP") +
                  '</h4><span class="st' +
                  (si < 1 ? " o" : "") +
                  '">' +
                  LBL[o.status] +
                  "</span>" +
                  tracker(o) +
                  (["accepted", "picked", "ontheway"].indexOf(o.status) >= 0 &&
                  typeof o.riderLat === "number" &&
                  typeof o.lat === "number"
                    ? '<div class="omap" data-oid="' + o.id + '"></div>'
                    : "") +
                  feeBlock(o) +
                  payInfo(o, false) +
                  (["offered", "waiting", "unassigned", "pending_payment"].indexOf(o.status) >= 0
                    ? '<div class="btns"><button class="bnext" data-cancel="' +
                      esc(o.id) +
                      '">Cancel order</button></div>'
                    : "") +
                  "<div>" +
                  itemsTxt(o) +
                  '</div><div style="color:#666;font-size:13px;margin-top:4px">' +
                  esc(o.address || "") +
                  (o.riderName
                    ? " · Rider: " + esc(o.riderName) + " 📞 " + tel(o.riderPhone)
                    : "") +
                  "</div></div>"
                );
              })
              .join("");
            mountMaps(os);
          });
        }

        document.addEventListener("click", function (e) {
          var b = e.target && e.target.closest ? e.target.closest("[data-cancel]") : null;
          if (!b) return;
          var id = b.getAttribute("data-cancel");
          if (!id || !ME) return;
          if (!window.confirm(isAr() ? "تلغي الأوردر ده؟" : "Cancel this order?")) return;
          b.disabled = true;
          B.cancelOrder(id, "customer")
            .then(function () {
              toast2("Order canceled");
            })
            .catch(function (x) {
              b.disabled = false;
              toast2(
                (x && x.code) === "permission-denied"
                  ? "Could not cancel: no permission."
                  : "Could not cancel. Try again.",
              );
            });
        });
        var lastPriv = {};
        function changePhoto(f) {
          if (!f) return;
          pic(f, 900)
            .then(function (d) {
              lastPriv.selfie = d;
              return B.saveRiderDocs(lastPriv.idNumber || "", d, lastPriv.idPhoto || "");
            })
            .then(function () {
              toast2("Photo updated");
              riderProfile();
            })
            .catch(function () {
              toast2("Could not update the photo");
            });
        }
        function riderProfile() {
          var el = $("ridProf");
          if (!el || !ME) return;
          var base = function (p) {
            p = p || {};
            lastPriv = p;
            var nid = p.idNumber ? "**********" + String(p.idNumber).slice(-4) : "";
            var st = ME.approved ? "Approved" : ME.rejected ? "Rejected" : "Pending";
            el.innerHTML =
              '<div class="rprof"><div class="rprof-top">' +
              (okPic(p.selfie)
                ? '<img class="rprof-ava" src="' + p.selfie + '" loading="lazy" decoding="async">'
                : '<span class="rprof-ava rprof-ini">' + esc((ME.name || "?").trim().charAt(0)) + "</span>") +
              '<div class="rprof-name">' + esc(ME.name || "") + "</div>" +
              '<div class="rprof-st' + (ME.approved ? "" : " o") + '">' + st + "</div>" +
              '<label class="rprof-pic">Change photo<input type="file" accept="image/*" id="pPic" hidden></label>' +
              "</div>" +
              (okPic(p.idPhoto)
                ? '<div class="rprof-id"><small>ID card</small><img src="' + p.idPhoto + '" loading="lazy" decoding="async"></div>'
                : "") +
              '<div class="rprof-rows">' +
              '<div><span>Name</span><b>' + esc(ME.name || "") + "</b></div>" +
              '<div><span>Phone</span><b>' + tel(ME.phone || "") + "</b></div>" +
              (ME.vehicle ? '<div><span>Vehicle</span><b>' + esc(ME.vehicle) + "</b></div>" : "") +
              (nid ? '<div><span>ID number</span><b>' + esc(nid) + "</b></div>" : "") +
              '<div><span>Status</span><b>' + st + "</b></div>" +
              "</div></div>";
            var pi = $("pPic");
            if (pi)
              pi.onchange = function () {
                changePhoto(pi.files && pi.files[0]);
              };
          };
          if (typeof Fire !== "undefined" && B === Fire)
            Promise.all([
              Fire.db.doc("riders_private/" + ME.uid).get(),
              Fire.db.doc("riders/" + ME.uid).get(),
            ])
              .then(function (x) {
                if (x[1].exists && x[1].data().vehicle) ME.vehicle = x[1].data().vehicle;
                base(x[0].exists ? x[0].data() : {});
              })
              .catch(function () {
                base({});
              });
          else base({});
        }
        function renderPending(R) {
          var h = ME.rejected
            ? '<div class="ordcard"><h4>Registration rejected</h4><div>The app owner did not approve this registration. Contact support.</div>'
            : '<div class="ordcard"><h4>Waiting for approval</h4><div>Your account is pending. The app owner must check your ID and approve it before you can receive orders.</div>';
          if (ME.hasId === false)
            h +=
              '<div style="margin-top:8px"><div class="mwbox" style="box-shadow:none;padding:0;border:0;border-image:none"><input id="pNid" placeholder="Type your national ID number" inputmode="numeric"><small class="hint">Your photo</small><input id="pSelf" type="file" accept="image/*"><small class="hint">Upload your ID card photo</small><input id="pIdp" type="file" accept="image/*"></div><div class="err" id="pErr" style="color:#c0392b;font-size:13px"></div><div class="btns"><button class="bacc" id="pSave">Send my ID</button></div></div>';
          h += '<div class="btns"><button class="bnext" id="pChk">Check again</button></div></div>';
          R.innerHTML = h + '<div id="ridProf"></div>';
          riderProfile();
          $("pChk").onclick = function () {
            B.refreshMe().then(function () {
              if (ME.approved) {
                renderHeader();
                watchBadge();
              }
              renderRider();
            });
          };
          var sv = $("pSave");
          if (sv)
            sv.onclick = function () {
              var nid = $("pNid").value.replace(/\s/g, ""),
                f1 = $("pSelf").files[0],
                f2 = $("pIdp").files[0],
                er = $("pErr");
              er.textContent = "";
              if (!/^\d{14}$/.test(nid)) {
                er.textContent = "Enter your 14-digit national ID number.";
                return;
              }
              if (!f1 || !f2) {
                er.textContent = "Add your photo and a photo of your ID card.";
                return;
              }
              sv.disabled = true;
              Promise.all([pic(f1, 900), pic(f2, 1100)])
                .then(function (x) {
                  return B.saveRiderDocs(nid, x[0], x[1]);
                })
                .then(function () {
                  toast2("ID sent. Waiting for approval.");
                  renderRider();
                })
                .catch(function (x) {
                  er.textContent = "Could not send: " + ((x && x.message) || "error");
                  sv.disabled = false;
                });
            };
        }
        function okPic(u) {
          return (
            typeof u === "string" && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/.test(u)
          );
        }
        function normPhone(p) {
          var d = String(p || "").replace(/\D/g, "");
          if (d.indexOf("0020") === 0) d = d.slice(2);
          if (d.indexOf("20") === 0 && d.length === 12) d = "0" + d.slice(2);
          if (d.length === 10 && d.charAt(0) === "1") d = "0" + d;
          return d;
        }
        function riderScore(x) {
          var n = 0,
            k;
          for (k in x) {
            if (k === "id") continue;
            var v = x[k];
            if (v === null || v === undefined || v === "" || v === false) continue;
            n++;
          }
          return n;
        }
        function dedupeRiders(list) {
          var byPhone = {},
            out = [];
          list.forEach(function (x) {
            if (x.rejected) return;
            var k = normPhone(x.phone) || "id:" + x.id;
            var cur = byPhone[k];
            if (!cur) {
              byPhone[k] = x;
              out.push(x);
              return;
            }
            var better =
              (!cur.approved && x.approved) ||
              (!!cur.approved === !!x.approved &&
                (riderScore(x) > riderScore(cur) ||
                  (riderScore(x) === riderScore(cur) && String(x.id) < String(cur.id))));
            if (better) {
              byPhone[k] = x;
              out[out.indexOf(cur)] = x;
            }
          });
          return out;
        }
        function loadAdmRiders() {
          var el = $("admRiders");
          if (!el) return;
          Promise.all([
            Fire.db.collection("riders").get(),
            Fire.db.collection("riders_private").get(),
          ])
            .then(function (r) {
              var pv = {};
              r[1].docs.forEach(function (d) {
                pv[d.id] = d.data();
              });
              var rows = dedupeRiders(
                r[0].docs.map(function (d) {
                  return Object.assign({ id: d.id }, d.data());
                })
              ).sort(function (a, b) {
                return (a.approved ? 1 : 0) - (b.approved ? 1 : 0);
              });
              el.innerHTML = rows.length
                ? rows
                    .map(function (x) {
                      var p = pv[x.id] || {};
                      return (
                        '<div class="ordcard" style="max-width:none"><h4>' +
                        esc(p.name || x.name || "") +
                        " · " +
                        tel(p.phone || x.phone || "") +
                        '</h4><span class="st' +
                        (x.approved ? "" : " o") +
                        '">' +
                        (x.approved ? "Approved" : x.rejected ? "Rejected" : "Pending") +
                        "</span><div>ID number: " +
                        esc(p.idNumber || "not sent") +
                        (x.vehicle ? " · " + esc(x.vehicle) : "") +
                        "</div><div>" +
                        (okPic(p.selfie) ? '<img class="rpic" src="' + p.selfie + '" loading="lazy" decoding="async">' : "") +
                        (okPic(p.idPhoto) ? '<img class="rpic" src="' + p.idPhoto + '" loading="lazy" decoding="async">' : "") +
                        '</div><div class="btns">' +
                        (x.approved
                          ? '<button class="bdec" data-rev="' + x.id + '">Remove approval</button>'
                          : '<button class="bacc" data-apr="' +
                            x.id +
                            '">Approve rider</button>' +
                            (x.rejected
                              ? ""
                              : '<button class="bdec" data-rej="' +
                                x.id +
                                '">Reject rider</button>')) +
                        "</div></div>"
                      );
                    })
                    .join("")
                : '<div class="none">No riders yet.</div>';
            })
            .catch(function (x) {
              el.innerHTML =
                '<div class="none">Could not load riders: ' +
                esc((x && x.message) || "error") +
                "</div>";
            });
        }
        document.addEventListener("click", function (e) {
          var t = e.target;
          if (!t.closest) return;
          var ap = t.closest("[data-apr]"),
            rv = t.closest("[data-rev]"),
            rj = t.closest("[data-rej]"),
            pc = t.closest(".rpic");
          if (pc) {
            pc.style.width = pc.style.width === "100%" ? "120px" : "100%";
          }
          if (ap || rv || rj) {
            var b = ap || rv || rj,
              id = b.getAttribute(ap ? "data-apr" : rv ? "data-rev" : "data-rej");
            b.disabled = true;
            Fire.db
              .doc("riders/" + id)
              .update({ approved: !!ap, rejected: !!rj, online: false })
              .then(function () {
                toast2(ap ? "Rider approved" : rj ? "Rider rejected" : "Approval removed");
                loadAdmRiders();
              })
              .catch(function (x) {
                toast2("Could not update: " + ((x && x.message) || "error"));
                b.disabled = false;
              });
          }
        });
        var unRid = null,
          lastRidState = null;

        /* ---------------------------------------------------------------------
   [28] المندوب
   لوحة المندوب: أونلاين، العروض، الأرباح.
   --------------------------------------------------------------------- */

        function beep() {
          try {
            var c = new (window.AudioContext || window.webkitAudioContext)(),
              o = c.createOscillator(),
              g = c.createGain();
            o.connect(g);
            g.connect(c.destination);
            o.frequency.value = 880;
            g.gain.value = 0.15;
            o.start();
            setTimeout(function () {
              o.frequency.value = 1175;
            }, 150);
            setTimeout(function () {
              o.stop();
              c.close();
            }, 350);
          } catch (e) {}
        }
        function notifyOffer(o) {
          beep();
          if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
          try {
            if ("Notification" in window && Notification.permission === "granted")
              new Notification("New order available", {
                body: o.total + " EGP · " + (o.address || ""),
                tag: o.id,
              });
          } catch (e) {}
        }
        /* v70: ربط حساب المندوب بتليجرام — كود لمرة واحدة من الـworker. */
        var RIDER_TG_BASE = "https://mishwar-notify.mishwar-app.workers.dev";
        function riderTgToken() {
          try {
            var u = window.firebase && firebase.auth && firebase.auth().currentUser;
            if (!u) return Promise.resolve("");
            return u.getIdToken().catch(function () { return ""; });
          } catch (e) {
            return Promise.resolve("");
          }
        }
        function riderTgPost(path) {
          return riderTgToken().then(function (t) {
            if (!t) return null;
            return fetch(RIDER_TG_BASE + path, {
              method: "POST",
              headers: { "Content-Type": "application/json", Authorization: "Bearer " + t },
              body: "{}",
            }).then(function (r) {
              if (!r.ok) return null;
              return r.json().catch(function () { return null; });
            });
          });
        }
        function riderTelegramBox() {
          var box = $("ridTgBox"),
            st = $("ridTgSt"),
            btn = $("ridTg");
          if (!box || !st || !btn) return;
          var poll = null;
          var stop = function () {
            if (poll) {
              clearInterval(poll);
              poll = null;
            }
          };
          var paint = function (s) {
            if (!s || !s.ok || !s.ready) {
              box.style.display = "none";
              return;
            }
            box.style.display = "";
            if (s.linked) {
              stop();
              btn.style.display = "none";
              st.innerHTML = isAr()
                ? "تليجرام مربوط ✅ — الأوردرات بتوصلك على تليجرام كمان."
                : "Telegram linked ✅ Orders also arrive on Telegram.";
              return;
            }
            btn.style.display = "";
            btn.textContent = isAr() ? "اربط تليجرام" : "Link Telegram";
          };
          riderTgPost("/rider-status").then(paint).catch(function () {});
          btn.onclick = function () {
            btn.disabled = true;
            st.textContent = isAr() ? "بيجهز الكود..." : "Preparing the code...";
            riderTgPost("/rider-link")
              .then(function (j) {
                btn.disabled = false;
                if (!j || !j.ok || !j.code) {
                  st.textContent = isAr()
                    ? "ربط تليجرام مش جاهز دلوقتي، جرّب تاني بعد شوية."
                    : "Telegram linking is not ready yet, try again shortly.";
                  return;
                }
                btn.style.display = "none";
                st.innerHTML =
                  (isAr() ? "افتح البوت <b>@" + j.bot + "</b> وابعتله الكود ده:<br>" : "Open <b>@" + j.bot + "</b> and send it this code:<br>") +
                  '<span style="font-size:24px;letter-spacing:4px;font-weight:bold;color:#0a7">' + j.code + "</span><br>" +
                  '<a href="' + j.link + '" target="_blank" rel="noopener">' + (isAr() ? "افتح تليجرام" : "Open Telegram") + "</a>" +
                  (isAr() ? "<br>الكود صالح ١٥ دقيقة." : "<br>The code is valid for 15 minutes.");
                stop();
                var left = 24;
                poll = setInterval(function () {
                  left--;
                  if (left <= 0) {
                    stop();
                    return;
                  }
                  riderTgPost("/rider-status").then(paint).catch(function () {});
                }, 5000);
              })
              .catch(function () {
                btn.disabled = false;
                st.textContent = isAr() ? "حصلت مشكلة، جرّب تاني." : "Something went wrong, try again.";
              });
          };
        }
        function renderRider() {
          var R = $("ridBody");
          if (unRid) {
            unRid();
            unRid = null;
          }
          if (!ME || ME.role !== "rider") {
            R.innerHTML =
              '<div class="none" style="margin:40px 0">Riders only. <a href="#" id="rj">Sign in or register as a rider</a></div>';
            var j = $("rj");
            if (j)
              j.onclick = function (e) {
                e.preventDefault();
                openAuth("up", "rider");
              };
            return;
          }
          if (!ME.approved) {
            renderPending(R);
            return;
          }
          R.innerHTML =
            '<div class="switch"><span id="oninfo"></span></div>' +
            '<div id="ridPushBox" style="margin:14px 0;font-family:Arial,sans-serif;display:flex;align-items:center;gap:10px;flex-wrap:wrap"><button class="bnext" id="ridPush">' +
            (isAr() ? "فعّل الإشعارات" : "Enable notifications") +
            '</button><span id="ridPushSt" style="font-size:13px;color:#06655f"></span></div>' +
            '<div id="ridTgBox" style="display:none;margin:0 0 14px;font-family:Arial,sans-serif"><button class="bnext" id="ridTg"></button><div id="ridTgSt" style="font-size:13px;color:#06655f;margin-top:8px;line-height:1.8"></div></div>' +
            '<div id="ridProf"></div><div id="ridStats"></div><div id="ridList"></div>';
          riderProfile();
          riderTelegramBox();
          /* v68: no online/offline switch. The rider is online as soon as the panel opens,
             and we push a fresh location so dispatch can rank them. */
          var onlineNote = function () {
            var st = $("oninfo");
            if (st) st.textContent = isAr() ? "متصل — بتستقبل الأوردرات" : "Online — you are receiving orders";
          };
          if (!window.__mwAutoOn) {
            window.__mwAutoOn = 1;
            B.setOnline(true)
              .then(function () {
                onlineNote();
                geoTag();
                if (window.__mwTrack) window.__mwTrack.start();
                wakeLock(true);
                if ("Notification" in window && Notification.permission === "default")
                  Notification.requestPermission();
                /* v69: when notifications are already allowed, make sure this device is
                   registered as a RIDER subscription so order pushes reach it. */
                if ("Notification" in window && Notification.permission === "granted" && !window.__mwRiderSub) {
                  window.__mwRiderSub = 1;
                  window.__mwNotify.enable({ role: "rider", uid: ME.uid }).catch(function () {});
                }
              })
              .catch(onlineNote);
          } else {
            onlineNote();
            geoTag();
            if (window.__mwTrack) window.__mwTrack.start();
          }
          var rpb = $("ridPush");
          if (rpb) {
            rpb.textContent = isAr() ? "فعّل الإشعارات" : "Enable notifications";
            var ridPushPaint = function () {
              var st = $("ridPushSt");
              if (!st) return;
              window.__mwNotify.state().then(function (s) {
                var bl = window.__mwNotify.blocker ? window.__mwNotify.blocker() : "";
                if (s === "on") {
                  st.textContent = isAr() ? "الإشعارات مفعّلة على الجهاز ده" : "Notifications on";
                  rpb.style.display = "none";
                  return;
                }
                rpb.style.display = "";
                if (bl === "webview" || bl === "denied") {
                  st.innerHTML = pushHint(bl);
                  rpb.style.display = "none";
                  return;
                }
                st.textContent =
                  bl === "unsupported"
                    ? (isAr() ? "المتصفح ده مش بيدعم الإشعارات" : "This browser does not support notifications")
                    : (isAr() ? "الإشعارات مش مفعّلة" : "Notifications off");
              });
            };
            ridPushPaint();
            rpb.onclick = function () {
              var st = $("ridPushSt");
              var bl = window.__mwNotify.blocker ? window.__mwNotify.blocker() : "";
              if (bl === "webview" || bl === "denied") {
                if (st) st.innerHTML = pushHint(bl);
                rpb.style.display = "none";
                return;
              }
              rpb.disabled = true;
              window.__mwNotify.enable({ role: "rider", uid: ME.uid })
                .then(function () {
                  toast2(isAr() ? "الإشعارات اتفعّلت" : "Notifications on");
                  renderRider();
                })
                .catch(function (e) {
                  rpb.disabled = false;
                  var msg = (e && e.message) || "";
                  if (msg === "webview" || msg === "denied") {
                    if (st) st.innerHTML = pushHint(msg);
                    rpb.style.display = "none";
                    return;
                  }
                  toast2(
                    msg === "unsupported"
                      ? (isAr() ? "المتصفح ده مش بيدعم الإشعارات" : "This browser does not support notifications")
                      : msg === "sw-timeout"
                        ? (isAr() ? "المتصفح مش جاهز للإشعارات. اقفل الصفحة وافتحها تاني وجرب" : "The browser is not ready for notifications. Close the page, open it again and retry.")
                        : (isAr() ? "مش قادر أفعّل الإشعارات" : "Could not enable notifications") + (msg ? " (" + msg + ")" : ""),
                  );
                });
            };
          }
          wakeLock(ME.approved && ME.online);
          if (ME.approved && ME.online) geoTag();
          if (!window.__mwRD)
            window.__mwRD = setInterval(function () {
              if (document.hidden) return;
              if (
                ME &&
                ME.role === "rider" &&
                ME.approved &&
                ME.online &&
                location.hash === "#/rider" &&
                B.riderDispatch
              )
                B.riderDispatch();
            }, 15000);
          if (ME.online && B.riderDispatch)
            setTimeout(function () {
              B.riderDispatch();
            }, 1500);
          var rsig = "";
          unRid = B.watchRider(function (st) {
            var drafts = document.querySelectorAll(".feein");
            for (var q = 0; q < drafts.length; q++)
              feeDraft[drafts[q].getAttribute("data-fid")] = drafts[q].value;
            lastRidState = st;
            var sg = JSON.stringify(st);
            if (sg === rsig) return;
            rsig = sg;
            var h = "";
            var se = $("ridStats");
            if (se) {
              se.innerHTML = statsHTML(st.all);
              var sel = $("statSel");
              if (sel)
                sel.onchange = function () {
                  statMonth = this.value;
                  se.innerHTML = statsHTML(lastRidState.all);
                  $("statSel").onchange = sel.onchange;
                };
            }
            function feeRow(o) {
              return (
                '<div class="feerow"><label>Your delivery price (EGP)</label><input class="feein" type="number" inputmode="numeric" min="0" step="0.01" data-fid="' +
                o.id +
                '" placeholder="e.g. 25" value="' +
                esc(feeDraft[o.id] || "") +
                '"></div>'
              );
            }
            function fareLine(o) {
              if (o.pricingMode === "quote") return feeRow(o);
              return o.deliveryFee != null
                ? '<div class="feeline">Your fare: ' +
                    o.deliveryFee +
                    " EGP · " +
                    (+o.distanceKm || 0).toFixed(1) +
                    " km</div>"
                : "";
            }
            function where(o) {
              return (
                '<div style="color:#666;font-size:13px">Deliver to:</div>' +
                '<div dir="rtl" style="color:#666;font-size:13px;text-align:right">' +
                esc(o.address || "") +
                (o.customerName ? " · " + esc(o.customerName) : "") +
                (o.district ? " · " + esc(o.district) : "") +
                '</div><div style="font-size:14px;margin:4px 0">' +
                mapLink(o) +
                " · 📞 " +
                tel(o.phone) +
                "</div>"
              );
            }
            st.offers.forEach(function (o) {
              if (!seenOffers[o.id]) {
                seenOffers[o.id] = 1;
                notifyOffer(o);
                offerTimers[o.id] = Date.now();
              }
              h +=
                '<div class="ordcard offer"><h4>New order · ' +
                o.total +
                " EGP</h4><div>" +
                itemsTxt(o) +
                "</div>" +
                where(o) +
                fareLine(o) +
                '<div class="btns"><button class="bacc" data-acc="' +
                o.id +
                '">Accept the order</button><button class="bdec" data-dec="' +
                o.id +
                '">Decline</button></div></div>';
            });
            st.active.forEach(function (o) {
              if (o.status === "quoted") {
                h +=
                  '<div class="ordcard"><h4>Waiting for the customer · ' +
                  o.deliveryFee +
                  ' EGP delivery</h4><span class="st o">' +
                  LBL.quoted +
                  "</span><div>" +
                  itemsTxt(o) +
                  "</div>" +
                  where(o) +
                  "</div>";
                return;
              }
              var cod = o.payMethod === "cod";
              var nx =
                o.status === "accepted"
                  ? ["picked", "Picked up, leaving the shop"]
                  : o.status === "picked"
                    ? ["ontheway", "I am on the way"]
                    : ["delivered", cod ? "Cash collected and delivered" : "Arrived and delivered"];
              var wa = "";
              if (o.status === "accepted" || o.status === "picked") {
                shopsOf(o).forEach(function (sn, si) {
                  wa +=
                    '<button class="bwa" dir="rtl" data-wa="' +
                    o.id +
                    "|" +
                    si +
                    '">' +
                    esc(waLabel(o, sn)) +
                    "</button>";
                });
              }
              h +=
                '<div class="ordcard"><h4>Active · ' +
                (o.pricingMode === "quote" && o.deliveryFee == null
                  ? "Delivery price pending"
                  : (o.total != null ? o.total : gt(o)) + " EGP") +
                '</h4><span class="st">' +
                LBL[o.status] +
                '</span><div class="feeline" dir="rtl"><b>أوردر ' +
                "\u2066#" + waOrderCode(o) + "\u2069" +
                "</b> · " +
                esc(waShopNames(o)) +
                "</div><div>" +
                itemsTxt(o) +
                "</div>" +
                where(o) +
                '<div class="feeline">Delivery: ' +
                (o.deliveryFee || 0) +
                " EGP · App fee: " +
                (o.appFee || 0) +
                " EGP · Total: " +
                gt(o) +
                " EGP</div>" +
                payInfo(o, true) +
                (wa ? '<div class="btns" style="flex-wrap:wrap">' + wa + "</div>" : "") +
                '<div class="btns"><button class="bnext" data-st="' +
                nx[0] +
                '" data-id="' +
                o.id +
                '"' +
                (cod ? ' data-cod="1"' : "") +
                ">" +
                nx[1] +
                "</button></div></div>";
            });
            st.open.filter(notDeclined).forEach(function (o) {
              h +=
                '<div class="ordcard"><h4>Open order · ' +
                o.total +
                " EGP</h4><div>" +
                itemsTxt(o) +
                "</div>" +
                where(o) +
                fareLine(o) +
                '<div class="btns"><button class="bacc" data-acc="' +
                o.id +
                '">Accept the order</button></div></div>';
            });
            if (!h)
              h =
                '<div class="none" style="margin:30px 0">' +
                (ME.online ? "Waiting for orders..." : "You are offline.") +
                " Delivered so far: " +
                st.done +
                "</div>";
            $("ridList").innerHTML = h;
          });
        }
        document.addEventListener("click", function (e) {
          var t = e.target;
          if (!t.closest) return;
          var a = t.closest("[data-acc]"),
            d = t.closest("[data-dec]"),
            s = t.closest("[data-st]"),
            wa = t.closest("[data-wa]");
          if (a) {
            var aid = a.getAttribute("data-acc");
            var inp = document.querySelector('.feein[data-fid="' + aid + '"]'),
              /* v81: fall back to the last typed price, so a re-render between typing and
                 tapping does not send an accept with no delivery price. */
              fee = inp
                ? Number(inp.value)
                : feeDraft[aid]
                  ? Number(feeDraft[aid])
                  : null;
            if (inp && (!inp.value.trim() || !Number.isFinite(fee) || fee < 0)) {
              toast2("Enter a delivery price of 0 EGP or more.");
              return;
            }
            /* v72: one press only - lock the button, mark the id, and hide the card at once. */
            if (a.getAttribute("data-busy") === "1") return;
            a.setAttribute("data-busy", "1");
            a.disabled = true;
            var accCard = a.closest ? a.closest(".ordcard") : null;
            if (accCard) accCard.style.opacity = ".45";
            var accOrd =
              lastRidState &&
              lastRidState.offers.filter(function (x) {
                return x.id === aid;
              })[0];
            var sn0 = !inp && accOrd ? shopsOf(accOrd)[0] : "";
            var waWin = sn0 ? window.open("about:blank", "_blank") : null;
            B.accept(aid, fee)
              .then(function () {
                geoTag(aid);
                if (sn0) {
                  var link = waLink(accOrd, sn0);
                  if (waWin && !waWin.closed) {
                    waWin.location.href = link;
                    return;
                  }
                  location.href = link;
                  return;
                }
                if (waWin && !waWin.closed) waWin.close();
                toast2(
                  inp ? "Price sent." : "Order accepted. Go to the shop.",
                );
              })
              .catch(function (x) {
                if (waWin && !waWin.closed) waWin.close();
                var m = (x && x.message) || "",
                  c = (x && x.code) || "";
                /* v72: if the order ended up ours (our own double press, or a retry that
                   landed), close it quietly instead of showing a failure toast. */
                var mine =
                  lastRidState &&
                  (lastRidState.active || []).filter(function (y) {
                    return y.id === aid && y.riderId === ME.uid;
                  })[0];
                if (mine || (m === "Taken" && (lastRidState.offers || []).every(function (y) { return y.id !== aid; }))) {
                  if (accCard) accCard.remove();
                  toast2("Order accepted. Go to the shop.");
                  return;
                }
                a.removeAttribute("data-busy");
                a.disabled = false;
                if (accCard) accCard.style.opacity = "";
                /* v81: a stale card or a missing price is not a permission problem.
                   Say what actually happened, and clear the card when the offer is gone. */
                if (m === "Expired" || m === "Gone") {
                  if (accCard) accCard.remove();
                  toast2(
                    isAr()
                      ? "العرض ده خلص واتنقل لمندوب تاني"
                      : "This offer expired and went to another rider",
                  );
                  return;
                }
                if (m === "NeedsFee") {
                  toast2(
                    isAr() ? "اكتب سعر التوصيل الأول" : "Enter your delivery price first",
                  );
                  if (inp) inp.focus();
                  return;
                }
                /* v84: a stale card must never surface a raw permission-denied.
                   Re-read the order and say what actually happened. */
                if (c === "permission-denied" || /permission|insufficient/i.test(m)) {
                  if (!(B && B.db)) {
                    toast2(isAr() ? "مش عارفين نقبل الطلب، جرب تاني" : "Could not accept the order. Try again.");
                    return;
                  }
                  B.db
                    .doc("orders/" + aid)
                    .get()
                    .then(function (d) {
                      var oo = d.exists ? d.data() || {} : null;
                      if (oo && oo.riderId === ME.uid) {
                        if (accCard) accCard.remove();
                        toast2("Order accepted. Go to the shop.");
                        return;
                      }
                      var taken = !!(oo && oo.riderId);
                      var gone =
                        !oo ||
                        taken ||
                        (oo.status !== "offered" && oo.status !== "unassigned") ||
                        (oo.status === "offered" && (oo.offeredTo || []).indexOf(ME.uid) < 0);
                      if (gone) {
                        if (accCard) accCard.remove();
                        toast2(
                          taken
                            ? (isAr() ? "الطلب اتاخد من مندوب تاني" : "Order already taken")
                            : (isAr() ? "العرض ده خلص واتنقل لمندوب تاني" : "This offer expired and went to another rider"),
                        );
                        return;
                      }
                      toast2(isAr() ? "الطلب اتغير، جرب تاني" : "The order changed. Try again.");
                    })
                    .catch(function () {
                      toast2(isAr() ? "مش عارفين نقبل الطلب، جرب تاني" : "Could not accept the order. Try again.");
                    });
                  return;
                }
                toast2(
                  m === "Taken"
                    ? "Order already taken"
                    : "Could not accept the order" + (c ? " (" + c + ")" : "") + ". Try again.",
                );
              });
          }
          if (d) {
            var id = d.getAttribute("data-dec");
            var o =
              lastRidState &&
              lastRidState.offers.filter(function (x) {
                return x.id === id;
              })[0];
            if (o) o._dec = 1;
            B.decline(id).then(function () {
              toast2("Declined, sent to the next rider");
            });
          }
          if (s) {
            var isD = s.getAttribute("data-st") === "delivered";
            var sx = isD ? { deliveredAt: Date.now() } : null;
            if (isD && s.getAttribute("data-cod") === "1") { sx.cashCollected = true; }
            B.setStatus(s.getAttribute("data-id"), s.getAttribute("data-st"), sx);
            geoTag(s.getAttribute("data-id"));
          }
          if (wa) {
            var pr = wa.getAttribute("data-wa").split("|"),
              oo =
                lastRidState &&
                lastRidState.active.filter(function (x) {
                  return x.id === pr[0];
                })[0];
            if (oo) {
              var sn = shopsOf(oo)[+pr[1]];
              window.open(waLink(oo, sn), "_blank", "noopener");
            }
          }
        });
        /* Quote workflow. No wallet deduction before explicit customer acceptance. */
        Demo.accept = function (id, fee) {
          return this._upd(id, function (o) {
            if (!ME.approved) throw new Error("Rider approval required");
            if (
              o.riderId ||
              !((o.offeredTo || []).indexOf(ME.uid) >= 0 || o.status === "unassigned")
            )
              throw new Error("Order already taken");
            var quoted = o.pricingMode === "quote";
            if (quoted && (!Number.isFinite(fee) || fee < 0)) throw new Error("Enter a price");
            o.riderId = ME.uid;
            o.riderName = ME.name;
            o.riderPhone = ME.phone;
            o.status = "accepted";
            if (quoted) {
              o.deliveryFee = fee;
              o.quotedAt = Date.now();
            }
            o.acceptedAt = Date.now();
            o.offeredTo = null;
          });
        };
        Fire.accept = function (id, fee) {
          var db = this.db,
            ref = db.doc("orders/" + id);
          return db.runTransaction(function (t) {
            return t.get(ref).then(function (d) {
              var o = d.data();
              if (
                o.riderId ||
                !((o.offeredTo || []).indexOf(ME.uid) >= 0 || o.status === "unassigned")
              )
                throw new Error("Order already taken");
              var quoted = o.pricingMode === "quote";
              if (quoted && (!Number.isFinite(fee) || fee < 0)) throw new Error("Enter a price");
              var x = {
                /* v84: a quote order only passes the rules when it is saved as "quoted"
                   with the rider's price. Saving "accepted" here was the permission-denied. */
                status: "accepted",
                riderId: ME.uid,
                riderName: ME.name,
                riderPhone: ME.phone || "",
                offeredTo: [],
              };
              if (quoted) {
                x.deliveryFee = fee;
                x.quotedAt = Date.now();
              }
              x.acceptedAt = Date.now();
              t.update(ref, x);
              t.delete(db.doc("dispatch/" + id));
            });
          });
        };
        /* Vodafone Cash: manual transfer, checked by the admin before dispatch */
        var VCX = 0,
          VC_NUM = "01011423619";
        function isAr() {
          return localStorage.getItem("mw_lang") === "ar";
        }
        function vcTotal() {
          return FM(cartTotal() + FM(APP_FEE));
        }
        /* Delivery is never part of the transfer: the customer pays it to the rider in cash. */
        function vcDeliveryLine() {
          if (isAr())
            return CK.fare == null
              ? "التوصيل بيتحدد ويُدفع كاش للمندوب لما يوصل."
              : "التوصيل " + FM(CK.fare) + " جنيه، بتدفعه كاش للمندوب لما يوصل.";
          return CK.fare == null
            ? "Delivery is set and paid to the rider in cash on arrival."
            : "Delivery " + FM(CK.fare) + " EGP, paid to the rider in cash on arrival.";
        }
        /* The amount above leaves the delivery out when no fare is known yet (address-only mode),
           and then the customer pays the rider the delivery in cash. */
        function vcNoFare() {
          return CK.mode === "quote" || CK.fare == null;
        }
        function drawVC() {
          var box = $("dVC");
          if (!box) return;
          var on = (document.querySelector("input[name=pm]:checked") || {}).value === "vcash";
          box.style.display = on ? "block" : "none";
          if (!on) return;
          var keepTxn = ($("dVTxn") || {}).value || "",
            keepFrom = ($("dVFrom") || {}).value || "",
            dr = vcDraftGet();
          if (!keepTxn && dr && dr.txn) keepTxn = dr.txn;
          if (!keepFrom && dr && dr.from) keepFrom = dr.from;
          box.innerHTML =
            '<div class="vcline">' +
            (isAr()
              ? "حوّل <b>" + vcTotal() + "</b> جنيه على فودافون كاش <b>" + VC_NUM + "</b> بالظبط، وبعدين اكتب رقم العملية تحت."
              : "Transfer exactly <b>" + vcTotal() + "</b> EGP to Vodafone Cash <b>" + VC_NUM + "</b>, then enter the transfer number below.") +
            "</div>" +
            '<small class="hint">' +
            (isAr()
              ? "حوّل المبلغ المكتوب فوق بالظبط."
              : "Transfer exactly the amount written above.") +
            "</small>" +
            '<div class="vcline" style="font-size:13px">' +
            (isAr()
              ? "المبلغ = ثمن الطلب + " + APP_FEE + " جنيه رسوم التطبيق، من غير التوصيل. " + vcDeliveryLine()
              : "The amount = items + " + APP_FEE + " EGP app fee, delivery not included. " + vcDeliveryLine()) +
            "</div>" +
            '<input id="dVTxn" placeholder="' +
            (isAr() ? "رقم العملية" : "Transfer / transaction number") +
            '" />' +
            '<input id="dVFrom" inputmode="tel" placeholder="' +
            (isAr() ? "رقم الموبايل اللي حوّلت منه" : "The mobile number you sent from") +
            '" />';
          if (keepTxn) $("dVTxn").value = keepTxn;
          if (keepFrom) $("dVFrom").value = keepFrom;
          var syncDraft = function () {
            vcDraftSave(($("dVTxn") || {}).value, ($("dVFrom") || {}).value, vcTotal());
          };
          if ($("dVTxn")) $("dVTxn").oninput = syncDraft;
          if ($("dVFrom")) $("dVFrom").oninput = syncDraft;
        }
        /* Wallet (demo money) is not offered at checkout any more: remove the option once the DOM is ready. */
        function dropWalletOption() {
          try {
            var r = document.querySelector('input[name=pm][value=wallet]');
            if (r) {
              var l = r.closest ? r.closest("label") : r.parentNode;
              if (l && l.parentNode) l.parentNode.removeChild(l);
            }
            ["walletlink", "walbox"].forEach(function (id) {
              var w = document.getElementById(id);
              if (w && w.parentNode) w.parentNode.removeChild(w);
            });
          } catch (e) {}
        }
        if (document.readyState === "loading")
          document.addEventListener("DOMContentLoaded", dropWalletOption);
        else dropWalletOption();
        setTimeout(dropWalletOption, 800);

        function vcWatch() {
          var f = $("dFare");
          if (!f || f._vcw) return;
          f._vcw = 1;
          try {
            new MutationObserver(function () {
              drawVC();
            }).observe(f, { childList: true, characterData: true, subtree: true });
          } catch (e) {}
        }

        /* ---------- checkout: needs account, address, wallet ---------- */
        /* ================================================================
   PAYMENT GATEWAY PLUG-IN POINT  (Paymob or any other gateway)
   Today: Cash on delivery + demo wallet only.
   To add a real gateway later:
   1. Set enabled:true and fill the public key (NEVER put the secret key here).
   2. Write payWithGateway(order) below. It must create the payment on
      YOUR SERVER (a Firebase Cloud Function, needs the paid Blaze plan)
      using the secret key, then open the gateway's hosted payment page
      with the returned link, and resolve when the payment is confirmed.
   3. The gateway tells your server (webhook) when it is paid; the server
      sets order.payStatus = 'paid' in the database.
   ================================================================ */

        /* ---------------------------------------------------------------------
   [29] الدفع
   الدفع بالكارت لسه مقفول، كاش دلوقتي.
   --------------------------------------------------------------------- */

        var MISHWAR_PAYMENT = {
          enabled: false,
          provider: "paymob",
          publicKey: "",
          label: "Card / Vodafone Cash",
        };
        function payWithGateway(order) {
          return Promise.reject(new Error("Online payment is not connected yet."));
        }
        checkout = function () {
          var t = cartTotal();
          if (!t) {
            toast2("Your cart is empty");
            return;
          }
          if (!ME) {
            openCart(false);
            openAuth("in");
            toast2("Please sign in to order");
            return;
          }
          if (ME.role === "rider") {
            toast2("Rider accounts cannot place orders. Use a customer account.");
            return;
          }
          $("dAddr").value = localStorage.getItem("mw_addr") || "";
          $("dPhone").value = ME.phone || localStorage.getItem("mw_ph") || "";
          $("dErr").textContent = "";
          var _wlR = document.querySelector('input[name=pm][value=wallet]');
          if (_wlR) {
            var _wlL = _wlR.closest ? _wlR.closest("label") : _wlR.parentNode;
            if (_wlL && _wlL.parentNode) _wlL.parentNode.removeChild(_wlL);
          }
          var _pmw = $("pmw");
          refreshWallet().then(function () {
            if (_pmw) _pmw.textContent = "Balance: " + WALLET + " EGP";
          });
          if (_pmw) _pmw.textContent = "Balance: " + WALLET + " EGP";
          VCX = 0;
          Array.prototype.forEach.call(
            document.querySelectorAll("input[name=pm]"),
            function (r) {
              r.onchange = function () {
                pmSave(this.value);
                drawVC();
              };
            },
          );
          var _pmDef = document.querySelector("input[name=pm][value=vcash]");
          if (_pmDef) _pmDef.checked = true;
          var _pmSaved = pmLoad(),
            _pmR = _pmSaved
              ? document.querySelector("input[name=pm][value=" + _pmSaved + "]")
              : null;
          if (_pmR) _pmR.checked = true;
          drawVC();
          vcWatch();
          $("dGo").textContent = "Place order";
          openM("addrm", true);
          ckOpen();
        };

        /* ---------------------------------------------------------------------
   [30] المسافة والتوصيل
   حساب المسافة وسعر التوصيل.
   --------------------------------------------------------------------- */

        /* [v4] بيانات المحلات بقت في shops-data.js (سجل لكل محل).
           الدوال shopRec / shopPt / shopImg معرّفة فوق جنب catLogo، عشان الرسّام
           (buildCats) والتطبيق (waLink / ckShop) الاتنين يشوفوها. */
        var FARE_KM = 15,
          FARE_MIN = 15,
          APP_FEE = 15,
          MAX_KM = 30;
        function hav(a, b, c, d) {
          var R = 6371,
            r = Math.PI / 180,
            x = Math.sin(((c - a) * r) / 2),
            y = Math.sin(((d - b) * r) / 2),
            h = x * x + Math.cos(a * r) * Math.cos(c * r) * y * y;
          return 2 * R * Math.asin(Math.sqrt(h));
        }
        function distKm(a, b, c, d) {
          var est = { km: hav(a, b, c, d) * 1.3, est: true };
          var url =
            "https://router.project-osrm.org/route/v1/driving/" +
            b +
            "," +
            a +
            ";" +
            d +
            "," +
            c +
            "?overview=false";
          return Promise.race([
            fetch(url)
              .then(function (r) {
                return r.json();
              })
              .then(function (j) {
                return j && j.code === "Ok" && j.routes && j.routes[0]
                  ? { km: j.routes[0].distance / 1000, est: false }
                  : est;
              })
              .catch(function () {
                return est;
              }),
            new Promise(function (res) {
              setTimeout(function () {
                res(est);
              }, 4500);
            }),
          ]);
        }
        /* v4: a rider only gets an offer when the app knows where they are right now.
           Fresh = the last fix is younger than this. */
        var RIDER_FRESH_MS = 180000;
        /* v4: a rider only receives offers from shops in the rider's own area.
           The area is read from the rider's own location (nearest area centre),
           so the rider never has to choose one. A rider with no fix is skipped,
           and a stale fix is already skipped by RIDER_FRESH_MS above, so the area
           is never guessed from an old position. */
        function areaOf(lat, lng) {
          var LS = (window.MWD && window.MWD.list) || [];
          var best = null,
            bd = 1e9;
          for (var i = 0; i < LS.length; i++) {
            var k = hav(lat, lng, LS[i].lat, LS[i].lon);
            if (k < bd) {
              bd = k;
              best = LS[i].id;
            }
          }
          return best;
        }
        function pickTop(riders, pt, excl, n) {
          var now = Date.now();
          /* no shop point, no distance, no nearest rider */
          if (!pt || typeof pt[0] !== "number" || typeof pt[1] !== "number") return [];
          var shopArea = areaOf(pt[0], pt[1]);
          /* v16: the order's own area goes first, then any other rider with a
             fresh fix (nearest first), then riders with no recent fix. Nobody is
             blocked: a rider from another area still gets the offer when no rider
             in the order's area is available. */
          var cand = [];
          for (var i = 0; i < riders.length; i++) {
            var r = riders[i];
            if (!r || r.approved !== true) continue;
            if (excl && excl.indexOf(r.uid) >= 0) continue;
            var hasLoc = typeof r.lat === "number" && typeof r.lng === "number";
            var isFresh = hasLoc && now - (r.locAt || 0) < RIDER_FRESH_MS;
            var sameArea = isFresh && !!shopArea && areaOf(r.lat, r.lng) === shopArea;
            cand.push({
              uid: r.uid,
              d: hasLoc ? hav(r.lat, r.lng, pt[0], pt[1]) : Infinity,
              rank: isFresh ? (sameArea ? 0 : 1) : 2,
            });
          }
          cand.sort(function (a, b) {
            return a.rank - b.rank || a.d - b.d || (a.uid < b.uid ? -1 : 1);
          });
          return cand.slice(0, n || 3).map(function (r) {
            return r.uid;
          });
        }
        function pickNearest(riders, pt, excl) {
          var l = pickTop(riders, pt, excl, 1);
          return l.length ? l[0] : null;
        }
        function orderPt(o) {
          return typeof o.shopLat === "number" && typeof o.shopLng === "number"
            ? [o.shopLat, o.shopLng]
            : null;
        }

        /* ---------------------------------------------------------------------
   [31] الخرايط
   تحميل Leaflet وMapLibre لما نحتاجهم بس.
   --------------------------------------------------------------------- */

        var leafP = null;
        function loadLeaflet() {
          if (window.L && window.L.map) return Promise.resolve();
          if (leafP) return leafP;
          leafP = new Promise(function (res, rej) {
            /* v93: try a local copy first, then two CDNs, each with its own
               timeout, so a blocked or slow CDN cannot leave the map blank. */
            var SOURCES = [
              { js: "vendor/leaflet/leaflet.js", css: "vendor/leaflet/leaflet.css" },
              {
                js: "https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js",
                css: "https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css",
                sriJs: "sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=",
                sriCss: "sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=",
              },
              {
                js: "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js",
                css: "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css",
                sriJs: "sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=",
                sriCss: "sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=",
              },
            ];
            var idx = 0;
            function addCss(s) {
              var c = document.createElement("link");
              c.rel = "stylesheet";
              c.href = s.css;
              if (s.sriCss) {
                c.integrity = s.sriCss;
                c.crossOrigin = "";
              }
              document.head.appendChild(c);
            }
            function maplibreThenDone() {
              var css = document.createElement("link");
              css.rel = "stylesheet";
              css.href = "https://unpkg.com/maplibre-gl@5.6.1/dist/maplibre-gl.css";
              css.integrity =
                "sha384-Nq6PQ+9vJPvw7U/VfDELyrWoGQMsy0gi6QShhaSrGzkpF5KkM40csg2leky+YMTd";
              css.crossOrigin = "";
              document.head.appendChild(css);
              var libs = [
                [
                  "https://unpkg.com/maplibre-gl@5.6.1/dist/maplibre-gl.js",
                  "sha384-/L1njH4bbgNt9Uk3HwJ272N9fxJzRBQCxhtwGkZiqgl+Nxpq2ETUNZhNMNV1RgyW",
                ],
                [
                  "https://unpkg.com/@maplibre/maplibre-gl-leaflet@0.1.4/leaflet-maplibre-gl.js",
                  "sha384-tXYNKOHx4T02jMP7YYCtBxPIv1B5gaA5mcVPBzqMp6d7VzWzxJgI2aWF/nJLrQdS",
                ],
              ];
              var done = false;
              function finish() {
                if (done) return;
                done = true;
                res();
              }
              /* maplibre only makes the tiles prettier; the raster layer is the
                 real fallback, so a slow CDN here must never block the map. */
              var guard = setTimeout(finish, 9000);
              function next(i) {
                if (i === libs.length) {
                  clearTimeout(guard);
                  if (window.maplibregl && maplibregl.getRTLTextPluginStatus() === "unavailable") {
                    fetch(
                      "https://unpkg.com/@mapbox/mapbox-gl-rtl-text@0.3.0/dist/mapbox-gl-rtl-text.js",
                      {
                        integrity:
                          "sha384-gHAz8LjU4G81gHzalWNF5uIP0VHZYTwqHrYDKIHbc2L4IFafxWBVWR0/I9NIaHuj",
                      },
                    )
                      .then(function (r) {
                        if (!r.ok) throw new Error("RTL unavailable");
                        return r.blob();
                      })
                      .then(function (blob) {
                        return maplibregl.setRTLTextPlugin(URL.createObjectURL(blob), false);
                      })
                      .then(finish)
                      .catch(function () {
                        window.mwRtlFailed = true;
                        finish();
                      });
                  } else finish();
                  return;
                }
                var x = document.createElement("script");
                x.src = libs[i][0];
                x.integrity = libs[i][1];
                x.crossOrigin = "";
                x.onload = function () {
                  next(i + 1);
                };
                x.onerror = function () {
                  clearTimeout(guard);
                  finish();
                };
                document.head.appendChild(x);
              }
              next(0);
            }
            function tryNext() {
              if (idx >= SOURCES.length) {
                leafP = null;
                rej(new Error("Map could not load"));
                return;
              }
              var s = SOURCES[idx++];
              var settled = false;
              var timer = setTimeout(function () {
                if (settled) return;
                settled = true;
                tryNext();
              }, 7000);
              var j = document.createElement("script");
              j.src = s.js;
              j.async = true;
              if (s.sriJs) {
                j.integrity = s.sriJs;
                j.crossOrigin = "";
              }
              j.onload = function () {
                if (settled) return;
                settled = true;
                clearTimeout(timer);
                if (!(window.L && window.L.map)) {
                  tryNext();
                  return;
                }
                addCss(s);
                maplibreThenDone();
              };
              j.onerror = function () {
                if (settled) return;
                settled = true;
                clearTimeout(timer);
                tryNext();
              };
              document.head.appendChild(j);
            }
            tryNext();
          });
          return leafP;
        }
        function mapTiles(m) {
          var raster = L.tileLayer("https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png", {
            subdomains: "abc",
            maxNativeZoom: 17,
            maxZoom: 19,
            attribution:
              '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>, SRTM | <a href="https://opentopomap.org/">OpenTopoMap</a> (<a href="https://creativecommons.org/licenses/by-sa/3.0/">CC-BY-SA</a>)',
          }).addTo(m);
          var tileFails = 0,
            tileSwapped = false;
          raster.on("tileerror", function () {
            tileFails++;
            if (tileFails === 3 && !tileSwapped) {
              tileSwapped = true;
              raster.setUrl("https://tile.openstreetmap.org/{z}/{x}/{y}.png");
            }
          });
          var vector = null,
            ready = false,
            timer = null;
          function fallback() {
            if (timer) clearTimeout(timer);
            if (vector && m.hasLayer(vector)) m.removeLayer(vector);
            if (!m.hasLayer(raster)) raster.addTo(m);
          }
          try {
            if (!L.maplibreGL || !window.maplibregl) return;
            vector = L.maplibreGL({
              style: "https://tiles.openfreemap.org/styles/positron",
              interactive: false,
            }).addTo(m);
            var gl = vector.getMaplibreMap();
            gl.once("styledata", function () {
              if (!window.mwRtlFailed) return;
              var style = gl.getStyle();
              (style.layers || []).forEach(function (layer) {
                if (layer.type === "symbol" && layer.layout && layer.layout["text-field"])
                  gl.setLayoutProperty(layer.id, "text-field", [
                    "coalesce",
                    ["get", "name:en"],
                    ["get", "name:latin"],
                    "",
                  ]);
              });
            });
            timer = setTimeout(function () {
              if (!ready) fallback();
            }, 10000);
            gl.once("idle", function () {
              if (!m.hasLayer(vector)) return;
              ready = true;
              clearTimeout(timer);
              m.removeLayer(raster);
            });
            gl.on("error", fallback);
            gl.getCanvas().addEventListener("webglcontextlost", function () {
              fallback();
            });
          } catch (e) {
            fallback();
          }
        }
        function ico(kind) {
          var paths = {
            rider:
              '<circle cx="6" cy="18" r="3"/><circle cx="20" cy="18" r="3"/><path d="M6 18l4-8h5l5 8M8 14h9M15 10l-2-5h4M8 7h4"/>',
            customer:
              '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
            shop: '<path d="M4 11v10h16V11M3 5h18l1 6c-2 2-4 2-5 0-1 2-3 2-5 0-1 2-3 2-5 0-1 2-3 2-5 0L3 5ZM9 21v-7h6v7"/>',
          };
          return L.divIcon({
            html:
              '<span class="mw-marker ' +
              kind +
              '"><svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
              paths[kind] +
              "</svg></span>",
            className: "mwico",
            iconSize: [40, 40],
            iconAnchor: [20, 20],
          });
        }
        function pic(file, max) {
          return new Promise(function (res, rej) {
            var r = new FileReader();
            r.onerror = function () {
              rej(new Error("Could not read the photo."));
            };
            r.onload = function () {
              var im = new Image();
              im.onerror = function () {
                rej(new Error("Could not read the photo."));
              };
              im.onload = function () {
                var k = Math.min(1, max / Math.max(im.width, im.height)),
                  c = document.createElement("canvas");
                c.width = Math.round(im.width * k);
                c.height = Math.round(im.height * k);
                c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
                var data = c.toDataURL("image/jpeg", 0.65);
                if (data.length > 350000) {
                  var c2 = document.createElement("canvas"),
                    k2 = Math.sqrt(300000 / data.length);
                  c2.width = Math.max(1, Math.round(c.width * k2));
                  c2.height = Math.max(1, Math.round(c.height * k2));
                  c2.getContext("2d").drawImage(c, 0, 0, c2.width, c2.height);
                  data = c2.toDataURL("image/jpeg", 0.55);
                }
                if (data.length > 400000) {
                  rej(new Error("Photo is too large. Choose a smaller photo."));
                  return;
                }
                res(data);
              };
              im.src = r.result;
            };
            r.readAsDataURL(file);
          });
        }
        /* checkout: pin on the map + automatic fare */

        /* ---------------------------------------------------------------------
   [32] عنوان التوصيل
   دبوس الخريطة أو كتابة العنوان، وحساب السعر.
   --------------------------------------------------------------------- */

        var CK = {
          lat: null,
          lng: null,
          km: 0,
          est: false,
          fare: null,
          map: null,
          mk: null,
          seq: 0,
          rev: 0,
          mode: "quote",
        };
        /* v4: the shop point comes from the shop record (shops-data.js). No generated pins. */
        function ckShop() {
          var n = (CART[0] && CART[0].shop) || "";
          var c = MWD.cur(),
            p = shopPt(n);
          return { name: n, pt: p || [c.lat, c.lon], exact: !!p, real: !!p };
        }
        function quoteMode() {
          CK.rev++;
          $("dErr").textContent = "";
          CK.mode = "quote";
          $("dText").setAttribute("aria-pressed", "true");
          $("dPin").setAttribute("aria-pressed", "false");
          $("dPinHelp").style.display = "none";
          $("dMap").style.display = "";
          CK.seq++;
          CK.fare = null;
          CK.lat = CK.lng = null;
          if (CK.mk) CK.mk.setOpacity(0);
          $("dFare").textContent =
            "App fee: 15 EGP · Delivery price pending. The rider sets the delivery price.";
          if ($("dNote")) $("dNote").textContent = supNote();
          $("dGo").textContent = "Place order";
        }
        function calcFare() {
          if (CK.mode === "quote") return;
          var sh = ckShop(),
            q = ++CK.seq;
          CK.fare = null;
          $("dFare").textContent = "App fee: 15 EGP · Calculating delivery price...";
          distKm(sh.pt[0], sh.pt[1], CK.lat, CK.lng).then(function (r) {
            if (q !== CK.seq) return;
            
            if (!/^Location found/.test($("dErr").textContent)) $("dErr").textContent = "";
            CK.km = r.km;
            CK.est = r.est || !sh.real;
            CK.fare = Math.max(FARE_MIN, Math.round(FARE_KM * r.km));
            var tt = cartTotal() + CK.fare + APP_FEE;
            $("dFare").textContent =
              "Delivery: " +
              CK.fare +
              " EGP (" +
              r.km.toFixed(1) +
              " km" +
              (CK.est ? ", estimate" : "") +
              ") · App fee: " +
              APP_FEE +
              " EGP · Total: " +
              tt +
              " EGP";
            $("dGo").textContent = "Place order (" + tt + " EGP)";
            if ($("dNote")) $("dNote").textContent = supNote();
          });
        }
        function setPin(lat, lng, drag) {
          CK.mode = "distance";
          $("dText").setAttribute("aria-pressed", "false");
          $("dPin").setAttribute("aria-pressed", "true");
          $("dPinHelp").style.display = "";
          if ($("dMap").style.display === "none") {
            $("dMap").style.display = "";
            if (CK.map)
              setTimeout(function () {
                CK.map.invalidateSize();
              }, 60);
          }
          CK.lat = lat;
          CK.lng = lng;
          CK.mk.setLatLng([lat, lng]);
          CK.mk.setOpacity(1);
          if (!drag) CK.map.setView([lat, lng], 16);
          calcFare();
        }
        var locBusy = false;
        function useLoc(auto) {
          if (locBusy) return;
          var rev = ++CK.rev;
          locBusy = true;
          CK.lat = CK.lng = null;
          CK.fare = null;
          CK.seq++;
          if (CK.mk) CK.mk.setOpacity(0);
          $("dFare").textContent = "App fee: 15 EGP · Set your location to see the delivery price.";
          $("dLoc").disabled = true;
          $("dErr").textContent = "Finding your location...";
          getLoc()
            .then(function (l) {
              if (rev !== CK.rev) return;
              if (l) {
                setPin(l[0], l[1]);
                $("dErr").textContent = "Location found. Check the pin and drag it to your door.";
              }
            })
            .catch(function (err) {
              if (rev !== CK.rev) return;
              $("dErr").textContent =
                err && err.code === 1
                  ? "Location blocked. Allow location in your browser settings, or type your address and use Find on map."
                  : err && err.code === 4
                    ? "Location is too approximate. Type your address and use Find on map, then drag the pin."
                    : err && err.code === 3
                      ? "Location timed out. Type your address and use Find on map, or try again."
                      : "Your device could not find its location. Type your address and use Find on map, then drag the pin.";
              requestAnimationFrame(function () {
                $("dErr").scrollIntoView({ block: "nearest" });
              });
            })
            .finally(function () {
              locBusy = false;
              $("dLoc").disabled = false;
            });
        }
        var geoBusy = false,
          geoLast = 0,
          geoCache = {};
        function findOnMap() {
          var q = $("dAddr").value.trim();
          if (q.length < 3) {
            $("dErr").textContent = "Type your address first.";
            return;
          }
          if (geoBusy || Date.now() - geoLast < 1500) return;
          var c = MWD.cur(),
            key = c.id + "|" + q,
            rev = ++CK.rev;
          $("dErr").textContent = "";
          if (geoCache[key]) {
            setPin(geoCache[key][0], geoCache[key][1]);
            return;
          }
          geoBusy = true;
          geoLast = Date.now();
          $("dFind").disabled = true;
          var ctrl = new AbortController(),
            timer = setTimeout(function () {
              ctrl.abort();
            }, 8000);
          // Keep the user's Arabic or English query intact. Bias spatially, not by appending a second district name.
          var url =
            "https://photon.komoot.io/api/?q=" +
            encodeURIComponent(q) +
            "&limit=8&lat=" +
            c.lat +
            "&lon=" +
            c.lon +
            "&zoom=12&location_bias_scale=0.2";
          fetch(url, { signal: ctrl.signal, cache: "no-store", headers: { "Accept-Language": "ar" } })
            .then(function (r) {
              if (!r.ok) throw new Error("Search unavailable");
              return r.json();
            })
            .then(function (j) {
              if (rev !== CK.rev) return;
              var fs = (j.features || []).filter(function (f) {
                return (
                  f.geometry &&
                  f.geometry.type === "Point" &&
                  f.properties &&
                  String(f.properties.countrycode).toUpperCase() === "EG"
                );
              });
              if (rev !== CK.rev) return;
              if (fs.length) {
                var xy = fs[0].geometry.coordinates;
                geoCache[key] = [xy[1], xy[0]];
                setPin(xy[1], xy[0]);
              } else $("dErr").textContent = "Place not found. Tap the map to place the pin.";
            })
            .catch(function () {
              $("dErr").textContent = "Search is unavailable. Tap the map to place the pin.";
            })
            .finally(function () {
              clearTimeout(timer);
              geoBusy = false;
              $("dFind").disabled = false;
            });
        }
        /* v93: search box on the map. Typing shows live results; picking one
           drops the pin through setPin(), so the price updates the same way a
           tap on the map does. */
        var msTimer = null,
          msRev = 0;
        function ensureMapSearch() {
          /* v93: only two delivery buttons stay. */
          var ph = $("dPinHelp");
          if (ph) ph.style.setProperty("display", "none", "important");
          var m = $("dMap");
          if (!m || $("dMapSearch")) return;
          var wrap = document.createElement("div");
          wrap.id = "dMapSearch";
          wrap.style.cssText = "position:relative;margin:6px 0 0";
          var inp = document.createElement("input");
          inp.id = "dMapQ";
          inp.type = "text";
          inp.autocomplete = "off";
          inp.placeholder = isAr() ? "ابحث عن مكان أو عنوان…" : "Search a place or address…";
          inp.setAttribute("aria-label", isAr() ? "ابحث عن مكان أو عنوان" : "Search a place or address");
          var list = document.createElement("div");
          list.id = "dMapRes";
          list.style.cssText =
            "position:absolute;left:0;right:0;top:100%;z-index:900;background:#fff;border:1px solid #bfe9e4;border-radius:12px;box-shadow:0 8px 22px rgba(6,101,95,.16);overflow:hidden;display:none";
          wrap.appendChild(inp);
          wrap.appendChild(list);
          m.parentNode.insertBefore(wrap, m);
          inp.oninput = function () {
            var q = inp.value.trim();
            if (msTimer) clearTimeout(msTimer);
            if (q.length < 3) {
              list.style.display = "none";
              return;
            }
            msTimer = setTimeout(function () {
              searchPlaces(q);
            }, 350);
          };
          inp.onkeydown = function (e) {
            if (e.key === "Escape") {
              list.style.display = "none";
              return;
            }
            if (e.key !== "Enter") return;
            e.preventDefault();
            var first = list.querySelector("[data-lat]");
            if (first) first.click();
          };
          document.addEventListener("click", function (e) {
            if (!wrap.contains(e.target)) list.style.display = "none";
          });
        }
        function searchPlaces(q) {
          var c = MWD.cur(),
            rev = ++msRev,
            list = $("dMapRes");
          if (!list) return;
          var ctrl = new AbortController(),
            timer = setTimeout(function () {
              ctrl.abort();
            }, 8000);
          var url =
            "https://photon.komoot.io/api/?q=" +
            encodeURIComponent(q) +
            "&limit=10&lat=" +
            c.lat +
            "&lon=" +
            c.lon +
            "&zoom=12&location_bias_scale=0.2";
          function fromNominatim() {
            var nurl =
              "https://nominatim.openstreetmap.org/search?format=json&limit=6&countrycodes=eg&accept-language=ar&q=" +
              encodeURIComponent(q);
            return fetch(nurl, { signal: ctrl.signal, headers: { Accept: "application/json" } })
              .then(function (r) {
                if (!r.ok) throw new Error("nominatim");
                return r.json();
              })
              .then(function (arr) {
                return (arr || []).map(function (x) {
                  return {
                    lat: Number(x.lat),
                    lon: Number(x.lon),
                    label: String(x.display_name || "").split(",").slice(0, 3).join(" · "),
                  };
                });
              });
          }
          function render(items) {
            list.innerHTML = "";
            if (!items.length) {
              list.style.display = "none";
              return;
            }
            items.slice(0, 6).forEach(function (it) {
              var row = document.createElement("button");
              row.type = "button";
              row.setAttribute("data-lat", it.lat);
              row.setAttribute("data-lng", it.lon);
              row.style.cssText =
                "display:block;width:100%;text-align:start;background:none;border:0;border-bottom:1px solid #eef6f4;padding:10px 12px;font:inherit;font-size:13px;color:#0c4a44;cursor:pointer";
              row.textContent = "";
              var sp = document.createElement("span");
              sp.textContent = it.label;
              sp.style.display = "block";
              row.appendChild(sp);
              if (it.sub) {
                var sp2 = document.createElement("span");
                sp2.textContent = it.sub;
                sp2.style.display = "block";
                sp2.style.fontSize = "11px";
                sp2.style.color = "#6b8f8a";
                row.appendChild(sp2);
              }
              row.onclick = function () {
                list.style.display = "none";
                var q2 = $("dMapQ");
                if (q2) q2.value = it.label;
                var ad = $("dAddr");
                if (ad && !ad.value.trim()) ad.value = it.label;
                setPin(it.lat, it.lon);
              };
              list.appendChild(row);
            });
            list.style.display = "";
          }
          fetch(url, { signal: ctrl.signal, cache: "no-store", headers: { "Accept-Language": "ar" } })
            .then(function (r) {
              if (!r.ok) throw new Error("search");
              return r.json();
            })
            .then(function (j) {
              if (rev !== msRev) return;
              var fs = (j.features || []).filter(function (f) {
                return f.geometry && f.geometry.type === "Point" && f.properties;
              });
              var eg = fs.filter(function (f) {
                return String(f.properties.countrycode).toUpperCase() === "EG";
              });
              var use = eg.length ? eg : fs;
              var items = use.map(function (f) {
                var p = f.properties || {},
                  xy = f.geometry.coordinates,
                  bits = [p.name, p.street, p.city || p.district || p.county, p.state].filter(function (x, i, a) {
                    return x && a.indexOf(x) === i;
                  });
                var lbl = bits.join(" · ") || p.name || "—";
                var en = p["name:en"] || "";
                return { lat: xy[1], lon: xy[0], label: lbl, sub: en && lbl.indexOf(en) < 0 ? en : "" };
              });
              if (items.length) {
                render(items);
                return null;
              }
              return fromNominatim().then(function (arr) {
                if (rev !== msRev) return;
                render(arr);
              });
            })
            .catch(function () {
              if (rev !== msRev) return;
              fromNominatim()
                .then(function (arr) {
                  if (rev !== msRev) return;
                  render(arr);
                })
                .catch(function () {
                  list.style.display = "none";
                });
            })
            .finally(function () {
              clearTimeout(timer);
            });
        }
        /* v93: when the map library cannot be loaded, offer a retry instead of
           leaving an empty white box. */
        function showMapRetry() {
          var box = $("dMap");
          if (!box || $("dRetryWrap")) return;
          var w = document.createElement("div");
          w.className = "seg";
          w.id = "dRetryWrap";
          w.innerHTML = '<button type="button" id="dRetry">إعادة المحاولة</button>';
          box.parentNode.insertBefore(w, box.nextSibling);
          $("dRetry").onclick = function () {
            try {
              $("dErr").textContent = "";
              w.parentNode.removeChild(w);
              leafP = null;
              if (CK.map) {
                try {
                  CK.map.remove();
                } catch (e) {}
                CK.map = null;
              }
            } catch (e) {}
            ckOpen();
          };
        }
        function ckOpen() {
          ensureMapSearch();
          quoteMode();
          CK.mode = "quote";
          CK.lat = CK.lng = null;
          CK.fare = null;
          CK.seq++;
          $("dFare").textContent = "App fee: 15 EGP · Set your location to see the delivery price.";
          $("dGo").textContent = "Place order";
          /* v67: every checkout open starts from a clean button, so a second order works without a refresh. */
          $("dGo").disabled = false;
          loadLeaflet()
            .then(function () {
              var c = MWD.cur();
              if (!CK.map) {
                CK.map = L.map("dMap").setView([c.lat, c.lon], 13);
                mapTiles(CK.map);
                CK.mk = L.marker([c.lat, c.lon], { draggable: true, icon: ico("customer") }).addTo(
                  CK.map,
                );
                CK.mk.on("dragend", function () {
                  var p = CK.mk.getLatLng();
                  setPin(p.lat, p.lng, true);
                });
                CK.map.on("click", function (e) {
                  setPin(e.latlng.lat, e.latlng.lng, true);
                });
              } else CK.map.setView([c.lat, c.lon], 13);
              CK.mk.setOpacity(0);
              setTimeout(function () {
                CK.map.invalidateSize();
              }, 250);
              // Do not prompt again on every checkout open. Auto-use only an existing grant.
              // Preserve the mode selected while the map libraries were loading.
            })
            .catch(function () {
              $("dErr").textContent = "Map could not load. Check your internet.";
              showMapRetry();
            });
        }
        /* rider location is captured on rider taps only (go online, panel open, accept, status steps). No continuous tracking. */
        var ridSt = null;
        /* one-shot GPS fix attached to an order event (accept / status tap), so the customer map gets real checkpoints even when the panel is not kept open */
        function geoTag(oid) {
          if (!navigator.geolocation) return;
          try {
            navigator.geolocation.getCurrentPosition(
              function (p) {
                var a = p.coords.latitude,
                  b = p.coords.longitude;
                if (B.setLoc) B.setLoc(a, b).catch(function () {});
                if (oid && B.setOrderLoc) B.setOrderLoc(oid, a, b).catch(function () {});
              },
              function () {},
              { enableHighAccuracy: true, timeout: 8000, maximumAge: 15000 },
            );
          } catch (e) {}
        }
        /* ---------------------------------------------------------------------
   [v4] تتبع موقع المندوب — تلقائي ومستمر وهو أونلاين
   watchPosition شغال طول ما هو في صفحة المندوب، والكتابة بتحصل كل 45 ثانية
   أو أول ما يتحرك أكتر من 150 متر، وفيه كمان سؤال كل 45 ثانية كشبكة أمان.
   للخلفية بعدين في تطبيق أندرويد: المصدر معزول في provider والتطبيق يقدر
   يستبدله بـ GPS أصلي من غير ما نلمس باقي الكود:
     window.__mwTrack.setProvider(function (onFix) { ...; return function stop(){}; });
   --------------------------------------------------------------------- */
        var TRACK = (function () {
          var MIN_MS = 45000,
            MIN_MOVE_M = 150;
          var lastAt = 0,
            lastLat = null,
            lastLng = null,
            stopWatch = null,
            tick = null,
            provider = null,
            running = false;
          function activeOrder() {
            try {
              if (ridSt && ridSt.active && ridSt.active.length) return ridSt.active[0].id;
            } catch (e) {}
            return null;
          }
          function push(lat, lng) {
            var now = Date.now();
            var moved = lastLat == null ? 1e9 : hav(lastLat, lastLng, lat, lng) * 1000;
            if (now - lastAt < MIN_MS && moved < MIN_MOVE_M) return false;
            lastAt = now;
            lastLat = lat;
            lastLng = lng;
            if (B && B.setLoc) B.setLoc(lat, lng).catch(function () {});
            var oid = activeOrder();
            if (oid && B && B.setOrderLoc) B.setOrderLoc(oid, lat, lng).catch(function () {});
            return true;
          }
          function onFix(p) {
            var c = p && p.coords ? p.coords : p;
            if (!c || typeof c.latitude !== "number" || typeof c.longitude !== "number") return;
            push(c.latitude, c.longitude);
          }
          function browserProvider(cb) {
            if (!navigator.geolocation) return null;
            var id = navigator.geolocation.watchPosition(cb, function () {}, {
              enableHighAccuracy: true,
              maximumAge: 15000,
              timeout: 20000,
            });
            return function () {
              try {
                navigator.geolocation.clearWatch(id);
              } catch (e) {}
            };
          }
          function poll() {
            if (!running || document.hidden || provider) return;
            if (!navigator.geolocation) return;
            navigator.geolocation.getCurrentPosition(onFix, function () {}, {
              enableHighAccuracy: true,
              maximumAge: 15000,
              timeout: 20000,
            });
          }
          function start() {
            if (running) return;
            if (!(ME && ME.role === "rider" && ME.approved)) return;
            running = true;
            stopWatch = (provider || browserProvider)(onFix) || null;
            tick = setInterval(poll, MIN_MS);
            poll();
          }
          function stop() {
            running = false;
            if (stopWatch) {
              try {
                stopWatch();
              } catch (e) {}
              stopWatch = null;
            }
            if (tick) {
              clearInterval(tick);
              tick = null;
            }
          }
          function setProvider(fn) {
            provider = typeof fn === "function" ? fn : null;
            if (running) {
              stop();
              start();
            }
          }
          function state() {
            return {
              running: running,
              lastAt: lastAt,
              lat: lastLat,
              lng: lastLng,
              source: provider ? "custom" : "browser",
              intervalMs: MIN_MS,
            };
          }
          window.addEventListener("hashchange", function () {
            if (location.hash === "#/rider") start();
            else stop();
          });
          window.addEventListener("pagehide", stop);
          return { start: start, stop: stop, once: poll, setProvider: setProvider, state: state };
        })();
        window.__mwTrack = TRACK;
        /* keep the screen awake while the rider panel is open and online */
        var mwWake = null;
        function wakeLock(on) {
          if (!("wakeLock" in navigator)) return;
          if (on && ME && ME.role === "rider" && ME.online) {
            if (mwWake) return;
            navigator.wakeLock
              .request("screen")
              .then(function (l) {
                mwWake = l;
                l.addEventListener("release", function () {
                  mwWake = null;
                });
              })
              .catch(function () {});
          } else if (!on && mwWake) {
            try {
              mwWake.release();
            } catch (e) {}
            mwWake = null;
          }
        }
        document.addEventListener("visibilitychange", function () {
          if (!document.hidden) wakeLock(true);
        });

        /* customer live map */
        var oMaps = {};

        /* ---------------------------------------------------------------------
   [33] المندوب على الخريطة
   تحريك علامة المندوب على الخريطة.
   --------------------------------------------------------------------- */

        function glide(mk, to) {
          var f = mk.getLatLng(),
            t0 = Date.now();
          (function st() {
            var k = Math.min(1, (Date.now() - t0) / 1500);
            mk.setLatLng([f.lat + (to[0] - f.lat) * k, f.lng + (to[1] - f.lng) * k]);
            if (k < 1) requestAnimationFrame(st);
          })();
        }
        function updMap(m, o) {
          var rp = [o.riderLat, o.riderLng],
            cp = [o.lat, o.lng];
          if (!m.rider) {
            m.rider = L.marker(rp, { icon: ico("rider") }).addTo(m.map);
            m.dest = L.marker(cp, { icon: ico("customer") }).addTo(m.map);
            if (o.shopExact)
              m.shop = L.marker([o.shopLat, o.shopLng], { icon: ico("shop") }).addTo(m.map);
            m.map.fitBounds(
              L.latLngBounds(o.shopExact ? [rp, cp, [o.shopLat, o.shopLng]] : [rp, cp]),
              {
                padding: [38, 38],
                maxZoom: 17,
              },
            );
          } else glide(m.rider, rp);
          var tgt = o.status === "accepted" && o.shopExact ? [o.shopLat, o.shopLng] : cp;
          if (Date.now() - (m.rt || 0) > 25000) {
            m.rt = Date.now();
            fetch(
              "https://router.project-osrm.org/route/v1/driving/" +
                rp[1] +
                "," +
                rp[0] +
                ";" +
                tgt[1] +
                "," +
                tgt[0] +
                "?overview=full&geometries=geojson",
            )
              .then(function (r) {
                return r.json();
              })
              .then(function (j) {
                if (!(j && j.code === "Ok" && j.routes && j.routes[0])) return;
                var r = j.routes[0],
                  ll = r.geometry.coordinates.map(function (c) {
                    return [c[1], c[0]];
                  });
                if (m.line) {
                  m.line.setLatLngs(ll);
                  m.casing.setLatLngs(ll);
                } else {
                  m.casing = L.polyline(ll, {
                    color: "#ffffff",
                    weight: 9,
                    opacity: 0.95,
                    lineCap: "round",
                    lineJoin: "round",
                  }).addTo(m.map);
                  m.line = L.polyline(ll, {
                    color: "#0a8f86",
                    weight: 5,
                    opacity: 1,
                    lineCap: "round",
                    lineJoin: "round",
                  }).addTo(m.map);
                }
                var mins = Math.max(1, Math.round(r.duration / 60)) + " min";
                if (m.rider.getTooltip()) m.rider.setTooltipContent(mins);
                else
                  m.rider.bindTooltip(mins, {
                    permanent: true,
                    direction: "top",
                    offset: [0, -24],
                    className: "mw-eta",
                  });
              })
              .catch(function () {});
          }
        }
        function mountMaps(os) {
          var box = $("ordList");
          if (!box) return;
          os.forEach(function (o) {
            var ph = box.querySelector('.omap[data-oid="' + o.id + '"]');
            if (!ph) return;
            loadLeaflet()
              .then(function () {
                var m = oMaps[o.id];
                if (!m) {
                  var el = document.createElement("div");
                  el.style.cssText = "height:100%;width:100%;border-radius:18px";
                  ph.appendChild(el);
                  m = { el: el, map: L.map(el).setView([o.lat, o.lng], 15) };
                  mapTiles(m.map);
                  oMaps[o.id] = m;
                } else {
                  ph.appendChild(m.el);
                  m.map.invalidateSize();
                }
                updMap(m, o);
              })
              .catch(function () {});
          });
        }
        function tel(p) {
          return (
            '<a style="color:#0a8f86;font-weight:bold" href="tel:' +
            esc(String(p || "").replace(/[^0-9+]/g, "")) +
            '">' +
            esc(p || "") +
            "</a>"
          );
        }
        function mapLink(o) {
          var u =
            typeof o.lat === "number" && typeof o.lng === "number"
              ? "https://www.google.com/maps?q=" + o.lat + "," + o.lng
              : "https://www.google.com/maps/search/?api=1&query=" +
                encodeURIComponent((o.address || "") + " " + (o.district || ""));
          return (
            '<a style="color:#0a8f86;font-weight:bold" href="' +
            u +
            '" target="_blank" rel="noopener">📍 Open location</a>'
          );
        }
        function getLoc() {
          return new Promise(function (res, rej) {
            if (!window.isSecureContext || !navigator.geolocation) {
              rej({ code: 2 });
              return;
            }
            var done = false,
              timer = setTimeout(function () {
                finish(null, { code: 3 });
              }, 20000);
            function finish(v, e) {
              if (done) return;
              done = true;
              clearTimeout(timer);
              if (e) rej(e);
              else res(v);
            }
            // Ask for a fresh precise fix. Never substitute a district center or cached/network guess.
            // One request per tap, no watch or retry loop. Keep waiting after the permission prompt.
            try {
              navigator.geolocation.getCurrentPosition(
                function (p) {
                  if (!Number.isFinite(p.coords.accuracy) || p.coords.accuracy > 1000) {
                    finish(null, { code: 4 });
                    return;
                  }
                  finish([p.coords.latitude, p.coords.longitude]);
                },
                function (e) {
                  finish(null, e);
                },
                { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 },
              );
            } catch (e) {
              finish(null, { code: 2 });
            }
          });
        }
        function place() {
          var ad = $("dAddr").value.trim(),
            ph = $("dPhone").value.trim(),
            t = cartTotal();
          if (!CART.length || !t) {
            $("dErr").textContent = isAr()
              ? "السلة فاضية. أضف منتج قبل تأكيد الطلب."
              : "Your cart is empty. Add an item before placing the order.";
            openM("addrm", false);
            openCart(false);
            return;
          }
          var pm = (document.querySelector("input[name=pm]:checked") || {}).value || "vcash";
          if (pm === "wallet") pm = "vcash";
          if (pm === "vcash") {
            var txnV = ((($("dVTxn") || {}).value || "") + "").trim();
            if (txnV.length < 6 || txnV.length > 40) {
              $("dErr").textContent = isAr()
                ? "اكتب رقم العملية."
                : "Enter the transfer number.";
              return;
            }
            if ((((($("dVFrom") || {}).value || "") + "").replace(/\D/g, "")).length < 10) {
              $("dErr").textContent = isAr()
                ? "اكتب رقم الموبايل اللي حوّلت منه."
                : "Enter the mobile number you sent from.";
              return;
            }
          }
          if (ad.length < 5) {
            $("dErr").textContent = "Enter your delivery address.";
            return;
          }
          if (ph.replace(/\D/g, "").length < 10) {
            $("dErr").textContent = "Enter a contact phone the rider can call.";
            return;
          }
          if (CK.mode === "distance" && CK.lat === null) {
            $("dErr").textContent =
              "Confirm your location: tap Use my location or Find on map, then move the pin to your door.";
            return;
          }
          if (CK.mode === "distance" && CK.fare === null) {
            $("dErr").textContent = "Wait for the delivery price to show, then try again.";
            return;
          }
          var quote = CK.mode === "quote",
            tt = t + (CK.fare || 0) + APP_FEE;
          if (!quote && pm === "wallet" && WALLET < tt) {
            refreshWallet();
            $("dErr").textContent =
              "Not enough wallet balance. Add " +
              (tt - WALLET) +
              " EGP in the Wallet tab or choose cash.";
            return;
          }
          localStorage.setItem("mw_addr", ad);
          localStorage.setItem("mw_ph", ph);
          $("dGo").disabled = true;
          var sh = ckShop();
          var items = CART.map(function (c) {
            return { name: c.name, shop: c.shop, qty: c.qty, price: c.price };
          });
          var order = {
            items: items,
            total: t,
            district: (window.MWD && MWD.cur().en) || "",
            address: ad,
            phone: ph,
            payMethod: pm,
            payStatus: "pending",
            paymentStatus: pm === "vcash" ? "pending" : "confirmed",
            pricingMode: quote ? "quote" : "distance",
            deliveryFee: quote ? null : FM(CK.fare),
            appFee: APP_FEE,
            distanceKm: Math.round(CK.km * 100) / 100,
            kmEstimate: !!CK.est,
            lat: CK.lat,
            lng: CK.lng,
            shopName: sh.name,
            shopLat: sh.pt[0],
            shopLng: sh.pt[1],
            shopExact: sh.exact,
            cashCollected: false,
          };
          if (pm === "vcash") {
            order.payTxn = (($("dVTxn") || {}).value || "").trim();
            order.paySender = (($("dVFrom") || {}).value || "").replace(/\D/g, "");
            order.payExtra = VCX;
            order.payAmount = vcTotal();
          }
          var charged = false;
          var placed = false;
          var pre =
            pm === "gateway"
              ? payWithGateway(order).then(function () {
                  order.payStatus = "paid";
                })
              : !quote && pm === "wallet"
                ? B.walletAdd(-tt).then(function (b) {
                    WALLET = b;
                    charged = true;
                    order.payStatus = "paid";
                  })
                : Promise.resolve();
          pre
            .then(function () {
              return withTimeout(B.createOrder(order), 20000, "timeout").catch(function (x) {
                if (charged) {
                  charged = false;
                  return B.walletAdd(tt).then(function (b) {
                    WALLET = b;
                    throw x;
                  });
                }
                throw x;
              });
            })
            .then(function (oid) {
              placed = true;
              if (pm === "vcash") {
                vcDraftClear();
                window.__mwNotify.notify({
                  kind: "paywait",
                  orderId: oid,
                  amount: order.payAmount != null ? order.payAmount : tt,
                  txn: order.payTxn || "",
                  sender: order.paySender || "",
                  at: Date.now(),
                });
              }
              
              drawCart();
              CART = [];
              drawCart();
              openM("addrm", false);
              openCart(false);
              burst(window.innerWidth / 2, window.innerHeight / 2, 26, [
                "#19d1c0",
                "#67e8f9",
                "#fde047",
                "#f28c1e",
                "#0a8f86",
              ]);
              toast2("Order placed! We are finding the nearest rider.");
              go("#/orders");
            })
            .catch(function (x) {
              var pc = (x && x.code) || "";
              $("dErr").textContent =
                pc === "timeout"
                  ? (isAr()
                      ? "الأوردر واخد وقت طويل. افتح صفحة «أوردراتي» واتأكد قبل ما تعيد المحاولة."
                      : "The order is taking too long. Open My Orders and check before trying again.")
                  : pc === "permission-denied"
                  ? "Could not place the order: no permission."
                  : pc === "unavailable" || pc === "deadline-exceeded"
                    ? "Could not place the order: connection problem."
                    : "Could not place the order. Try again.";
            })
            .then(function () {
              /* v67: always hand the button back (success or failure) so the next order can be placed. */
              var g = $("dGo");
              if (g) {
                g.disabled = false;
                g.textContent = "Place order";
              }
            });
        }
        /* ---------- wallet linked to the account ---------- */

        /* ---------------------------------------------------------------------
   [34] التهيئة والـ PWA
   تجهيز التطبيق على الموبايل.
   --------------------------------------------------------------------- */

        function refreshWallet() {
          if (!ME || ME.role !== "customer") {
            WALLET = 0;
            drawCart();
            return Promise.resolve();
          }
          return B.walletGet()
            .then(function (b) {
              WALLET = b;
              drawCart();
            })
            .catch(function () {});
        }
        topUp = function (n) {
          if (!ME) {
            openCart(false);
            openAuth("in");
            toast2("Sign in to use your wallet");
            return;
          }
          if (ME.role !== "customer") {
            toast2("Wallet is for customer accounts");
            return;
          }
          B.walletAdd(n)
            .then(function (b) {
              WALLET = b;
              drawCart();
              toast2("Added " + n + " EGP test money to your wallet");
            })
            .catch(function (x) {
              toast2("Could not update the wallet. Try again.");
            });
        };
        onAuthCbs.push(refreshWallet);
        /* ---------- hook pages ---------- */
        var _sp = showPage;
        showPage = function () {
          _sp();
          hook();
        };
        function hook() {
          if (isAdmin() && FB_ON) startVCBanner();
          else stopVCBanner();
          var h = decodeURIComponent(location.hash || "");
          if (h === "#/orders") renderOrders();
          else if (h === "#/admin") renderAdmin();
          else if (h === "#/rider") renderRider();
          else {
            if (unMy) {
              unMy();
              unMy = null;
            }
            if (unRid) {
              unRid();
              unRid = null;
            }
            if (unAdm) {
              unAdm();
              unAdm = null;
            }
          }
        }
        onAuthCbs.push(function () {
          renderHeader();
          hook();
        });
        /* v73: rebind the orders listener on every auth change, so signing in fills
           "My Orders" and "Track Order" without a refresh. */
        onAuthCbs.push(function () {
          if (location.hash === "#/orders" || location.hash === "#/track") renderOrders();
        });
        onAuthCbs.push(watchBadge);
        onAuthCbs.push(function () {
          if (ME && ME.district && window.MWD) MWD.fromProfile(ME.district);
        });
        /* ---------- wire UI ---------- */
        function wire() {
          $("authx").onclick = function () {
            openM("authm", false);
          };
          $("addrx").onclick = function () {
            openM("addrm", false);
          };
          $("aIn").onclick = function () {
            setMode("in");
          };
          $("aUp").onclick = function () {
            setMode("up");
          };
          $("rCus").onclick = function () {
            setRole("customer");
          };
          $("rRid").onclick = function () {
            setRole("rider");
          };
          $("aGo").onclick = submitAuth;
          $("aForgot").onclick = function (e) {
            e.preventDefault();
            forgotPass();
          };
          $("dGo").onclick = place;
          $("dAddr").oninput = function () {
            quoteMode();
          };
          $("dText").onclick = quoteMode;
          $("dPin").onclick = function () {
            CK.mode = "distance";
            $("dText").setAttribute("aria-pressed", "false");
            $("dPin").setAttribute("aria-pressed", "true");
            $("dPinHelp").style.display = "";
            $("dMap").style.display = "";
            $("dErr").textContent = "Choose a pin on the map to see the delivery price.";
            if (CK.map)
              setTimeout(function () {
                CK.map.invalidateSize();
              }, 80);
          };
          $("dLoc").onclick = function () {
            if (CK.map) useLoc(false);
          };
          $("dFind").onclick = function () {
            if (CK.map) findOnMap();
          };
          $("dAddr").onkeydown = function (e) {
            if (e.key === "Enter") {
              e.preventDefault();
              if (CK.map) findOnMap();
            }
          };
          $("aPass").addEventListener("keydown", function (e) {
            if (e.key === "Enter") submitAuth();
          });
          var b = sbtn();
          if (b)
            b.addEventListener("click", function (e) {
              e.preventDefault();
              if (ME) {
                B.signOut().then(function () {
                  ME = null;
                  fire();
                  toast2("Signed out");
                  go("#");
                });
              } else openAuth("in");
            });
          if (!FB_ON) {
            var m = $("authMode");
            m.style.display = "block";
            m.textContent =
              "Demo mode: accounts are saved only in this browser. Add Firebase keys to make them real.";
          }
        }
        /* ---------- PWA ---------- */
        function pwa() {
          try {
            var h = document.head;
            function meta(n, c) {
              var m = document.createElement("meta");
              m.name = n;
              m.content = c;
              h.appendChild(m);
            }
            meta("theme-color", "#0fb5a6");
            meta("mobile-web-app-capable", "yes");
            meta("apple-mobile-web-app-capable", "yes");
            meta("apple-mobile-web-app-title", "Mishwar");
            var lg = document.querySelector(".header .logo");
            function icon(sz) {
              var c = document.createElement("canvas");
              c.width = c.height = sz;
              var x = c.getContext("2d");
              var g = x.createLinearGradient(0, 0, sz, sz);
              g.addColorStop(0, "#0fb5a6");
              g.addColorStop(1, "#f28c1e");
              x.fillStyle = g;
              x.fillRect(0, 0, sz, sz);
              x.fillStyle = "#fff";
              x.beginPath();
              x.arc(sz / 2, sz / 2, sz * 0.4, 0, 7);
              x.fill();
              if (lg && lg.complete && lg.naturalWidth) {
                var r = Math.min((sz * 0.66) / lg.naturalWidth, (sz * 0.66) / lg.naturalHeight);
                var w = lg.naturalWidth * r,
                  hh = lg.naturalHeight * r;
                try {
                  x.drawImage(lg, (sz - w) / 2, (sz - hh) / 2, w, hh);
                } catch (e) {}
              }
              try {
                return c.toDataURL("image/png");
              } catch (e) {
                return "";
              }
            }
            function make() {
              var i192 = icon(192),
                i512 = icon(512);
              if (!i192) return;
              var l = document.createElement("link");
              l.rel = "apple-touch-icon";
              l.href = i192;
              h.appendChild(l);
              var mf = {
                name: "Mishwar Delivery",
                short_name: "Mishwar",
                start_url: location.href.split("#")[0],
                scope: location.href.split("#")[0].replace(/[^\/]*$/, ""),
                display: "standalone",
                background_color: "#e1f7f3",
                theme_color: "#0fb5a6",
                icons: [
                  { src: i192, sizes: "192x192", type: "image/png", purpose: "any" },
                  { src: i512, sizes: "512x512", type: "image/png", purpose: "any" },
                ],
              };
              var k = document.createElement("link");
              k.rel = "manifest";
              k.href = URL.createObjectURL(
                new Blob([JSON.stringify(mf)], { type: "application/manifest+json" }),
              );
              h.appendChild(k);
            }
            if (lg && !lg.complete) lg.addEventListener("load", make);
            else make();
            if ("serviceWorker" in navigator && location.protocol.indexOf("http") === 0)
              navigator.serviceWorker.register("sw.js").catch(function () {});
          } catch (e) {}
        }
        /* ---------- start ---------- */
        wire();
        pwa();
        if (FB_ON) {
          B = Fire;
          Fire.init().catch(function (e) {
            toast2(e.message);
          });
        } else {
          B = Demo;
          Demo.init();
          fire();
        }
        hook();
        window.mishwarAuth = openAuth;
      /* users-doc fix: if the auth account exists but users/{uid} is missing, create it */
      (function () {
        var F = Fire;
        if (!F || !F.loadUser) return;
        var orig = F.loadUser;
        F.loadUser = function (id) {
          return Promise.resolve()
            .then(function () {
              return orig.call(F, id);
            })
            .catch(function () {
              return null;
            })
            .then(function (r) {
              if (ME && ME.uid === id) return r;
              var u = F.auth && F.auth.currentUser;
              if (!u || u.uid !== id || !F.db) return r;
              return F.db
                .doc("riders/" + id)
                .get()
                .catch(function () {
                  return null;
                })
                .then(function (rd) {
                  var ok = rd && rd.exists,
                    d = ok ? rd.data() : {};
                  return F.db.doc("users/" + id).set({
                    name: d.name || u.displayName || (u.email || "").split("@")[0],
                    phone: d.phone || "",
                    email: u.email || "",
                    role: ok ? "rider" : "customer",
                    district: "",
                  });
                })
                .then(function () {
                  return orig.call(F, id);
                })
                .catch(function () {
                  return r;
                });
            });
        };
        try {
          if (F.auth && F.auth.currentUser) F.loadUser(F.auth.currentUser.uid);
        } catch (e) {}
      })();
      })();

      (function () {
        var w = document.getElementById("wipe");
        var l = document.querySelectorAll(".fx2 .fl");
        for (var i = 0; i < l.length; i++) {
          if (i % 2 === 1 && i > 3) l[i].style.display = "none";
        }
      })();
      /* ================= ARABIC / ENGLISH (RTL) ================= */
      (function () {
        /* ---------------------------------------------------------------------
   [35] العربي والإنجليزي
   قاموس الترجمة والتبديل بين اللغتين.
   --------------------------------------------------------------------- */

        var AR = {
          "Wallet": "المحفظة",
          "Accepted": "تم القبول",
          "Arrived": "وصل",
"Notifications on": "الإشعارات مفعّلة على الجهاز ده",
"This browser does not support notifications": "المتصفح ده مش بيدعم الإشعارات",
"Notifications are blocked in the browser settings": "الإشعارات مقفولة من إعدادات المتصفح. افتح إعدادات الموقع في المتصفح واسمح بالإشعارات، وبعدين دوس تاني",
"Notifications off": "الإشعارات مش مفعّلة",
"Enable notifications": "فعّل الإشعارات",
"Open orders": "أوردرات مفتوحة",
"No open orders.": "مفيش أوردرات مفتوحة.",
"Delivery fee": "رسوم التوصيل",
"Rider:": "المندوب:",
"· Sent from:": "· المحوّل من:",
"Cancel this order?": "تلغي الأوردر ده؟",
"Order canceled": "الأوردر اتلغى",
"Could not cancel the order": "مش قادر ألغي الأوردر",
"Could not update:": "مش قادر أحدّث:",
"The panel is taking too long to load. Refresh and try again.": "اللوحة بتاخد وقت طويل في التحميل. اعمل تحديث للصفحة وجرب تاني.",
"ID number: not sent": "الرقم القومي: مش مرفوع",
"Vodafone Cash": "فودافون كاش",
"pending_payment": "مستني الدفع",
"payment_pending": "مستني الدفع",
"payment_failed": "فشل الدفع",
"waiting": "مستني مندوب",
"offered": "معروض على مندوب",
"unassigned": "مش متعيّن",
"accepted": "اتقبل",
"picked": "اتلم من المحل",
"ontheway": "في الطريق",
"delivered": "اتسلّم",
"canceled": "ملغي",
"quoted": "مستني سعر التوصيل",
"Admin only. Sign in with the admin account.": "للإدارة فقط. سجّل دخول بحساب الإدارة.",
"Please sign in.": "سجّل دخول الأول.",
"Verify your email": "أكّد إيميلك",
"Send verification email": "ابعت إيميل التأكيد",
"I verified": "أكّدت",
"Loading...": "جاري التحميل...",
"Orders delivered": "أوردرات مسلّمة",
"Orders value": "قيمة الأوردرات",
"Delivery fees": "فلوس التوصيل",
"Cash collected from customers (orders + delivery)": "اتحصل كاش من العملاء (أوردر + توصيل)",
"Cash collected": "اتحصل كاش",
"No delivered orders this month.": "مفيش أوردرات مسلّمة الشهر ده.",
"Rider money — every delivered order": "فلوس المناديب — كل أوردر مسلّم",
"App commission": "عمولة التطبيق",
"Rider totals for the month": "إجمالي المناديب للشهر",
"Delivered orders": "الأوردرات المسلّمة",
"Riders": "المناديب",
"Approved": "معتمد",
"Rejected": "مرفوض",
"Pending": "مستني موافقة",
"Approve": "موافقة",
"Reject": "رفض",
"Remove approval": "إلغاء الموافقة",
"No riders yet.": "مفيش مناديب لسه.",
"Vodafone Cash — waiting for confirmation": "فودافون كاش — مستنيين تأكيد الدفع",
"Payment received": "تم الدفع",
"Payment not received": "لم يتم الدفع",
"Cancel order": "إلغاء الأوردر",
"Messages": "الرسائل",
"No messages yet.": "مفيش رسائل لسه.",
"Review payment": "مراجعة الدفع",
"Nothing yet.": "لسه مفيش حاجة.",
"Month:": "الشهر:",
"Date": "التاريخ",
"Shop": "المحل",
"Order": "الأوردر",
"Delivery": "التوصيل",
"Total": "الإجمالي",
"Payment": "الدفع",
"Orders": "عدد الأوردرات",
"Rider": "المندوب",
"Order value": "قيمة الأوردر",
"Cash owed to Ahmed": "الكاش المستحق على المندوب",
"Delivery fees collected by the rider": "فلوس التوصيل اللي خدها المندوب",
          "My profile": "بياناتي",
          Name: "الاسم",
          Phone: "التليفون",
          Vehicle: "المركبة",
          "ID number": "الرقم القومي",
          Status: "الحالة",
          "Change photo": "تغيير الصورة",
          "ID card": "صورة البطاقة",
          Approved: "تمت الموافقة",
          Rejected: "مرفوض",
          Pending: "في انتظار الموافقة",
          "Registration rejected": "تم رفض التسجيل",
          "The app owner did not approve this registration. Contact support.":
            "صاحب التطبيق ما وافقش على التسجيل ده. كلّم الدعم.",
          "Reject rider": "ارفض المندوب",
          "Rider rejected": "تم رفض المندوب",
          "The price will not change at delivery.": "السعر مش هيتغير وقت التوصيل.",
          "Your delivery price (EGP)": "سعر التوصيل بتاعك (جنيه)",
          "Upload your ID card photo": "ارفع صورة البطاقة الشخصية",
          "Price sent.": "تم إرسال السعر.",
          "Delivery price pending": "سعر التوصيل لسه متحددش",
          "Address only: rider quotes": "عنوان بس: المندوب يحدد السعر",
          "Write your address — riders set the price": "اكتب عنوانك — والمناديب يحددوا السعر",
          "Pin your location on the map — price per km": "حدد مكانك على الخريطة — والسعر بالكيلومتر",
          "Map: price per km": "خريطة: السعر بالكيلومتر",
          "App fee: 15 EGP · Delivery price pending. The rider sets the delivery price.":
            "رسوم التطبيق: 15 جنيه · سعر التوصيل لسه متحددش. المندوب بيحدد سعر التوصيل.",
          "Choose a pin on the map to see the delivery price.":
            "حدد مكان على الخريطة عشان تشوف سعر التوصيل.",
          "Not charged. The rider sets the delivery price.":
            "مفيش مبلغ اتخصم. سعر التوصيل بيحدده المندوب.",
          "Enter a delivery price of 0 EGP or more.": "اكتب سعر توصيل من صفر جنيه أو أكتر.",
          "App fee: 15 EGP · Set your location to see the delivery price.":
            "رسوم التطبيق: 15 جنيه · حدد موقعك عشان تشوف سعر التوصيل.",
          "App fee: 15 EGP · Calculating delivery price...":
            "رسوم التطبيق: 15 جنيه · بنحسب سعر التوصيل...",
          "Could not load orders. Check your connection and try Track Order again.":
            "مقدرناش نحمّل الطلبات. اتأكد من النت ودوس تتبع الطلب تاني.",
          "Location is too approximate. Type your address and use Find on map, then drag the pin.":
            "الموقع التقريبي مش دقيق كفاية. اكتب عنوانك ودوس دوّر على الخريطة، وبعدين اسحب الدبوس.",
          "Location found. Check the pin and drag it to your door.":
            "تم تحديد موقعك. راجع الدبوس واسحبه لباب بيتك.",
          "Location blocked. Allow location in your browser settings, or type your address and use Find on map.":
            "الموقع مقفول. اسمح بالموقع من إعدادات المتصفح، أو اكتب عنوانك ودوس دوّر على الخريطة.",
          "Location timed out. Type your address and use Find on map, or try again.":
            "تحديد الموقع أخد وقت طويل. اكتب عنوانك ودوس دوّر على الخريطة، أو جرّب تاني.",
          "Your device could not find its location. Type your address and use Find on map, then drag the pin.":
            "جهازك مقدرش يحدد موقعه. اكتب عنوانك ودوس دوّر على الخريطة، وبعدين اسحب الدبوس.",
          Home: "الرئيسية",
          Services: "الخدمات",
          "Track Order": "تتبع الطلب",
          "Contact Us": "تواصل معنا",
          Cart: "السلة",
          "SIGN IN": "تسجيل الدخول",
          "SIGN OUT": "تسجيل الخروج",
          "Welcome to Mishwar": "أهلاً بك في مشوار",
          "Mishwar - Best Delivery Service": "مشوار - أفضل خدمة توصيل",
          "Fast. Fresh. Right to Your Door": "سريع. طازج. لحد باب بيتك",
          search: "بحث",
          Search: "بحث",
          "Explore Mishwar": "اكتشف مشوار",
          "View all": "عرض الكل",
          Food: "أكل",
          Restaurants: "مطاعم",
          Fresh: "طازج",
          Groceries: "بقالة",
          Health: "صحة",
          Pharmacy: "صيدلية",
          Gifts: "هدايا",
          Flowers: "ورد",
          "Fresh baked": "مخبوزات طازجة",
          Bakery: "مخبز",
          Drinks: "مشروبات",
          Coffee: "قهوة",
          Treats: "حلويات",
          Sweets: "حلويات",
          Everything: "كل حاجة",
          Shops: "محلات",
          "Your order": "طلبك",
          Pharmacies: "صيدليات",
          Bakeries: "مخابز",
          "Coffee Shops": "كافيهات",
          "Flower Shops": "محلات ورد",
          "← Back": "← رجوع",
          "← Back to Home": "← العودة للرئيسية",
          "Tap me! 🛵": "اضغط هنا! 🛵",
          "Sign in": "تسجيل الدخول",
          "Forgot your password?": "نسيت كلمة المرور؟",
          "Sign up": "إنشاء حساب",
          "Create your account": "أنشئ حسابك",
          Customer: "عميل",
          "Delivery rider": "مندوب توصيل",
          "Rider? Join": "مندوب؟ انضم",
          "Demo mode: accounts are saved only in this browser. Add Firebase keys to make them real.":
            "وضع تجريبي: الحسابات بتتحفظ في المتصفح ده بس. أضف مفاتيح Firebase عشان تبقى حقيقية.",
          "Delivery details": "بيانات التوصيل",
          Payment: "الدفع",
          "Cash on delivery": "الدفع عند الاستلام",
          "Pay the rider in cash when your order arrives": "ادفع للمندوب كاش لما الطلب يوصل",
          "Mishwar Wallet (demo money)": "محفظة مشوار (فلوس تجريبية)",
          "Card / Vodafone Cash": "كارت / فودافون كاش",
          "Coming soon": "قريباً",
          "Transfer, then enter the transfer number": "حوّل وبعدين اكتب رقم العملية",
          "Payment under review": "جاري مراجعة الدفع",
          "Payment not received": "لم يتم الدفع",
          "Payment not confirmed": "لم يتم تأكيد الدفع",
          "Payment confirmed": "تم تأكيد الدفع",
          "Delivery is set and paid to the rider in cash on arrival.":
            "التوصيل بيتحدد ويُدفع كاش للمندوب لما يوصل.",
          "Payment received": "تم الدفع",
          "Recorded: payment not received": "تم تسجيل: لم يتم الدفع",
          "Could not update the payment: no permission.": "تعذر تحديث الدفع: مش مسموح لك بالإجراء ده.",
          "Could not update the payment: connection problem.": "تعذر تحديث الدفع: في مشكلة في الاتصال.",
          "Could not update the payment. Try again.": "تعذر تحديث الدفع. جرب تاني.",
          "Could not place the order: no permission.": "تعذر إتمام الطلب: مش مسموح لك بالإجراء ده.",
          "Could not place the order: connection problem.": "تعذر إتمام الطلب: في مشكلة في الاتصال.",
          "Could not place the order. Try again.": "تعذر إتمام الطلب. جرب تاني.",
          "Could not update the wallet. Try again.": "تعذر تحديث المحفظة. جرب تاني.",
          "Vodafone Cash — waiting for confirmation": "فودافون كاش — مستني تأكيد الدفع",
          "Transfer number:": "رقم العملية:",
          "Sent from:": "اتبعت من:",
          "Customer:": "العميل:",
          "No Vodafone Cash orders waiting for confirmation.": "مفيش أوردرات فودافون كاش مستنية تأكيد الدفع.",
          "Review payment": "راجع الدفع",
          "Vodafone Cash transfer:": "تحويل فودافون كاش:",
          "EGP": "جنيه",
          "Messages": "الرسائل",
          "Place order": "تأكيد الطلب",
          "My Mishwar": "مشوار بتاعي",
          Wallet: "المحفظة",
          "Mishwar Wallet": "محفظة مشوار",
          "ADD TEST MONEY": "أضف رصيد تجريبي",
          "PAYMENT METHODS": "طرق الدفع",
          "Active (demo money, saved in your account)": "شغالة (فلوس تجريبية، محفوظة في حسابك)",
          "Vodafone Cash": "فودافون كاش",
          "Coming soon. Not connected yet.": "قريباً. لسه مش متصل.",
          Total: "الإجمالي",
          Subtotal: "المجموع",
          Checkout: "إتمام الشراء",
          "Your cart is empty.": "السلة فاضية.",
          "My Orders": "طلباتي",
          "Rider Panel": "لوحة المندوب",
          "Sort by": "ترتيب حسب",
          Featured: "المميز",
          "Price: low to high": "السعر: الأقل للأعلى",
          "Price: high to low": "السعر: الأعلى للأقل",
          "Avg. customer review": "تقييم العملاء",
          "+ Add": "+ أضف",
          "Best seller": "الأكثر مبيعاً",
          "Add to Cart": "أضف للسلة",
          "Buy Now": "اشتري الآن",
          "Quantity:": "الكمية:",
          "Customers also viewed": "عملاء شافوا كمان",
          "Quality checked before delivery": "يتم فحص الجودة قبل التوصيل",
          "Delivered by Mishwar": "التوصيل بواسطة مشوار",
          "Visit the": "زيارة متجر",
          store: "",
          EGP: "جنيه",
          "Sample menu with made-up dishes and prices, for preview only.":
            "قائمة تجريبية بأطباق وأسعار افتراضية.",
          "Sample product with a made-up price, for preview only.": "منتج تجريبي بسعر افتراضي.",
          "Sample product for preview": "منتج تجريبي",
          "Sample menu with made-up dishes and prices.": "قائمة تجريبية بأطباق وأسعار افتراضية.",
          "Sample product with a made-up price.": "منتج تجريبي بسعر افتراضي.",
          "Sample product": "منتج تجريبي",
          "Customer reviews": "آراء العملاء",
          Department: "القسم",
          Any: "أي",
          "& up": "وأكثر",
          Price: "السعر",
          All: "الكل",
          "Dishes and products": "الأطباق والمنتجات",
          "Freshly grilled to order": "مشوي طازج على الطلب",
          "Served with sauce and toppings": "بيتقدم مع الصوص والإضافات",
          "Packed hot for delivery": "بيتغلف سخن للتوصيل",
          "Hand-stretched dough, baked fresh": "عجينة مفرودة باليد ومخبوزة طازجة",
          "Generous toppings": "إضافات كتير",
          "Cut into slices, ready to share": "متقطعة جاهزة للمشاركة",
          "Made by a trained barista": "بيحضره باريستا محترف",
          "Hot or iced on request": "سخن أو ساقع حسب الطلب",
          "Sealed lid for delivery": "غطاء مقفول للتوصيل",
          "Please sign in to see your orders.": "سجل دخولك عشان تشوف طلباتك.",
          "No orders yet.": "مفيش طلبات لسه.",
          "Finding a rider...": "بندور على مندوب...",
          "Waiting for a rider...": "في انتظار مندوب...",
          "Waiting for the nearest online rider (location updated in the last 10 minutes). Keep the app open.":
            "في انتظار أقرب مندوب أونلاين (موقعه اتحدّث خلال آخر 10 دقايق). سيب التطبيق مفتوح.",
          "Rider accepted": "المندوب قبل الطلب",
          "Left the shop": "خرج من المحل",
          "On the way to you": "في الطريق إليك",
          "Arrived. Enjoy!": "وصل. بالهنا والشفا!",
          "Enjoy your meal!": "بالهنا والشفا",
          Accepted: "تم التأكيد",
          "On the way": "في الطريق",
          Arrived: "وصل",
          "Cash collected": "تم تحصيل المبلغ",
          "Paid with wallet (demo)": "مدفوع من المحفظة (تجريبي)",
          ONLINE: "متصل",
          OFFLINE: "غير متصل",
          "Go online to receive orders. Orders go to riders in turn.":
            "اشتغل أونلاين عشان توصلك الطلبات. الطلبات بتتوزع على المناديب بالدور.",
          Accept: "قبول",
          Decline: "رفض",
          "Picked up, leaving the shop": "استلمت الطلب وخارج من المحل",
          "I am on the way": "أنا في الطريق",
          "Cash collected and delivered": "تم التحصيل والتسليم",
          "Arrived and delivered": "وصلت وسلمت",
          "Take this order": "خد الطلب",
          "Accept the order": "اقبل الطلب",
          "Riders only.": "للمناديب فقط.",
          "Sign in or register as a rider": "سجل دخول أو سجل كمندوب",
          "Order accepted": "تم قبول الطلب",
          "Order already taken": "الطلب اتاخد قبل كده",
          "Declined, sent to the next rider": "تم الرفض وتحويل الطلب للمندوب التالي",
          "Offer timed out, sent to the next rider": "انتهى الوقت وتحول الطلب للمندوب التالي",
          "Enter a valid email.": "اكتب إيميل صحيح.",
          "Password must be 6+ characters.": "كلمة المرور لازم 6 حروف أو أكتر.",
          "Enter your name and phone number.": "اكتب اسمك ورقم تليفونك.",
          "Enter your address and phone.": "اكتب عنوانك وتليفونك.",
          "This email is already registered.": "الإيميل ده مسجل قبل كده.",
          "Wrong email or password.": "الإيميل أو كلمة المرور غلط.",
          "Signed out": "تم تسجيل الخروج",
          "Your cart is empty": "السلة فاضية",
          "Please sign in to order": "سجل دخولك عشان تطلب",
          "Rider accounts cannot place orders. Use a customer account.":
            "حسابات المناديب مبتطلبش. استخدم حساب عميل.",
          "Sign in to use your wallet": "سجل دخولك عشان تستخدم المحفظة",
          "Wallet is for customer accounts": "المحفظة لحسابات العملاء بس",
          "Order placed (demo)": "تم تأكيد الطلب (تجريبي)",
          "Our Services": "خدماتنا",
          "Order from local shops in your area and a Mishwar rider brings it to your door.":
            "اطلب من المحلات في منطقتك والمندوب بيوصلهالك لحد الباب.",
          "Meals from local restaurants": "وجبات من مطاعم المنطقة",
          "Fresh food and daily needs": "أكل طازج واحتياجات يومية",
          "Medicine and health care": "أدوية ورعاية صحية",
          "Bouquets and gifts": "بوكيهات وهدايا",
          "Fresh baked goods": "مخبوزات طازجة",
          "Coffee and drinks": "قهوة ومشروبات",
          "Desserts and treats": "حلويات",
          "Everything else": "أي حاجة تانية",
          "How it works": "إزاي بنشتغل",
          "Where we deliver": "بنوصل فين",
          "Choose your area and a shop": "اختار منطقتك والمحل",
          "Add items and place your order": "ضيف الأصناف وأكد الطلب",
          "A rider accepts and sets the delivery price. You confirm it":
            "المندوب بيقبل ويحدد سعر التوصيل وانت بتوافق عليه",
          "The shop prepares it and the rider brings it to you":
            "المحل بيجهز الطلب والمندوب بيوصله ليك",
          "Abu Humus": "أبو حمص",
          Damanhur: "دمنهور",
          "Kafr El Dawwar": "كفر الدوار",
          Area: "المنطقة",
          "📍 Area": "📍 المنطقة",
          "📍 Use my location": "📍 استخدم موقعي",
          "📍 Detect my location": "📍 حدد موقعي",
          "Choose your area": "اختار منطقتك",
          "Location permission was denied. Choose your area below.":
            "الإذن بالموقع مرفوض. اختار منطقتك من تحت.",
          "Coming soon to your area": "قريباً في منطقتك",
          "We are adding shops here. Try another area.": "بنضيف محلات هنا. جرّب منطقة تانية.",
          "Contact Us": "تواصل معنا",
          "Get in touch": "تواصل معنا",
          "Open location": "افتح الموقع",
          "Use my location": "استخدم موقعي",
          "Find on map": "دوّر على الخريطة",
          "Drag the pin to your exact door.": "اسحب الدبوس لحد باب بيتك بالظبط.",
          "The rider will call this number when he arrives.":
            "المندوب هيكلمك على الرقم ده لما يوصل.",
          "Calculating delivery price...": "بنحسب سعر التوصيل...",
          "Waiting for approval": "في انتظار الموافقة",
          "Your account is pending. The app owner must check your ID and approve it before you can receive orders.":
            "حسابك قيد المراجعة. صاحب التطبيق لازم يراجع بطاقتك ويوافق عليك قبل ما تستقبل طلبات.",
          "Check again": "اتأكد تاني",
          "Send my ID": "ابعت بطاقتي",
          "Your photo": "صورتك الشخصية",
          "ID card photo": "ارفع صورة البطاقة الشخصية",
          "Your account stays pending until the owner checks your ID and approves it.":
            "حسابك بيفضل قيد المراجعة لحد ما صاحب التطبيق يراجع بطاقتك ويوافق.",
          "Go online to receive orders. Each order goes to the nearest 3 online riders, and the first to accept takes it.":
            "اشتغل أونلاين عشان تستقبل طلبات. الطلب بيروح لأقرب ٣ مناديب أونلاين، وأول واحد يقبل ياخده.",
          "Order placed! We are finding the nearest rider.": "تم الطلب! بندوّر على أقرب مندوب.",
          "Order accepted. Go to the shop.": "تم قبول الطلب. اتجه للمحل.",
          "Enter your delivery address.": "اكتب عنوان التوصيل.",
          "Enter a contact phone the rider can call.": "اكتب رقم تليفون المندوب يقدر يكلمك عليه.",
          "Confirm your location: tap Use my location or Find on map, then move the pin to your door.":
            "أكّد موقعك: دوس استخدم موقعي أو دوّر على الخريطة، وبعدين حرّك الدبوس لباب بيتك.",
          "Wait for the delivery price to show, then try again.":
            "استنى لحد ما سعر التوصيل يظهر وجرب تاني.",
          "Too far for delivery (30 km max). Move the pin closer.":
            "المسافة بعيدة للتوصيل (30 كم حد أقصى). قرّب الدبوس.",
          "Type your address first.": "اكتب عنوانك الأول.",
          "Place not found. Tap the map to place the pin.":
            "المكان مش موجود. دوس على الخريطة وحط الدبوس.",
          "Search is unavailable. Tap the map to place the pin.":
            "البحث مش شغال دلوقتي. دوس على الخريطة وحط الدبوس.",
          "Could not get your location. Type your address and tap Find on map, or tap the map.":
            "مقدرناش نحدد موقعك. اكتب عنوانك ودوس دوّر على الخريطة، أو دوس على الخريطة.",
          "Map could not load. Check your internet.": "الخريطة مفتحتش. اتأكد من النت.",
          "Enter your 14-digit national ID number.": "اكتب رقم بطاقتك (14 رقم).",
          "Add your photo and a photo of your ID card.": "ضيف صورتك وصورة بطاقتك.",
          "ID sent. Waiting for approval.": "تم إرسال البطاقة. في انتظار الموافقة.",
          Riders: "المناديب",
          "Approve rider": "وافق على المندوب",
          "Remove approval": "شيل الموافقة",
          Approved: "تمت الموافقة",
          Pending: "قيد المراجعة",
          "Rider approved": "تمت الموافقة على المندوب",
          "Approval removed": "تم شيل الموافقة",
          "No riders yet.": "No riders yet.",
          "Send us a message": "ابعتلنا رسالة",
          "Send message": "إرسال الرسالة",
          "Your name": "اسمك",
          "How can we help?": "نقدر نساعدك إزاي؟",
          "We deliver in Abu Humus, Damanhur and Kafr El Dawwar.":
            "بنوصل في أبو حمص ودمنهور وكفر الدوار.",
          "Send us a message and we will reply to your phone number.":
            "ابعتلنا رسالة وهنرد عليك على رقم تليفونك.",
          "Message sent. We will contact you soon.": "تم إرسال الرسالة. هنتواصل معاك قريباً.",
          "Enter your name, phone and message.": "اكتب اسمك وتليفونك ورسالتك.",
          "📞 Support: 01011423619": "📞 الدعم: 01011423619",
          "Please sign in to send a message.": "سجل دخولك عشان تبعت رسالة.",
          Admin: "الإدارة",
          "Month:": "الشهر:",
          "Orders delivered": "طلبات تم توصيلها",
          "Orders value": "قيمة الطلبات",
          "Delivery fees": "رسوم التوصيل",
          "Cash collected from customers (orders + delivery)":
            "الكاش المحصّل من العملاء (الطلبات + التوصيل)",
          Rider: "المندوب",
          Orders: "الطلبات",
          "Cash collected": "الكاش المحصّل",
          Messages: "الرسائل",
          "No messages yet.": "No messages yet.",
          "No delivered orders this month.": "مفيش طلبات اتوصلت الشهر ده.",
          "Admin only. Sign in with the admin account.": "للإدارة فقط. سجل دخول بحساب الإدارة.",
          "Verify your email": "أكد بريدك الإلكتروني",
          "Send verification email": "إرسال رسالة التأكيد",
          "I verified": "أكدت",
          "Your delivery price (EGP)": "سعر التوصيل بتاعك (جنيه)",
          "e.g. 25": "مثلاً 25",
          "Accept the price": "أوافق على السعر",
          "Confirm the delivery price": "أكد سعر التوصيل",
          "Customer is confirming your price": "العميل بيأكد سعرك",
          "Waiting for orders...": "في انتظار طلبات...",
          "Enter your delivery price (1 to 1000 EGP)": "اكتب سعر التوصيل (من 1 إلى 1000 جنيه)",
          "Price sent":
            "تم إرسال السعر. في انتظار موافقة العميل",
          "Declined. We are finding another rider": "تم الرفض. بندور على مندوب تاني",
          "Price accepted. The rider is on the way to the shop":
            "تمت الموافقة على السعر. المندوب رايح للمحل",
          "Order placed! A rider will set the delivery price for you to confirm.":
            "تم تأكيد الطلب! المندوب هيحدد سعر التوصيل وانت توافق عليه.",
          Detected: "تم التحديد",
          Change: "تغيير",
          "Full name": "الاسم بالكامل",
          "Phone number": "رقم الموبايل",
          "Email": "البريد الإلكتروني",
          "Password (6+ characters)": "كلمة المرور (٦ حروف أو أكتر)",
          "Vehicle (e.g. Motorbike)": "المركبة (مثلاً موتوسيكل)",
          "National ID number": "رقم البطاقة",
          "Type your national ID number": "اكتب رقم البطاقة",
          "ID photos": "صور البطاقة",
          "Contact phone (the rider will call this number)": "رقم للتواصل (المندوب هيكلمك عليه)",
          "Delivery address": "عنوان التوصيل",
          "Type a place, e.g. Abu Humus": "اكتب مكانك، مثلاً أبو حمص",
          "Search...": "دور...",
          "Search Mishwar": "دور في مشوار",
          "Start typing...": "ابدأ تكتب...",
          "Search unavailable": "البحث مش متاح دلوقتي",
          "Search a shop or a dish, e.g. pizza, burger, latte, بيتزا...": "دور على محل أو أكلة، مثلاً بيتزا، برجر، لاتيه...",
          "Category": "التصنيف",
          "Menu": "المنيو",
          "Finding your location...": "بندور على موقعك...",
          "Map could not load": "الخريطة مفتحتش",
          "You are offline.": "إنت أوفلاين.",
          "You are outside our delivery areas. Please choose one.": "إنت برا مناطق التوصيل. اختار منطقة.",
          "Could not get your location. Choose your area below.": "معرفناش نجيب موقعك. اختار منطقتك من تحت.",
          "Location is not available on this device. Choose your area.": "الموقع مش متاح على الجهاز ده. اختار منطقتك.",
          "Enter a price": "اكتب السعر",
          "Not enough wallet balance": "رصيد المحفظة مش كفاية",
          "Not enough wallet balance.": "رصيد المحفظة مش كفاية.",
          "Online payment is not connected yet.": "الدفع أونلاين لسه مش متوصل.",
          "Not your order": "الطلب ده مش بتاعك",
          "New order available": "فيه طلب جديد",
          "Rider approval required": "محتاج موافقة على حساب المندوب",
          "Quote changed. Refresh orders.": "السعر اتغير. حدّث الطلبات.",
          "COLLECT": "استلم",
          "Taken": "متحجز",
          "not sent": "لسه ما اتبعتش",
          "your rider": "المندوب بتاعك",
          "Account already exists. Sign in to finish your rider documents.": "الحساب موجود بالفعل. سجل دخول تكمل بيانات المندوب.",
          "Could not load Firebase (check internet).": "معرفناش نحمّل فايربيز (اتأكد من النت).",
          "Messages are not available right now.": "الرسائل مش متاحة دلوقتي.",
          "Photo updated": "الصورة اتحدثت",
          "Photo is too large. Choose a smaller photo.": "الصورة كبيرة. اختار صورة أصغر.",
          "Could not read the photo.": "معرفناش نقرا الصورة.",
          "Could not update the photo": "معرفناش نحدّث الصورة",
          "Could not send the reset link.": "معرفناش نبعت لينك تغيير كلمة المرور.",
          "Could not send.": "معرفناش نبعت.",
          "Type your email first.": "اكتب إيميلك الأول.",
          "Close menu": "اقفل القائمة",
          "· Admin": "· الإدارة",
          "Type a shop name or a dish (English or Arabic)": "اكتب اسم محل أو أكلة (بالعربي أو الإنجليزي)",
          "Type a shop name or a dish (English or Arabic).": "اكتب اسم محل أو أكلة (بالعربي أو الإنجليزي).",
          "Error": "خطأ",
          "Notification": "تنبيه",
          "Up to 50 EGP": "لحد ٥٠ جنيه",
          "Up to 100 EGP": "لحد ١٠٠ جنيه",
          "Up to 250 EGP": "لحد ٢٥٠ جنيه",
          "RTL unavailable": "الاتجاه من اليمين مش متاح",
          "Go online to receive orders. Each order goes to the nearest 3 online riders, and the first to accept takes the order.": "خليك أونلاين عشان يوصلك طلبات. كل طلب بيروح لأقرب ٣ مناديب أونلاين، وأول واحد يقبل بياخده.",
          "Go online": "خليك أونلاين",
          "Go offline": "اقفل الأونلاين",
          "Online": "أونلاين",
          "Offline": "أوفلاين",
          "Reject": "ارفض",
          "ID number:": "رقم البطاقة:",
          "Delivered orders": "الطلبات المستلمة",
          "Add money": "ضيف فلوس",
          "Withdraw": "اسحب",
          "Balance": "الرصيد",
          "Your orders": "طلباتك",
          "Rider profile": "ملف المندوب",
          "Your documents": "مستنداتك",
          "Approve": "موافقة",
          "Delivered": "اتسلم",
          "Pending approval": "مستني الموافقة",
        };
        var DISH = {
          "Air Fryer": "قلاية هوائية",
          Baguette: "باجيت",
          "Baklava Box": "علبة بقلاوة",
          "Baladi Bread": "عيش بلدي",
          "Bananas 1kg": "موز 1 كجم",
          Bandages: "ضمادات",
          Basbousa: "بسبوسة",
          "Beef Sandwich": "سندوتش لحمة",
          "Beef Shawarma": "شاورما لحمة",
          Blender: "خلاط",
          "Box of 6": "علبة 6 قطع",
          "Butter Croissant": "كرواسون بالزبدة",
          Cappuccino: "كابتشينو",
          "Cheese 250g": "جبنة 250 جم",
          Cheeseburger: "تشيز برجر",
          "Cheesecake Slice": "قطعة تشيز كيك",
          "Chicken Burger": "برجر فراخ",
          "Chicken Mandi": "مندي فراخ",
          "Chicken Sandwich": "سندوتش فراخ",
          "Chicken Shawarma": "شاورما فراخ",
          "Chicken Strips": "ستريبس فراخ",
          "Chicken Wrap": "راب فراخ",
          "Chocolate Cake Slice": "قطعة كيك شوكولاتة",
          "Chocolate Doughnut": "دونات شوكولاتة",
          "Chocolate Muffin": "مافن شوكولاتة",
          "Chocolate Scoop": "سكوب شوكولاتة",
          "Cinnamon Roll": "رول القرفة",
          "Classic Burger": "برجر كلاسيك",
          "Club Sandwich": "كلوب ساندوتش",
          Cola: "كولا",
          Coleslaw: "كول سلو",
          "Crispy Fries": "بطاطس مقرمشة",
          "Double Burger": "دبل برجر",
          "Eggs (12)": "بيض (12)",
          "Electric Kettle": "غلاية كهربائية",
          "Extra Fried Onions": "بصل مقلي إضافي",
          "Face Masks (10)": "كمامات (10)",
          Falafel: "فلافل",
          "Falafel Sandwich": "سندوتش فلافل",
          Fatta: "فتة",
          "Fresh Milk 1L": "لبن طازج 1 لتر",
          "Fried Chicken Bucket": "بوكس فراخ مقلية",
          Fries: "بطاطس",
          "Fruit Tart": "تارت فواكه",
          "Garlic Bread": "عيش بالثوم",
          "Glazed Doughnut": "دونات جلازد",
          "Green Salad": "سلطة خضراء",
          "Hand Sanitizer": "معقم أيدي",
          "Ice Cream Cone": "كون آيس كريم",
          "Iced Coffee": "قهوة مثلجة",
          "Iced Latte": "آيس لاتيه",
          Kofta: "كفتة",
          Konafa: "كنافة",
          "Koshary Bowl": "طبق كشري",
          "Lamb Mandi": "مندي لحم ضاني",
          Laptop: "لابتوب",
          "Large Koshary": "كشري كبير",
          Latte: "لاتيه",
          "Lentil Soup": "شوربة عدس",
          "Liver Sandwich": "سندوتش كبدة",
          "Mandi Rice": "رز مندي",
          "Mango Juice": "عصير مانجو",
          "Margherita Pizza": "بيتزا مارجريتا",
          Microwave: "ميكروويف",
          Milkshake: "ميلك شيك",
          "Mint Tea": "شاي بالنعناع",
          "Mixed Bouquet": "بوكيه مشكل",
          "Mixed Grill": "مشاوي مشكلة",
          "Mixed Oriental Box": "علبة شرقي مشكل",
          Mocha: "موكا",
          Molokhia: "ملوخية",
          "Olive Oil": "زيت زيتون",
          "Om Ali": "أم علي",
          "Orange Juice": "عصير برتقال",
          "Orchid Plant": "نبات أوركيد",
          "Pain Relief Tablets": "أقراص مسكن للألم",
          Pasta: "مكرونة",
          "Pepperoni Pizza": "بيتزا بيبروني",
          "Phone Case": "جراب موبايل",
          "Pink Tulips": "توليب وردي",
          "Power Bank 10000mAh": "باور بانك 10000",
          "Red Roses Bouquet": "بوكيه ورد أحمر",
          Rice: "رز",
          "Rice 1kg": "رز 1 كجم",
          "Rice Pudding": "رز بلبن",
          "Rice with Vermicelli": "رز بالشعرية",
          "Shish Tawook": "شيش طاووق",
          "Small Cactus": "صبار صغير",
          "Smart TV 43in": "تلفزيون سمارت 43 بوصة",
          "Smart Watch": "ساعة ذكية",
          Smartphone: "موبايل",
          "Soft Drink": "مشروب غازي",
          "Sourdough Loaf": "رغيف سوردو",
          "Standing Fan": "مروحة استاند",
          "Strawberry Sundae": "صنداي فراولة",
          "Stuffed Grape Leaves": "ورق عنب",
          Sunflowers: "عباد الشمس",
          "Sunscreen SPF50": "واقي شمس SPF50",
          "Tahini Salad": "سلطة طحينة",
          "Tomatoes 1kg": "طماطم 1 كجم",
          "Vanilla Scoop": "سكوب فانيليا",
          "Veggie Pizza": "بيتزا خضار",
          "Vitamin C": "فيتامين سي",
          "Wireless Earbuds": "سماعات لاسلكية",
        };
        var TYPE = {
          Oriental: "شرقي",
          Burgers: "برجر",
          Koshary: "كشري",
          Mandi: "مندي",
          Grills: "مشويات",
          Egyptian: "أكل مصري",
          "Fast food": "وجبات سريعة",
          Pizza: "بيتزا",
          Chicken: "فراخ",
          Sandwiches: "سندوتشات",
          Supermarket: "سوبر ماركت",
          Markets: "ماركت",
          Hypermarket: "هايبر ماركت",
          "Mini market": "ميني ماركت",
          Pharmacy: "صيدلية",
          Bouquets: "بوكيهات",
          Gifts: "هدايا",
          Flowers: "ورد",
          "Flowers and gifts": "ورد وهدايا",
          Bakery: "مخبز",
          Pastries: "معجنات",
          Bread: "عيش",
          Cakes: "كيك",
          Coffee: "قهوة",
          Sweets: "حلويات",
          "Oriental sweets": "حلويات شرقية",
          Desserts: "حلويات",
          "Ice cream": "آيس كريم",
          Doughnuts: "دونات",
          "Online shop": "متجر أونلاين",
          Electronics: "إلكترونيات",
          Everything: "كل حاجة",
          Appliances: "أجهزة منزلية",
        };
        var PH = {
          "Type your national ID number": "اكتب الرقم القومي الخاص بك",
          "National ID number": "اكتب الرقم القومي الخاص بك",
          "Contact phone (the rider will call this number)": "رقم للتواصل (المندوب هيكلمك عليه)",
          "Delivery address": "عنوان التوصيل",
          "Type a place, e.g. Abu Humus": "اكتب مكانك، زي أبو حمص",
          Email: "البريد الإلكتروني",
          "Full name": "الاسم بالكامل",
          "Password (6+ characters)": "كلمة المرور (6 حروف أو أكتر)",
          "Phone number": "رقم التليفون",
          "Search Mishwar": "ابحث في مشوار",
          "Search a shop or a dish, e.g. pizza, burger, latte, بيتزا...":
            "ابحث عن محل أو أكلة، مثلاً بيتزا، برجر، لاتيه...",
          "Start typing...": "ابدأ الكتابة...",
          "Vehicle (e.g. Motorbike)": "المركبة (مثلاً موتوسيكل)",
        };
        function d(s) {
          return DISH[s] || s;
        }
        function E(n) {
          return FM(n) + " جنيه";
        }
        window.mishwarAR = function (x) {
          for (var hk in x.ar) AR[hk] = x.ar[hk];
          for (var hk2 in x.type) TYPE[hk2] = x.type[hk2];
          for (var hk3 in x.dish) DISH[hk3] = x.dish[hk3];
        };
        if (window.MW_CATS_AR) window.mishwarAR(window.MW_CATS_AR);
        window.mishwarT = function (k) {
          if (AR.hasOwnProperty(k)) return AR[k];
          if (DISH.hasOwnProperty(k)) return DISH[k];
          return null;
        };
        if (window.mwSearchIndex) window.mwSearchIndex(window.mishwarT);
        var RULES = [
          [
            /^Order #(.+)$/,
            function (m) {
              return "أوردر #" + m[1];
            },
          ],
          [
            /^COLLECT (.+) EGP CASH from the customer$/,
            function (m) {
              return "تحصيل " + E(m[1]) + " جنيه كاش من العميل";
            },
          ],
          [
            /^Cash on delivery: pay (.+) EGP to the rider$/,
            function (m) {
              return "الدفع عند الاستلام: ادفع " + E(m[1]) + " جنيه للمندوب";
            },
          ],
          [
            /^Vodafone Cash transfer: (.+) EGP$/,
            function (m) {
              return "تحويل فودافون كاش: " + E(m[1]) + " جنيه";
            },
          ],
          [
            /^· Transfer no\. (.+)$/,
            function (m) {
              return "· رقم التحويل: " + m[1];
            },
          ],
          [
            /^Delivery (.+) EGP, paid to the rider in cash on arrival\.$/,
            function (m) {
              return "التوصيل " + E(m[1]) + " جنيه، بتدفعه كاش للمندوب لما يوصل.";
            },
          ],
          [
            /^Delivery price from (.*):$/,
            function (m) {
              return "سعر التوصيل من " + m[1] + ":";
            },
          ],
          [
            /^Delivery price from (.*): (.*) EGP$/,
            function (m) {
              return "سعر التوصيل من " + m[1] + ": " + m[2] + " جنيه";
            },
          ],
          [
            /^Items (.*) EGP \+ delivery (.*) EGP \+ app fee (.*) EGP =$/,
            function (m) {
              return (
                "الطلبات " +
                m[1] +
                " جنيه + التوصيل " +
                m[2] +
                " جنيه + رسوم التطبيق " +
                m[3] +
                " جنيه ="
              );
            },
          ],
          [
            /^Delivery: (\d+) EGP \((\d+(?:\.\d)?) km(, estimate)?\) · App fee: (\d+) EGP · Total: (\d+) EGP$/,
            function (m) {
              return (
                "التوصيل: " +
                E(m[1]) +
                " (" +
                m[2] +
                " كم" +
                (m[3] ? "، تقريبي" : "") +
                ") · رسوم التطبيق: " +
                E(m[4]) +
                " · الإجمالي: " +
                E(m[5])
              );
            },
          ],
          [
            /^Delivery: (\d+) EGP · App fee: (\d+) EGP · Total: (\d+) EGP$/,
            function (m) {
              return (
                "التوصيل: " + E(m[1]) + " · رسوم التطبيق: " + E(m[2]) + " · الإجمالي: " + E(m[3])
              );
            },
          ],
          [
            /^Your fare: (\d+) EGP · (\d+(?:\.\d)?) km$/,
            function (m) {
              return "أجرتك: " + E(m[1]) + " · " + m[2] + " كم";
            },
          ],
          [
            /^(Abu Humus|Damanhur|Kafr El Dawwar|Kafr El Sheikh|Tanta|Alexandria) (.+)$/,
            function (m) {
              var c = tr(m[2]);
              return c === m[2] ? null : c + " " + tr(m[1]);
            },
          ],
          [
            /^📍 (.+)$/,
            function (m) {
              return "📍 " + tr(m[1]);
            },
          ],
          [
            /^Showing (.+)$/,
            function (m) {
              return "بنعرض " + tr(m[1]);
            },
          ],
          [
            /^Detected: (.+) \(about (\d+) km from the center\)$/,
            function (m) {
              return "تم تحديد: " + tr(m[1]) + " (حوالي " + m[2] + " كم من المركز)";
            },
          ],
          [
            /^Delivery: (\d+) EGP · Total: (\d+) EGP$/,
            function (m) {
              return "التوصيل: " + E(m[1]) + " · الإجمالي: " + E(m[2]);
            },
          ],
          [
            /^Delivery price from (.+): (\d+) EGP$/,
            function (m) {
              return "سعر التوصيل من " + m[1] + ": " + E(m[2]);
            },
          ],
          [
            /^Order #(\S+) · Delivery price pending$/,
            function (m) {
              return "طلب #" + m[1] + " · سعر التوصيل لسه متحددش";
            },
          ],
          [
            /^Items (\d+) EGP \+ delivery (\d+) EGP = (\d+) EGP\. The price will not change at delivery\.$/,
            function (m) {
              return (
                "الأصناف " +
                E(m[1]) +
                " + التوصيل " +
                E(m[2]) +
                " = " +
                E(m[3]) +
                ". السعر مش هيتغير وقت التسليم."
              );
            },
          ],
          [
            /^Waiting for the customer · (\d+) EGP delivery$/,
            function (m) {
              return "في انتظار العميل · توصيل " + E(m[1]);
            },
          ],
          [
            /^Message (.+) on WhatsApp$/,
            function (m) {
              return "ابعت رسالة لـ " + m[1] + " على واتساب";
            },
          ],
          [
            /^أوردرات لسه مفتوحة: (\d+)$/,
            function (m) {
              return "طلبات لسه مفتوحة: " + m[1];
            },
          ],
          [
            /^(\d+) EGP$/,
            function (m) {
              return E(m[1]);
            },
          ],
          [
            /^(\d+) min$/,
            function (m) {
              return m[1] + " دقيقة";
            },
          ],
          [
            /^(.+) · (\d+-\d+) min$/,
            function (m) {
              return (TYPE[m[1]] || m[1]) + " · " + m[2] + " دقيقة";
            },
          ],
          [
            /^Delivery time: (\d+-\d+) min$/,
            function (m) {
              return "وقت التوصيل: " + m[1] + " دقيقة";
            },
          ],
          [
            /^← Back to (.+)$/,
            function (m) {
              return "← العودة إلى " + tr(m[1]);
            },
          ],
          [
            /^Balance: (\d+) EGP$/,
            function (m) {
              return "الرصيد: " + E(m[1]);
            },
          ],
          [
            /^Cart total: (\d+) EGP$/,
            function (m) {
              return "إجمالي السلة: " + E(m[1]);
            },
          ],
          [
            /^Place order \((\d+) EGP\)$/,
            function (m) {
              return "تأكيد الطلب (" + E(m[1]) + ")";
            },
          ],
          [
            /^(\d+) items$/,
            function (m) {
              return m[1] + " أصناف";
            },
          ],
          [
            /^(\d+) results?$/,
            function (m) {
              return m[1] + " نتيجة";
            },
          ],
          [
            /^for "(.*)"$/,
            function (m) {
              return 'عن "' + m[1] + '"';
            },
          ],
          [
            /^No results for "(.*)"\..*$/,
            function (m) {
              return 'مفيش نتائج عن "' + m[1] + '". جرّب بيتزا أو برجر أو قهوة أو ورد.';
            },
          ],
          [
            /^Up to (\d+) EGP$/,
            function (m) {
              return "حتى " + E(m[1]);
            },
          ],
          [
            /^FREE delivery (over|on orders over) (\d+) EGP$/,
            function (m) {
              return "توصيل مجاني للطلبات فوق " + E(m[2]);
            },
          ],
          [
            /^More from (.+)$/,
            function (m) {
              return "المزيد من " + m[1];
            },
          ],
          [
            /^Prepared fresh by (.+)$/,
            function (m) {
              return "تم تحضيره طازج من " + m[1];
            },
          ],
          [
            /^Sold by (.+)$/,
            function (m) {
              return "يُباع بواسطة " + m[1];
            },
          ],
          [
            /^(.+) added to cart$/,
            function (m) {
              return "تمت إضافة " + d(m[1]) + " للسلة";
            },
          ],
          [
            /^Added (\d+) EGP test money to your wallet$/,
            function (m) {
              return "تمت إضافة " + E(m[1]) + " فلوس تجريبية لمحفظتك";
            },
          ],
          [
            /^Order placed! Pay (\d+) EGP in cash on delivery$/,
            function (m) {
              return "تم تأكيد الطلب! ادفع " + E(m[1]) + " كاش عند الاستلام";
            },
          ],
          [
            /^Order placed! Paid (\d+) EGP from wallet \(demo money\)$/,
            function (m) {
              return "تم تأكيد الطلب! اتدفع " + E(m[1]) + " من المحفظة (فلوس تجريبية)";
            },
          ],
          [
            /^Not enough wallet balance\. Add (\d+) EGP in the Wallet tab or choose cash\.$/,
            function (m) {
              return (
                "رصيد المحفظة مش كفاية. اشحن " +
                E(m[1]) +
                " من تبويب المحفظة أو اختار الدفع عند الاستلام."
              );
            },
          ],
          [
            /^Welcome (.*)!$/,
            function (m) {
              return "أهلاً " + m[1] + "!";
            },
          ],
          [
            /^Order #(\S+) · (\d+) EGP$/,
            function (m) {
              return "طلب #" + m[1] + " · " + E(m[2]);
            },
          ],
          [
            /^New order · (\d+) EGP$/,
            function (m) {
              return "طلب جديد · " + E(m[1]);
            },
          ],
          [
            /^Active · (\d+) EGP$/,
            function (m) {
              return "نشط · " + E(m[1]);
            },
          ],
          [
            /^Open order · (\d+) EGP$/,
            function (m) {
              return "طلب متاح · " + E(m[1]);
            },
          ],
          [
            /^Delivery (\d+) EGP, paid to the rider in cash on arrival\.$/,
            function (m) {
              return "التوصيل " + E(m[1]) + " جنيه، بتدفعه كاش للمندوب لما يوصل.";
            },
          ],
          [
            /^Cash on delivery: pay (\d+) EGP to the rider$/,
            function (m) {
              return "الدفع عند الاستلام: ادفع " + E(m[1]) + " للمندوب";
            },
          ],
          [
            /^COLLECT (\d+) EGP CASH from the customer$/,
            function (m) {
              return "حصّل " + E(m[1]) + " كاش من العميل";
            },
          ],
          [
            /^(\d+)x (.+)$/,
            function (m) {
              return m[1] + "× " + tr(m[2]);
            },
          ],
          [
            /^Deliver to: (.*)$/,
            function (m) {
              return "التوصيل إلى: " + m[1];
            },
          ],
          [
            /^(.*) · Rider: (.*)$/,
            function (m) {
              return m[1] + " · المندوب: " + m[2];
            },
          ],
          [
            /^(Waiting for orders\.\.\.|You are offline\.) Delivered so far: (\d+)$/,
            function (m) {
              return (
                (m[1] === "You are offline." ? "انت غير متصل." : "في انتظار طلبات...") +
                " تم توصيل: " +
                m[2]
              );
            },
          ],
          [
            /^(.+) \((\d+)\)$/,
            function (m) {
              return DISH[m[1]] ? DISH[m[1]] + " (" + m[2] + ")" : null;
            },
          ],
          [
            /^Welcome (.+)$/,
            function (m) {
              return "أهلاً " + m[1];
            },
          ],
          [
            /^Added (.+) to cart$/,
            function (m) {
              return "ضفنا " + m[1] + " للسلة";
            },
          ],
          [
            /^(\d+) EGP$/,
            function (m) {
              return E(m[1]);
            },
          ],
          [
            /^Balance: (\d+) EGP$/,
            function (m) {
              return "الرصيد: " + E(m[1]);
            },
          ],
          [
            /^Cart total: (\d+) EGP$/,
            function (m) {
              return "إجمالي السلة: " + E(m[1]);
            },
          ],
          [
            /^Cash on delivery: pay (\d+) EGP$/,
            function (m) {
              return "الدفع عند الاستلام: ادفع " + E(m[1]);
            },
          ],
          [
            /^Could not send: (.+)$/,
            function (m) {
              return "معرفناش نبعت: " + m[1];
            },
          ],
          [
            /^Could not place order: (.+)$/,
            function (m) {
              return "معرفناش نعمل الطلب: " + m[1];
            },
          ],
          [
            /^Could not accept: (.+)$/,
            function (m) {
              return "معرفناش نقبل: " + m[1];
            },
          ],
          [
            /^Could not update: (.+)$/,
            function (m) {
              return "معرفناش نحدّث: " + m[1];
            },
          ],
          [
            /^Could not update wallet: (.+)$/,
            function (m) {
              return "معرفناش نحدّث المحفظة: " + m[1];
            },
          ],
          [
            /^Reset link sent to (.+)$/,
            function (m) {
              return "بعتنا لينك تغيير كلمة المرور على " + m[1];
            },
          ],
          [
            /^Email sent to (.+?)\. Check your inbox and spam\.$/,
            function (m) {
              return "بعتنا إيميل على " + m[1] + ". بص في الإنبوكس والسبام.";
            },
          ],
          [
            /^Email sent to (.+)$/,
            function (m) {
              return "بعتنا إيميل على " + m[1];
            },
          ],
          [
            /^Permission denied while saving (.+)$/,
            function (m) {
              return "الإذن مرفوض وإحنا بنحفظ " + m[1];
            },
          ],
          [
            /^Prepared fresh by (.+)$/,
            function (m) {
              return "متحضّر طازة من " + m[1];
            },
          ],
          [
            /^Delivery price pending · App fee: (\d+) EGP$/,
            function (m) {
              return "سعر التوصيل لسه متحددش · رسوم التطبيق: " + E(m[1]);
            },
          ],
          [
            /^Not enough balance\\. Add (.+)$/,
            function (m) {
              return "الرصيد مش كفاية. ضيف " + m[1];
            },
          ],
          [
            /^· Rider: (.+)$/,
            function (m) {
              return "· المندوب: " + m[1];
            },
          ],
          [
            /^Rider Panel · (.+)$/,
            function (m) {
              return "لوحة المندوب · " + m[1];
            },
          ],
          [
            /^Could not load riders: (.+)$/,
            function (m) {
              return "معرفناش نحمّل المناديب: " + m[1];
            },
          ],
          [
            /^أوردرات لسه مفتوحة: (\d+)$/,
            function (m) {
              return "طلبات لسه مفتوحة: " + m[1];
            },
          ],
          [
            /^Delivered so far: (\d+)$/,
            function (m) {
              return "اتسلم لحد دلوقتي: " + m[1];
            },
          ],
          [
            /^Your fare: (\d+) EGP$/,
            function (m) {
              return "أجرتك: " + E(m[1]);
            },
          ],
          [
            /^Message (.+)$/,
            function (m) {
              return "كلم " + m[1];
            },
          ],
          [
            /^Vodafone Cash order waiting for payment confirmation \((\d+)\)(?: · (.+) EGP)?$/,
            function (m) {
              return "أوردر فودافون كاش مستني تأكيد الدفع (" + m[1] + ")" + (m[2] ? " · " + m[2] + " جنيه" : "");
            },
          ],
          [
            /^Order #(.+?) · (.+?) EGP · (.+)$/,
            function (m) {
              return "أوردر #" + m[1] + " · " + m[2] + " جنيه · " + (AR[m[3]] || m[3]);
            },
          ],
          [
            /^Order #(.+)$/,
            function (m) {
              return "أوردر #" + m[1];
            },
          ],
          [
            /^Order time: (.+)$/,
            function (m) {
              return "وقت الطلب: " + m[1];
            },
          ],
          [
            /^ID number: (.+)$/,
            function (m) {
              return "الرقم القومي: " + (AR[m[1]] || m[1]);
            },
          ],
          [
            /^Order #(.+) · (.+) EGP · Vodafone Cash$/,
            function (m) {
              return "طلب #" + m[1] + " · " + m[2] + " جنيه · فودافون كاش";
            },
          ],
          [
            /^(.+) EGP$/,
            function (m) {
              return m[1] + " جنيه";
            },
          ],
          [
            /^Same transfer number is used in another order \((.+)\)\. Check the Vodafone Cash statement before confirming\.$/,
            function (m) {
              return "نفس رقم العملية مستخدم في أوردر تاني (" + m[1] + "). راجع كشف فودافون كاش قبل التأكيد.";
            },
          ],
          [
            /^Blocked: the same transfer number is on order #(.+)\. Check the Vodafone Cash statement first\.$/,
            function (m) {
              return "مرفوض: نفس رقم العملية موجود في أوردر #" + m[1] + ". راجع كشف فودافون كاش الأول.";
            },
          ],
          [
            /^\. Check your inbox and spam\.$/,
            function () {
              return "· بص في الإنبوكس والسبام.";
            },
          ],
          [
            /^· Transfer no\. (.+)$/,
            function (m) {
              return "· رقم العملية " + m[1];
            },
          ],
        ];
        function tr(s) {
          var m = s.match(/^(\s*)([\s\S]*?)(\s*)$/),
            core = m[2];
          if (!core) return s;
          var out = null;
          if (AR.hasOwnProperty(core)) out = AR[core];
          else if (DISH.hasOwnProperty(core)) out = DISH[core];
          else
            for (var i = 0; i < RULES.length; i++) {
              var r = core.match(RULES[i][0]);
              if (r) {
                var v = RULES[i][1](r);
                if (v !== null) {
                  out = v;
                  break;
                }
              }
            }
          return out === null ? s : m[1] + out + m[3];
        }
        var lang = "en";
        try {
          lang = localStorage.getItem("mw_lang");
        } catch (e) {}
        var orig = new WeakMap(),
          last = new WeakMap(),
          busy = false,
          pend = false;
        function doNode(n) {
          var cur = n.nodeValue,
            o = orig.get(n);
          if (o === undefined || (last.get(n) !== undefined && cur !== last.get(n))) o = cur;
          orig.set(n, o);
          var v = lang === "ar" ? tr(o) : o;
          if (n.nodeValue !== v) n.nodeValue = v;
          last.set(n, v);
        }
        function doAttr(e, a) {
          var k = "data-en-" + a,
            cur = e.getAttribute(a),
            o = e.getAttribute(k);
          if (
            o === null ||
            (e.__lastAttr && e.__lastAttr[a] !== undefined && cur !== e.__lastAttr[a])
          ) {
            o = cur;
            e.setAttribute(k, o);
          }
          var v = lang === "ar" ? PH[o] || tr(o) : o;
          if (cur !== v) e.setAttribute(a, v);
          (e.__lastAttr = e.__lastAttr || {})[a] = v;
        }
        function apply() {
          busy = true;
          var root = document.body;
          var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null),
            n,
            list = [];
          while ((n = w.nextNode())) {
            var p = n.parentNode;
            if (
              !p ||
              p.tagName === "SCRIPT" ||
              p.tagName === "STYLE" ||
              p.id === "LOG" ||
              p.id === "RECT"
            )
              continue;
            if (!n.nodeValue.trim()) continue;
            list.push(n);
          }
          list.forEach(doNode);
          document
            .querySelectorAll("input[placeholder],textarea[placeholder]")
            .forEach(function (e) {
              doAttr(e, "placeholder");
            });
          var t = document.querySelector("title");
          document.documentElement.setAttribute("lang", lang);
          document.documentElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
          document.body.classList.toggle("ar", lang === "ar");
          var b = document.getElementById("langbtn");
          if (b) b.textContent = lang === "ar" ? "English" : "العربية";
          busy = false;
        }
        function sched() {
          if (pend) return;
          pend = true;
          requestAnimationFrame(function () {
            pend = false;
            ensureBtn();
            if (lang === "en") return;
            apply();
          });
        }
        function ensureBtn() {
          if (document.getElementById("langbtn")) return;
          var hl = document.querySelector(".header-link");
          if (!hl) return;
          var a = document.createElement("button");
          a.id = "langbtn";
          a.type = "button";
          a.className = "langbtn";
          a.textContent = lang === "ar" ? "English" : "العربية";
          a.addEventListener(
            "click",
            function (e) {
              e.preventDefault();
              e.stopPropagation();
              lang = lang === "ar" ? "en" : "ar";
              try {
                localStorage.setItem("mw_lang", lang);
              } catch (x) {}
              apply();
            },
            true,
          );
          hl.appendChild(a);
        }
        var mo = new MutationObserver(function () {
          if (!busy) sched();
        });
        function start() {
          mo.observe(document.body, {
            childList: true,
            subtree: true,
            characterData: true,
            attributes: true,
            attributeFilter: ["placeholder"],
          });
          sched();
        }
        if (document.body) start();
        else document.addEventListener("DOMContentLoaded", start);
        window.mishwarLang = function (l) {
          lang = l;
          try {
            localStorage.setItem("mw_lang", l);
          } catch (x) {}
          apply();
        };
      })();
    

      (function () {
        var hdr = document.querySelector(".header");
        if (!hdr || hdr.querySelector(".mwbtn")) return;
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "mwbtn";
        btn.setAttribute("aria-label", "Menu");
        btn.setAttribute("aria-expanded", "false");
        hdr.appendChild(btn);
        var cart = document.getElementById("cartlink");
        if (cart && cart.parentNode !== hdr) hdr.insertBefore(cart, btn);
        function setOpen(on) {
          hdr.classList.toggle("mwopen", !!on);
          btn.classList.toggle("mwx", !!on);
          btn.setAttribute("aria-expanded", on ? "true" : "false");
          btn.setAttribute("aria-label", on ? "Close menu" : "Menu");
        }
        btn.addEventListener("click", function (e) {
          e.preventDefault();
          e.stopPropagation();
          setOpen(!hdr.classList.contains("mwopen"));
        });
        document.addEventListener(
          "click",
          function (e) {
            if (!hdr.classList.contains("mwopen")) return;
            if (hdr.contains(e.target)) {
              var hit = e.target.closest && e.target.closest(".header-link a, .header-link button");
              if (hit && hit.id !== "hgo") setTimeout(function () { setOpen(false); }, 0);
              return;
            }
            setOpen(false);
          },
          true
        );
        window.addEventListener("hashchange", function () { setOpen(false); });
        var mq = window.matchMedia("(max-width: 900px)");
        function onMq() {
          if (!mq.matches) setOpen(false);
        }
        if (mq.addEventListener) mq.addEventListener("change", onMq);
        else if (mq.addListener) mq.addListener(onMq);
      })();

/* =========================================================================
   [v26] صور الأكل: نسخة WebP أصغر (400w للكارت، 700w لصفحة الصنف)
   نفس الشكل بالظبط — بس الوزن أقل بكتير، فالصور تظهر أسرع على النت البطيء.
   ========================================================================= */
(function () {
  function up(im) {
    if (!im || im.getAttribute("data-mwph")) return;
    var src = im.getAttribute("src") || "";
    var m = src.match(/^(.*)\.(jpe?g|png)(\?.*)?$/i);
    if (!m) return;
    im.setAttribute("data-mwph", "1");
    var hero = !!(im.closest && im.closest(".pdp"));
    var webp = m[1] + (hero ? "-700.webp" : "-400.webp") + (m[3] || "");
    im.addEventListener("error", function () {
      this.removeAttribute("data-mwph");
      this.src = src;
    }, { once: true });
    im.src = webp;
  }
  function upLogo(im) {
    if (!im || im.getAttribute("data-mwlg")) return;
    var src = im.getAttribute("src") || "";
    if (!/\.png$/i.test(src)) return;
    /* بس الصور اللي عندها نسخة WebP فعلًا */
    if (!/^images\/shops\//.test(src) && !/^images\/b[1-6]\.png$/i.test(src)) return;
    im.setAttribute("data-mwlg", "1");
    im.addEventListener("error", function () {
      this.removeAttribute("data-mwlg");
      this.src = src;
    }, { once: true });
    im.src = src.replace(/\.png$/i, ".webp");
  }
  function scan(root) {
    var scope = root || document;
    if (!scope.querySelectorAll) return;
    var list = scope.querySelectorAll("img.ph-fg");
    for (var i = 0; i < list.length; i++) up(list[i]);
    var logos = scope.querySelectorAll(".rest-card img.lg");
    for (var j = 0; j < logos.length; j++) upLogo(logos[j]);
  }
  if (document.readyState !== "loading") scan(document);
  else document.addEventListener("DOMContentLoaded", function () { scan(document); });
  new MutationObserver(function (muts) {
    for (var i = 0; i < muts.length; i++) {
      var added = muts[i].addedNodes || [];
      for (var j = 0; j < added.length; j++) {
        var n = added[j];
        if (n.nodeType !== 1) continue;
        if (n.matches && n.matches("img.ph-fg")) up(n);
        else if (n.matches && n.matches(".rest-card img.lg")) upLogo(n);
        else if (n.querySelectorAll) scan(n);
      }
    }
  }).observe(document.documentElement, { childList: true, subtree: true });
})();
