/**
 * موقع الشيخ للحلويات
 * ---------------------------------------------------------------------------
 * إعدادات سريعة — هذا هو المكان الوحيد لتغيير رقم الهاتف وواتساب.
 * بعد التعديل، ستتغير أزرار الاتصال والواتساب والنص المعروض تلقائيًا.
 */

const SITE_SETTINGS = Object.freeze({
  phoneDisplay: '0919850139',
  phoneTel: '+218919850139',
  whatsappNumber: '218919850139',
  orderBusinessName: 'الشيخ للحلويات',
});

const MENU_PAGE_SIZE = 12;
const SEARCH_DEBOUNCE_MS = 180;
const PACKING_STEP = 5;
const INITIAL_PACKING_VALUE = 5;
const LOGO_IMAGE = 'images/brand-mark.webp';
const CART_STORAGE_KEY = 'alsheikh-cart-v1';
const MAX_CART_LINE_COUNT = 99;
const MAX_KG_ORDER_VALUE = 5000;
const MAX_NON_KG_QUANTITY = 99;
const STORE_TIME_ZONE = 'Africa/Tripoli';
const STORE_OPENING_HOURS = Object.freeze({
  regular: { opens: 9 * 60, closes: 22 * 60 },
  friday: { opens: 15 * 60 + 30, closes: 22 * 60 },
});
const MONEY_FORMATTER = new Intl.NumberFormat('ar-LY', {
  maximumFractionDigits: 2,
});
const WEIGHT_FORMATTER = new Intl.NumberFormat('ar-LY', {
  maximumFractionDigits: 1,
});

// هويتا قسمي المشروبات والقهوة في «مختبر النكهات» (نصوص الواجهة فقط).
const CRAFT_THEMES = Object.freeze({
  fresh: Object.freeze({
    kicker: '🍹 مختبر المشروبات',
    flag: 'نكهات على ذوقك',
    cta: 'خصّص مشروبك',
    bannerIcon: '🍹',
    bannerTitle: 'نكهات منعشة على ذوقك',
    bannerText: 'موهيتو كلاسيك، ردبول وسفن أب... اختر نكهاتك (أناناس، فراولة، مانجو، باشن فروت) والحجم والثلج، ونجهّزها كما تحب. السعر يُؤكَّد عبر واتساب.',
    bannerTags: ['أناناس', 'فراولة', 'مانجو', 'باشن فروت', 'توت', 'نعناع كلاسيك'],
    picks: ['موهيتو ردبول', 'موهيتو سفن أب'],
    addLabel: 'أضف مشروبك إلى السلة',
    chefTitle: 'اقتراحات الشيف لمشروبك',
    presets: Object.freeze([
      { label: 'موهيتو فراولة بالنعناع', icon: '🌿', picks: { 'النكهة': ['فراولة', 'نعناع كلاسيك'], 'الثلج': ['ثلج عادي'], 'الحجم': ['كبير'] } },
      { label: 'موهيتو أناناس وليمون', icon: '🍍', picks: { 'النكهة': ['أناناس', 'ليمون'], 'الثلج': ['ثلج زيادة'], 'الحجم': ['وسط'] } },
      { label: 'برتقال بنعناع وعسل', icon: '🍊', picks: { 'لمسة إضافية': ['نعناع', 'عسل'], 'السكر': ['خفيف'], 'الحجم': ['وسط'] } },
      { label: 'أناناس بلمسة عسل', icon: '🥤', picks: { 'لمسة إضافية': ['نعناع', 'عسل'], 'السكر': ['خفيف'], 'الحجم': ['كبير'] } },
      { label: 'كوكتيل بالفواكه', icon: '🍹', picks: { 'الإضافات': ['فراولة', 'موز', 'آيس كريم'], 'الحجم': ['كبير'] } },
      { label: 'مانجو بالنعناع', icon: '🥭', picks: { 'لمسة إضافية': ['نعناع', 'قطع مانجو'], 'السكر': ['خفيف'], 'الحجم': ['كبير'] } },
      { label: 'ليمون فراولة', icon: '🍋', picks: { 'نكهة إضافية': ['فراولة'], 'السكر': ['خفيف'], 'الحجم': ['وسط'] } },
    ]),
  }),
  coffee: Object.freeze({
    kicker: '☕ مختبر النكهات',
    flag: 'اختر نكهتك',
    cta: 'خصّص طلبك',
    bannerIcon: '☕',
    bannerTitle: 'اختر نكهتك… والباقي علينا',
    bannerText: 'كراميل، فانيلا، لوتس، بندق، فستق... اختر النكهة والحجم والحليب والإضافات لأي صنف من القهوة والحلويات، وسنحضّره على مزاجك. السعر يُؤكَّد عبر واتساب.',
    bannerTags: ['كراميل', 'فانيلا', 'لوتس', 'بندق', 'فستق', 'شوكولاتة'],
    picks: ['كابتشينو', 'كريب'],
    addLabel: 'أضف طلبك إلى السلة',
    chefTitle: 'اقتراحات الشيف لطلبتك',
    presets: Object.freeze([
      { label: 'كابتشينو لوتس', icon: '🍮', picks: { 'النكهة': ['لوتس'], 'الحليب': ['حليب عادي'], 'الحجم': ['وسط'] } },
      { label: 'لاتيه كراميل مثلج', icon: '🧋', picks: { 'النكهة': ['كراميل'], 'التقديم': ['مثلج'], 'الحليب': ['حليب عادي'] } },
      { label: 'إسبريسو بندق دبل', icon: '☕', picks: { 'النكهة': ['بندق'], 'الحجم': ['دبل'], 'السكر': ['سكر قليل'] } },
      { label: 'كريب لوتس وفراولة', icon: '🍓', picks: { 'الصوص': ['لوتس'], 'الإضافات': ['فراولة', 'كريمة'] } },
      { label: 'وافل شوكولاتة وموز', icon: '🧇', picks: { 'الصوص': ['شوكولاتة'], 'الإضافات': ['موز', 'آيس كريم'] } },
      { label: 'ميني بانكيك عسل', icon: '🍯', picks: { 'الصوص': ['عسل'], 'الإضافات': ['مكسرات', 'موز'] } },
      { label: 'بريوش شوكولاتة ولوتس', icon: '🥐', picks: { 'الحشوة': ['شوكولاتة', 'لوتس'], 'الإضافات': ['مكسرات'] } },
    ]),
  }),
});

// ترتيب العرض: غيّر order للمجموعة أو للصنف؛ الرقم الأصغر يظهر أولاً.
// عند توفر صورة جديدة، اكتب مسارها وامتدادها داخل image، مثال: image: 'images/نواشف/اسم الصنف.webp'.
// استخدم WebP للصور الجديدة لأنه أخف وأسرع في تحميل المنيو.
// الحقل الفارغ يعرض شعار الشيخ تلقائيًا إلى أن تُضاف الصورة.
const PRODUCT_DATA = {
  'النواشف': {
    order: 1,
    unit: 'kg',
    products: [
      { order: 1, name: 'عبمبر لوز طرابلسي', price: 65, image: 'images/نواشف/عبمبر لوز طرابلسي.webp' },
      { order: 2, name: 'عبمبر مخلط لوز وكاكاوية', price: 45, image: 'images/نواشف/عبمبر لوز طرابلسي.webp' },
      { order: 3, name: 'عبمبر جوز الهند', price: 45, image: 'images/نواشف/عبمبر جوز الهند.webp' },
      { order: 4, name: 'عبمبر لوز معسل', price: 75, image: 'images/نواشف/عبمبر لوز معسل.webp' },
      { order: 5, name: 'عبمبر بندق معسل', price: 88, image: 'images/نواشف/عبمبر بندق معسل.webp' },
      { order: 6, name: 'غريبة بندق', price: 40, image: 'images/نواشف/غريبة بندق.webp' },
      { order: 7, name: 'كعك زهر', price: 30, image: 'images/نواشف/كعك زهر.webp' },
      { order: 8, name: 'مميلحة عادية', price: 30, image: 'images/نواشف/مميلحة شجرة.webp' },
      { order: 9, name: 'مرسيدس', price: 40, image: 'images/نواشف/مرسيدس.webp' },
      { order: 10, name: 'غريبة لوز', price: 35, image: 'images/حوافظ/حافظة غريبة لوز.webp' },
      { order: 11, name: 'غريبة طحينية', price: 45, image: 'images/نواشف/غريبة طحينية.webp' },
      { order: 13, name: 'غريبة معسلة', price: 35, image: 'images/نواشف/غريبة معسلة.webp' },
      { order: 14, name: 'كعك ملون', price: 30, image: 'images/حوافظ/حافظة كعك ملون.webp' },
      { order: 14, name: 'كعك كنافة', price: 30, image: 'images/حوافظ/حافظة كعك كنافة.webp' },
      { order: 15, name: 'مميلحة تمر', price: 30, image: 'images/نواشف/مميلحة تمر.webp' },
      { order: 16, name: 'قرينات لوتس', price: 35, image: 'images/حوافظ/حافظة قرينات لوتس.webp' },
      { order: 17, name: 'قرينات كورنفلكس', price: 35, image: 'images/حوافظ/قرينات كورن فلكس.webp' },
      { order: 16, name: 'قرينات كاكاوية', price: 35, image: 'images/حوافظ/قرينات كاكاوية.webp' },
      { order: 18, name: 'كعك لوز كاكاو', price: 30, image: 'images/نواشف/كعك لوز كاكاو.webp' },
      { order: 19, name: 'كعك لوز أبيض', price: 30, image: 'images/نواشف/كعك لوز أبيض.webp' },
      { order: 20, name: 'كعك معسل', price: 30, image: 'images/نواشف/كعك معسل.webp' },
      { order: 23, name: 'قرينات شوكولاتة سودة', price: 35, image: 'images/حوافظ/قرينات شوكولاتة سودة.webp' },
      { order: 24, name: 'قرينات شوكولاتة بيضاء', price: 35, image: 'images/حوافظ/قرينات شوكولاتة بيض.webp' },
      { order: 24, name: 'قرينات سكر', price: 35, image: 'images/نواشف/قرينات سكر.webp' },
      { order: 25, name: 'قرينات لوز', price: 45, image: 'images/حوافظ/قرينات لوز.webp' },
      { order: 26, name: 'أصابع كورنفلكس', price: 35, image: 'images/حوافظ/أصابع كورن فلكس.webp' },
      { order: 27, name: 'غريبة حلقوم', price: 30, image: 'images/نواشف/غريبة حلقوم.webp' },
      { order: 28, name: 'كعك قرفة', price: 30, image: 'images/نواشف/كعك قرفة.webp' },
    ],
  },
  'شرقي': {
    order: 2,
    unit: 'kg',
    products: [
      { order: 1, name: 'خاتم فستق', price: 80, image: 'images/شرقي/خاتم فستق.webp' },
      { order: 2, name: 'خاتم لوز', price: 60, image: 'images/شرقي/خاتم لوز.webp' },
      { order: 3, name: 'رول لوز', price: 60, image: 'images/شرقي/رول لوز.webp' },
      { order: 4, name: 'رول فستق', price: 80, image: 'images/شرقي/رول فستق.webp' },
      { order: 6, name: 'أساور فستق', price: 120, image: 'images/شرقي/اساور فستق.webp' },
      { order: 7, name: 'أساور لوز', price: 100, image: 'images/شرقي/أساور لوز.webp' },
      { order: 8, name: 'أصابع لوز', price: 100, image: 'images/شرقي/أصابع لوز فردية.webp' },
      { order: 9, name: 'أصابع فستق', price: 120, image: 'images/شرقي/أصابع فستق.webp' },
      { order: 10, name: 'أصابع لوز زوجية', price: 60, image: 'images/شرقي/أصابع لوز زوجية.webp' },
      { order: 12, name: 'أصابع فستق زوجية', price: 80, image: 'images/شرقي/أصابع فستق زوجية.webp' },
      { order: 13, name: 'بقلاوة طرابلسية', price: 120, image: 'images/شرقي/بقلاوة لوز.webp' },
      { order: 14, name: 'بقلاوة شرقية', price: 95, image: 'images/شرقي/بقلاوة لوز.webp' },
      { order: 15, name: 'بقلاوة كاكاوية', price: 55, image: 'images/شرقي/بقلاوة كاكاوية.webp' },
      
    ],
  },
  'كيكات': {
    order: 4,
    unit: 'piece',
    products: [
      { order: 1, name: 'كنافة شوكولاتة', price: 4, image: 'images/كيكات/كنافة شوكولاتة.webp' },
      { order: 2, name: 'كيكة جيلاطي', price: 7, image: 'images/كيكات/كيكة جيلاطي.webp' },
      { order: 3, name: 'كيكة أوريو', price: 5, image: 'images/كيكات/كيكة أوريو.webp' },
      { order: 4, name: 'كيكة تشيز فستق', price: 7, image: 'images/كيكات/كيكة تشيز فستق.webp' },
      { order: 5, name: 'كيكة تشيز توت', price: 7, image: 'images/كيكات/كيكة تشيز كيك توت.webp' },
      { order: 6, name: 'كيكة بلريش', price: 30, image: 'images/كيكات/كيكة بلريش.webp' },
      { order: 6, name: 'كيكة بلريش كبيرة', price: 40, image: 'images/كيكات/كيكة بلريش.webp' },
      { order: 7, name: 'كيكة جافا', price: 14, image: 'images/كيكات/كيكة جافا.webp' },
      { order: 8, name: 'باسطي', price: 1.5, image: 'images/كيكات/باسطي.webp' },
      { order: 9, name: 'كيكة سنيكرز', price: 6, image: 'images/كيكات/كيكة سنيكرز.webp' },
      { order: 10, name: 'كيكة شوكلاتة صغيرة', price: 75, image: 'images/كيكات/كيكة شوكلاتة.webp' },
      { order: 11, name: 'كيكة شوكلاتة متوسطة', price: 100, image: 'images/كيكات/كيكة شوكلاتة.webp' },
      { order: 12, name: 'كيكة كريمة صغيرة', price: 70, image: 'images/كيكات/كيكة كريمة.webp' },
      { order: 13, name: 'كيكة كريمة متوسطة', price: 90, image: 'images/كيكات/كيكة كريمة.webp' },
      { order: 14, name: 'كيكة كراميل ولوز', price: 5, image: 'images/كيكات/كيكة كراميل ولوز.webp' },
      { order: 15, name: 'كيكة كرز', price: 6, image: 'images/كيكات/كيكة كرز.webp' },
      { order: 16, name: 'كيكة لوتس', price: 7, image: 'images/كيكات/كيكة لوتس.webp' },
      { order: 17, name: 'كيكة نوقا كاكاوية', price: 6, image: 'images/كيكات/كيكة نوقا كاكاوية.webp' },
      { order: 18, name: 'مالفي', price: 1.5, image: 'images/كيكات/مالفي.webp' },
      { order: 19, name: 'مالفي شوكلاتة', price: 2, image: 'images/كيكات/مالفي شوكلاتة.webp' },
      { order: 20, name: 'ميني كيك بندق شوكلاتة', price: 6, image: 'images/كيكات/ميني كيك بندق.webp' },
      { order: 20, name: 'ميني كيك بندق فراولة', price: 6, image: 'images/كيكات/ميني كيك بندق2.webp' },
    ],
  },
  'حوافظ': {
    order: 3,
    unit: 'box',
    products: [
      { order: 1, name: 'مقروض طبيعي', price: 20, image: 'images/حوافظ/مقروض.webp' },
      { order: 2, name: 'مقروض عادي', price: 17, image: 'images/حوافظ/مقروض.webp' },
      { order: 3, name: 'كعك حلو', price: 14, image: 'images/حوافظ/كعك حلو.webp' },
      { order: 4, name: 'كعك مالح', price: 14, image: 'images/حوافظ/كعك مالح.webp' },
      { order: 7, name: 'قرينات كورن فلكس', price: 16, image: 'images/حوافظ/قرينات كورن فلكس.webp' },
      { order: 8, name: 'قرينات كاكاوية', price: 16, image: 'images/حوافظ/قرينات كاكاوية.webp' },
      { order: 9, name: 'قرينات لوتس', price: 17, image: 'images/حوافظ/حافظة قرينات لوتس.webp' },
      { order: 10, name: 'قرينات لوز', price: 20, image: 'images/حوافظ/قرينات لوز.webp' },
      { order: 11, name: 'أصابع بريستيج', price: 18, image: 'images/حوافظ/أصابع بريستيج.webp' },
      { order: 12, name: 'سابلي بستاشيو', price: 19, image: 'images/حوافظ/حافظة سابلي بستاشيو.webp' },
      { order: 13, name: 'كعك فيريرو', price: 18, image: 'images/حوافظ/حافظة كعك فيريرو أبيض.webp' },
      { order: 14, name: 'حذوة لوز', price: 17, image: 'images/حوافظ/حذوة لوز.webp' },
      { order: 15, name: 'كعك شوش ورد', price: 16, image: 'images/حوافظ/حافظة غريبة شوش ورد.webp' },
      { order: 18, name: 'كعك ملبس شوكولاتة', price: 16, image: 'images/حوافظ/كعك ملبس شوكلاتة.webp' },
      { order: 20, name: 'سابلي مربى', price: 16, image: 'images/حوافظ/حافظة سابلي مربى.webp' },
      { order: 22, name: 'كوكيز شوكولاتة', price: 17, image: 'images/حوافظ/حافظة كوكيز.webp' },
      { order: 23, name: 'كوكيز لوز', price: 18, image: 'images/حوافظ/حافظة كوكيز لوز.webp' },
      { order: 24, name: 'برازق', price: 18, image: 'images/حوافظ/حافظة برازق.webp' },
      { order: 28, name: 'كعك ملون', price: 15, image: 'images/حوافظ/حافظة كعك ملون.webp' },
      { order: 29, name: 'مميلحة شجرة', price: 15, image: 'images/نواشف/مميلحة شجرة.webp' },
      { order: 30, name: 'غريبة حلقوم', price: 15, image: 'images/نواشف/غريبة حلقوم.webp' },
      { order: 31, name: 'بيتيفور', price: 16, image: 'images/حوافظ/بيتيفور.webp' },
      { order: 32, name: 'سابلي خزايني', price: 17, image: 'images/حوافظ/حافظة سابلي خزايني.webp' },
      { order: 36, name: 'أصابع شوكولاتة', price: 19, image: 'images/حوافظ/حافظة اصابع شوكلاتة بيض.webp' },
      { order: 38, name: 'كعك لوز', price: 15, image: 'images/حوافظ/كعك لوز.webp' },
      { order: 40, name: 'مميلحة فرارة بالتمر', price: 15, image: 'images/نواشف/مميلحة تمر.webp' },
      { order: 42, name: 'قرينات شوكولاتة بيضاء', price: 17, image: 'images/حوافظ/قرينات شوكولاتة بيض.webp' },
      { order: 43, name: 'قرينات شوكولاتة سودة', price: 17, image: 'images/حوافظ/قرينات شوكولاتة سودة.webp' },
      { order: 44, name: 'أصابع كورن فلكس', price: 17, image: 'images/حوافظ/أصابع كورن فلكس.webp' },
      { order: 45, name: 'معمول تمر', price: 18, image: 'images/حوافظ/معمول تمر.webp' },
      { order: 46, name: 'حافظة سلة لوز', price: 22, image: 'images/حوافظ/حافظة سلة لوز.webp' },
    ],
  },
  'حلويات بالقطعة': {
    order: 6,
    unit: 'piece',
    products: [
      { order: 1, name: 'سمسمية', price: 2.5, image: 'images/حلويات بالقطعة/سمسمية.webp' },
      { order: 2, name: 'مقروض طبيعي', price: 1.75, image: 'images/حوافظ/مقروض.webp' },
      { order: 3, name: 'مقروض عادي', price: 1.5, image: 'images/حوافظ/مقروض.webp' },
      { order: 4, name: 'صدفة لوز', price: 5, image: 'images/حلويات بالقطعة/صدفة لوز.webp' },
      { order: 5, name: 'جزرة فستق', price: 6, image: 'images/حلويات بالقطعة/جزرة فستق.webp' },
    ],
  },
  'شوكولاتة': {
    order: 5,
    unit: 'kg',
    products: [
      { order: 1, name: 'شوكولاتة ميلبون ديزاير', price: 65, image: 'images/شوكلاتة/شوكولاتة ميلبون ديزاير.webp' },
      { order: 2, name: 'شوكولاتة ميلبون', price: 100, image: 'images/شوكلاتة/شكللاطة ميلبون .webp' },
      { order: 3, name: 'شوكولاتة ميلبون أصابع', price: 100, image: 'images/شوكلاتة/شكلاطة ميلبون أصابع.webp' },
      { order: 4, name: 'شوكولاتة ميلبون بسكويت', price: 100, image: 'images/شوكلاتة/شكلاطة ميلبون بسكويت.webp' },
      { order: 5, name: 'Melbon Baby Boy', price: 100, image: 'images/شوكلاتة/Melbon Baby Boy.webp' },
      { order: 6, name: 'شوكولاتة ميلبون كراميل ولوز', price: 100, image: 'images/شوكلاتة/شكلاطة ميلبون كراميل ولوز.webp' },
      { order: 7, name: 'شوكولاتة ميلبون كيندر', price: 100, image: 'images/شوكلاتة/شكلاطة ميلبون كيندر.webp' },
      { order: 8, name: 'شوكولاتة ميلبون وردة', price: 100, image: 'images/شوكلاتة/شكلاطة ميلبون وردة.webp' },
      { order: 9, name: 'Melbon Baby Girl', price: 100, image: 'images/شوكلاتة/Melbon Baby Girl.webp' },
      { order: 10, name: 'شوكولاتة لايكا الإيطالية', price: 95, image: 'images/شوكلاتة/شوكولاتة لايكا الإيطالية.webp' },
      { order: 11, name: '(توزيعات مواليد بنات) - Laica Baby Girl', price: 95, image: 'images/شوكلاتة/Laica Baby Girl.webp' },
      { order: 12, name: 'شوكولاتة سويت مومنتس بالبندق', price: 65, image: 'images/شوكلاتة/شوكولاتة سويت مومنتس بالبندق.webp' },
      { order: 13, name: 'شوكولاتة فانيلي ترافلز', price: 100, image: 'images/شوكلاتة/شوكولاتة فانيلي ترافلز.webp' },
      { order: 14, name: 'شوكولاتة فرحتي', price: 40, image: 'images/شوكلاتة/شكلاطة فرحتي.webp' },
    ],
  },
  'لوزيات': {
    order: 7,
    unit: 'piece',
    products: [
      { order: 1, name: 'أصابع شوكولاتة بحشوة الكيك المقرمش', price: 4, image: 'images/لوزيات/أصابع شوكولاتة بحشوة الكيك المقرمش.webp' },
      { order: 2, name: 'برالين شوكولاتة بيضاء بحشوة الفستق', price: 4, image: 'images/لوزيات/برالين شوكولاتة بيضاء بحشوة الفستق.webp' },
      { order: 3, name: 'برالين شوكولاتة داكنة ثلاثي', price: 4, image: 'images/لوزيات/برالين شوكولاتة داكنة ثلاثي.webp' },
      { order: 4, name: 'برالين شوكولاتة داكنة', price: 4, image: 'images/لوزيات/برالين شوكولاتة داكنة.webp' },
      { order: 5, name: 'تارت شوكولاتة السنيكرز', price: 4, image: 'images/لوزيات/تارت شوكولاتة السنيكرز.webp' },
      { order: 6, name: 'تارت شوكولاتة الكيندر', price: 4, image: 'images/لوزيات/تارت شوكولاتة الكيندر.webp' },
      { order: 7, name: 'تارت شوكولاتة اللوتس', price: 4, image: 'images/لوزيات/تارت شوكولاتة اللوتس.webp' },
      { order: 8, name: 'تارت شوكولاتة بيضاء بحشوة الكراميل', price: 4, image: 'images/لوزيات/تارت شوكولاتة بيضاء بحشوة الكراميل.webp' },
      { order: 9, name: 'ترافل شوكولاتة بالكراميل', price: 4, image: 'images/لوزيات/ترافل شوكولاتة بالكراميل.webp' },
      { order: 10, name: 'شوكولاتة بحشوة اللوتس وكريمة الشوكولاتة', price: 4, image: 'images/لوزيات/شوكولاتة بحشوة اللوتس وكريمة الشوكولاتة.webp' },
      { order: 11, name: 'شوكولاتة بيضاء بحشوة الفستق والكراميل', price: 4, image: 'images/لوزيات/شوكولاتة بيضاء بحشوة الفستق والكراميل.webp' },
      { order: 12, name: 'شوكولاتة بيضاء بحشوة الفستق', price: 4, image: 'images/لوزيات/شوكولاتة بيضاء بحشوة الفستق.webp' },
      { order: 13, name: 'قطع شوكولاتة داكنة', price: 4, image: 'images/لوزيات/قطع شوكولاتة داكنة.webp' },
      { order: 14, name: 'قوالب شوكولاتة بحشوة كريمة الشوكولاتة', price: 4, image: 'images/لوزيات/قوالب شوكولاتة بحشوة كريمة الشوكولاتة.webp' },
      { order: 15, name: 'كرانشي شوكولاتة', price: 4, image: 'images/لوزيات/كرانشي شوكولاتة.webp' },
    ],
  },
  'مشروبات وعصائر': {
    order: 8,
    unit: 'piece',
    products: [
      {
        order: 1, name: 'عصير برتقال طازج', price: null, image: 'images/مشروبات وعصائر/عصير برتقال طازج.webp',
        craft: {
          icon: '🍊',
          desc: 'برتقال طبيعي يُعصر عند الطلب، منعش وغني بفيتامين C — لذيذ مع الثلج وقليل من السكر.',
          intro: 'برتقال طازج على مزاجك: اختر الحجم والسكر ولمسة إضافية بسيطة.',
          groups: [
            { label: 'الحجم', icon: '🥤', single: true, options: ['وسط', 'كبير'] },
            { label: 'السكر', icon: '🍬', single: true, options: ['عادي', 'خفيف', 'بدون سكر'] },
            { label: 'لمسة إضافية', icon: '✨', hint: 'حتى خيارين', max: 2, options: ['نعناع', 'قطع برتقال', 'زنجبيل', 'عسل'] },
          ],
        },
      },
      {
        order: 2, name: 'عصير مانجو طازج', price: null, badge: 'جديد', image: 'images/مشروبات وعصائر/عصير مانجو طازج.webp',
        craft: {
          icon: '🥭',
          desc: 'مانجو استوائية ناضجة بقوام غني ونكهة حلوة طبيعية؛ اختر حجمك ومستوى السكر.',
          intro: 'مانجو استوائية بطعمها الطبيعي، واختيارك للحجم والسكر ولمسة إضافية.',
          groups: [
            { label: 'الحجم', icon: '🥤', single: true, options: ['وسط', 'كبير'] },
            { label: 'السكر', icon: '🍬', single: true, options: ['عادي', 'خفيف', 'بدون سكر'] },
            { label: 'لمسة إضافية', icon: '✨', hint: 'حتى خيارين', max: 2, options: ['قطع مانجو', 'نعناع', 'ليمون', 'عسل'] },
          ],
        },
      },
      {
        order: 3, name: 'عصير أناناس طازج', price: null, badge: 'جديد', image: 'images/مشروبات وعصائر/عصير أناناس طازج.webp',
        craft: {
          icon: '🍍',
          desc: 'أناناس منعش بطعم حلو وحامض خفيف، يُقدَّم باردًا مع لمسة نعناع إن أحببت.',
          intro: 'أناناس منعش، واختيارك للحجم والسكر واللمسة الإضافية.',
          groups: [
            { label: 'الحجم', icon: '🥤', single: true, options: ['وسط', 'كبير'] },
            { label: 'السكر', icon: '🍬', single: true, options: ['عادي', 'خفيف', 'بدون سكر'] },
            { label: 'لمسة إضافية', icon: '✨', hint: 'حتى خيارين', max: 2, options: ['قطع أناناس', 'نعناع', 'ليمون', 'عسل'] },
          ],
        },
      },
      {
        order: 4, name: 'كوكتيل فواكه', price: null, image: 'images/مشروبات وعصائر/كوكتيل فواكه.webp',
        craft: {
          icon: '🍹',
          desc: 'مزيج فواكه طازجة ملوّن وغني بالقطع المنعشة، ويمكنك إضافة آيس كريم أو كريمة.',
          intro: 'تشكيلة فواكه منعشة، أضف ما تحب من الإضافات واختر الحجم.',
          groups: [
            { label: 'الحجم', icon: '🥤', single: true, options: ['وسط', 'كبير'] },
            { label: 'الإضافات', icon: '🍓', hint: 'حتى 3 إضافات', max: 3, options: ['موز', 'فراولة', 'مانجو', 'أناناس', 'آيس كريم', 'كريمة', 'مكسرات'] },
            { label: 'السكر', icon: '🍬', single: true, options: ['عادي', 'خفيف', 'بدون سكر'] },
          ],
        },
      },
      {
        order: 5, name: 'ليمون ونعناع', price: null, image: 'images/مشروبات وعصائر/ليمون ونعناع.webp',
        craft: {
          icon: '🍋',
          desc: 'ليمون حامض منعش مع نعناع أخضر ورائحة زكية؛ خفيف ومثالي للأجواء الحارة.',
          intro: 'انتعاش الليمون بالنعناع، مع نكهات إضافية اختيارية وحجم وسكر على ذوقك.',
          groups: [
            { label: 'الحجم', icon: '🥤', single: true, options: ['وسط', 'كبير'] },
            { label: 'نكهة إضافية', icon: '✨', hint: 'حتى نكهتين', max: 2, options: ['فراولة', 'أناناس', 'مانجو', 'باشن فروت', 'توت', 'نعناع إضافي'] },
            { label: 'السكر', icon: '🍬', single: true, options: ['عادي', 'خفيف', 'بدون سكر'] },
          ],
        },
      },
      {
        order: 6, name: 'موهيتو', price: null, image: 'images/مشروبات وعصائر/موهيتو.webp',
        craft: {
          icon: '🌿',
          desc: 'موهيتو كلاسيك بليمون ونعناع وصودا منعشة، اختر نكهاتك المفضلة ودرجة الثلج.',
          intro: 'موهيتو كلاسيك منعش: اختر النكهات والحجم والثلج على ذوقك.',
          groups: [
            { label: 'النكهة', icon: '✨', hint: 'حتى 3 نكهات', max: 3, options: ['نعناع كلاسيك', 'فراولة', 'أناناس', 'مانجو', 'باشن فروت', 'توت', 'ليمون'] },
            { label: 'الحجم', icon: '🥤', single: true, options: ['وسط', 'كبير'] },
            { label: 'الثلج', icon: '🧊', single: true, options: ['ثلج عادي', 'ثلج زيادة', 'بدون ثلج'] },
          ],
        },
      },
      {
        order: 7, name: 'موهيتو ردبول', price: null, badge: 'جديد', image: 'images/مشروبات وعصائر/موهيتو ردبول.webp',
        craft: {
          icon: '⚡',
          desc: 'موهيتو بطاقة ردبول ولمسة حمضية منعشة، يمنحك دفعة نشاط في يومك.',
          intro: 'موهيتو ردبول بطاقة منعشة: اختر نكهاتك والحجم والثلج.',
          groups: [
            { label: 'النكهة', icon: '✨', hint: 'حتى 3 نكهات', max: 3, options: ['نعناع كلاسيك', 'فراولة', 'أناناس', 'مانجو', 'باشن فروت', 'توت', 'ليمون'] },
            { label: 'الحجم', icon: '🥤', single: true, options: ['وسط', 'كبير'] },
            { label: 'الثلج', icon: '🧊', single: true, options: ['ثلج عادي', 'ثلج زيادة', 'بدون ثلج'] },
          ],
        },
      },
      {
        order: 8, name: 'موهيتو سفن أب', price: null, badge: 'جديد', image: 'images/مشروبات وعصائر/موهيتو سفن أب.webp',
        craft: {
          icon: '🫧',
          desc: 'موهيتو خفيف بفقاعات سفن أب مع النعناع والليمون؛ اختر نكهاتك والثلج.',
          intro: 'موهيتو سفن أب خفيف ومنعش: اختر نكهاتك والحجم والثلج.',
          groups: [
            { label: 'النكهة', icon: '✨', hint: 'حتى 3 نكهات', max: 3, options: ['نعناع كلاسيك', 'فراولة', 'أناناس', 'مانجو', 'باشن فروت', 'توت', 'ليمون'] },
            { label: 'الحجم', icon: '🥤', single: true, options: ['وسط', 'كبير'] },
            { label: 'الثلج', icon: '🧊', single: true, options: ['ثلج عادي', 'ثلج زيادة', 'بدون ثلج'] },
          ],
        },
      },
    ],
  },
  'القهوة والحلويات': {
    order: 9,
    unit: 'piece',
    products: [
      {
        order: 1, name: 'إسبريسو', price: null, image: 'images/القهوة والحلويات/إسبريسو.webp',
        craft: {
          icon: '☕',
          desc: 'قهوة مركزة بشوت غنية وكريمة ذهبية تعلوها؛ نقطة البداية لعشاق القهوة الصريحة.',
          intro: 'قهوة مركزة على ذوقك: أضف نكهة، اختر الحجم والسكر.',
          groups: [
            { label: 'النكهة', icon: '✨', hint: 'حتى نكهتين', max: 2, options: ['كراميل', 'فانيلا', 'بندق', 'شوكولاتة', 'قرفة'] },
            { label: 'الحجم', icon: '☕', single: true, options: ['سنجل', 'دبل'] },
            { label: 'السكر', icon: '🍬', single: true, options: ['بدون سكر', 'سكر قليل', 'سكر عادي'] },
          ],
        },
      },
      {
        order: 2, name: 'كابتشينو', price: null, image: 'images/القهوة والحلويات/كابتشينو.webp',
        craft: {
          icon: '☕',
          desc: 'إسبريسو مع حليب مبخّر ورغوة كثيفة متوازنة؛ نكهة دافئة تناسب كل الأوقات.',
          intro: 'كابتشينو بطبقة رغوة غنية: اختر النكهة ونوع الحليب والحجم.',
          groups: [
            { label: 'النكهة', icon: '✨', hint: 'حتى نكهتين', max: 2, options: ['كراميل', 'فانيلا', 'بندق', 'شوكولاتة', 'لوتس', 'فستق'] },
            { label: 'الحليب', icon: '🥛', single: true, options: ['حليب عادي', 'خالي الدسم', 'حليب لوز'] },
            { label: 'الحجم', icon: '☕', single: true, options: ['وسط', 'كبير'] },
          ],
        },
      },
      {
        order: 3, name: 'لاتيه', price: null, image: 'images/القهوة والحلويات/لاتيه.webp',
        craft: {
          icon: '🥛',
          desc: 'قهوة ناعمة بطبقة حليب سلسة، ساخنة أو مثلجة، مع نكهات تختارها بنفسك.',
          intro: 'لاتيه ناعم ساخنًا أو مثلجًا، مع النكهة والحليب اللذين تحبهما.',
          groups: [
            { label: 'النكهة', icon: '✨', hint: 'حتى نكهتين', max: 2, options: ['كراميل', 'فانيلا', 'بندق', 'شوكولاتة', 'لوتس', 'فستق'] },
            { label: 'التقديم', icon: '🧊', single: true, options: ['ساخن', 'مثلج'] },
            { label: 'الحليب', icon: '🥛', single: true, options: ['حليب عادي', 'خالي الدسم', 'حليب لوز'] },
          ],
        },
      },
      {
        order: 4, name: 'كريب', price: null, image: 'images/القهوة والحلويات/كريب.webp',
        craft: {
          icon: '🥞',
          desc: 'كريب رقيق محشو بصوصات وإضافات على ذوقك، طازج ويُحضَّر عند الطلب.',
          intro: 'كريب رقيق محشو بما تحب: اختر الصوص والإضافات.',
          groups: [
            { label: 'الصوص', icon: '🍫', hint: 'حتى صوصين', max: 2, options: ['شوكولاتة', 'شوكولاتة بيضاء', 'لوتس', 'كراميل', 'فانيلا', 'فستق'] },
            { label: 'الإضافات', icon: '🍓', hint: 'حتى 3 إضافات', max: 3, options: ['موز', 'فراولة', 'آيس كريم', 'مكسرات', 'كريمة'] },
          ],
        },
      },
      {
        order: 5, name: 'ميني بانكيك', price: null, image: 'images/القهوة والحلويات/ميني بانكيك.webp',
        craft: {
          icon: '🍯',
          desc: 'حبات صغيرة هشة بصوصات فاخرة وإضافات منوعة، مثالية للمشاركة أو الاستمتاع.',
          intro: 'حبات الميني بانكيك الصغيرة بصوصات وإضافات على ذوقك.',
          groups: [
            { label: 'الصوص', icon: '🍯', hint: 'حتى صوصين', max: 2, options: ['شوكولاتة', 'لوتس', 'كراميل', 'فانيلا', 'فستق', 'عسل'] },
            { label: 'الإضافات', icon: '🍓', hint: 'حتى 3 إضافات', max: 3, options: ['موز', 'فراولة', 'آيس كريم', 'مكسرات', 'كريمة'] },
          ],
        },
      },
      {
        order: 6, name: 'بريوش', price: null, image: 'images/القهوة والحلويات/بريوش.webp',
        craft: {
          icon: '🥐',
          desc: 'خبز بريوش هش بحشوة كريمية دافئة وإضافات مقرمشة، مزيج بين الخفة والدلال.',
          intro: 'بريوش هش بحشوة وإضافات تختارها بنفسك.',
          groups: [
            { label: 'الحشوة', icon: '🍫', hint: 'حتى حشوتين', max: 2, options: ['كراميل', 'فانيلا', 'شوكولاتة', 'لوتس', 'فستق', 'فواكه مشكلة', 'كريمة'] },
            { label: 'الإضافات', icon: '🍓', hint: 'حتى إضافتين', max: 2, options: ['آيس كريم', 'مكسرات', 'فراولة'] },
          ],
        },
      },
      {
        order: 7, name: 'وافل', price: null, image: 'images/القهوة والحلويات/وافل.webp',
        craft: {
          icon: '🧇',
          desc: 'وافل مقرمش من الخارج وطري من الداخل، غني بالصوص والإضافات التي تختارها.',
          intro: 'وافل مقرمش من الخارج وطري من الداخل: اختر الصوص والإضافات.',
          groups: [
            { label: 'الصوص', icon: '🍫', hint: 'حتى صوصين', max: 2, options: ['شوكولاتة', 'لوتس', 'كراميل', 'فانيلا', 'فستق', 'عسل'] },
            { label: 'الإضافات', icon: '🍓', hint: 'حتى 3 إضافات', max: 3, options: ['موز', 'فراولة', 'آيس كريم', 'مكسرات', 'كريمة'] },
          ],
        },
      },
    ],
  },
};

// ترتيب العائلات داخل كل قسم: الأصناف المتشابهة تظهر بجانب بعضها تلقائيًا.
const FAMILY_ORDER = {
  النواشف: { عبمبر: 1, غريبات: 2, كعك: 3, مملحات: 4, قرينات: 5, أصابع: 6, مقروض: 7, 'أصناف متنوعة': 99 },
  شرقي: { خاتم: 1, رول: 2, أساور: 3, أصابع: 4, بقلاوة: 5, 'حلويات متنوعة': 6 },
  كيكات: { كيكات: 1, كنافة: 2, مالفي: 3, 'ميني كيك': 4, باسطي: 5 },
  حوافظ: { لويزة: 1, سابلي: 2, كوكيز: 3, قرينات: 4, أصابع: 5, كعك: 6, غريبات: 7, مملحات: 8, حافظات: 9, مقروض: 10, 'أصناف متنوعة': 99 },
  'حلويات بالقطعة': { 'حلويات بالقطعة': 1 },
  شوكولاتة: { ميلبون: 1, لايكا: 2, 'سويت مومنتس': 3, فانيلي: 4, فرحتي: 5 },
  لوزيات: { لوزيات: 1 },
  'مشروبات وعصائر': { 'عصائر طازجة': 1, 'موهيتو': 2 },
  'القهوة والحلويات': { 'قهوة': 1, 'حلويات القهوة': 2 },
};

function getProductFamily(category, name) {
  if (category === 'حلويات بالقطعة') return 'حلويات بالقطعة';
  if (category === 'مشروبات وعصائر') return name.startsWith('موهيتو') ? 'موهيتو' : 'عصائر طازجة';
  if (category === 'القهوة والحلويات') {
    return ['إسبريسو', 'كابتشينو', 'لاتيه'].includes(name) ? 'قهوة' : 'حلويات القهوة';
  }
  if (category === 'شوكولاتة') {
    if (name.includes('ميلبون') || /melbon/i.test(name)) return 'ميلبون';
    if (name.includes('لايكا') || /laica/i.test(name)) return 'لايكا';
    if (name.includes('سويت مومنتس')) return 'سويت مومنتس';
    if (name.includes('فانيلي')) return 'فانيلي';
    if (name.includes('فرحتي')) return 'فرحتي';
  }
  if (category === 'لوزيات') return 'لوزيات';
  if (category === 'كيكات') {
    if (name.startsWith('كيكة')) return 'كيكات';
    if (name.startsWith('كنافة')) return 'كنافة';
    if (name.startsWith('مالفي')) return 'مالفي';
    if (name.startsWith('ميني كيك')) return 'ميني كيك';
    if (name.startsWith('باسطي')) return 'باسطي';
  }
  if (category === 'شرقي') {
    if (name.startsWith('خاتم')) return 'خاتم';
    if (name.startsWith('رول')) return 'رول';
    if (name.startsWith('أساور')) return 'أساور';
    if (name.startsWith('أصابع')) return 'أصابع';
    if (name.startsWith('بقلاوة')) return 'بقلاوة';
    if (name.startsWith('عمبر') || name.startsWith('عبمبر')) return 'عبمبر';
  }

  if (name.startsWith('عمبر') || name.startsWith('عبمبر')) return 'عبمبر';
  if (name.startsWith('غريبة')) return 'غريبات';
  if (name.startsWith('كعك')) return 'كعك';
  if (name.startsWith('مميلحة') || name.startsWith('ميلحة')) return 'مملحات';
  if (name.startsWith('قرينات')) return 'قرينات';
  if (name.startsWith('أصابع')) return 'أصابع';
  if (name.startsWith('مقروض')) return 'مقروض';
  if (name.startsWith('لويزة')) return 'لويزة';
  if (name.startsWith('سابلي')) return 'سابلي';
  if (name.startsWith('كوكيز')) return 'كوكيز';
  if (name.startsWith('حافظة')) return 'حافظات';
  return category === 'شرقي' ? 'حلويات متنوعة' : 'أصناف متنوعة';
}

function sortMenuItems(items) {
  return [...items].sort((first, second) => {
    const categoryDifference = (first.categoryOrder || 999) - (second.categoryOrder || 999);
    if (categoryDifference) return categoryDifference;
    const firstFamilyOrder = FAMILY_ORDER[first.category]?.[first.family] || 99;
    const secondFamilyOrder = FAMILY_ORDER[second.category]?.[second.family] || 99;
    const familyDifference = firstFamilyOrder - secondFamilyOrder;
    if (familyDifference) return familyDifference;
    const productDifference = (first.order || 999) - (second.order || 999);
    if (productDifference) return productDifference;
    return first.name.localeCompare(second.name, 'ar');
  });
}

function normalizeSearchText(value) {
  return String(value)
    .normalize('NFD')
    .replace(/[\u064B-\u065F\u0670]/g, '')
    .replace(/[إأآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .toLocaleLowerCase('ar')
    .trim();
}

function normalizeDigits(value) {
  return String(value)
    .replace(/[٠-٩]/g, digit => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)))
    .replace(/[۰-۹]/g, digit => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)));
}

// يحوّل قائمة المنتجات المختصرة أعلاه إلى كائنات جاهزة للموقع.
function createMenuItems() {
  return Object.entries(PRODUCT_DATA).flatMap(([category, data]) => {
    const idCounts = new Map();

    data.products.forEach(product => {
      const baseId = `${category}-${product.order}-${product.name}`;
      idCounts.set(baseId, (idCounts.get(baseId) || 0) + 1);
    });

    return data.products.map((product, index) => {
      const baseId = `${category}-${product.order}-${product.name}`;
      // يحافظ المعرّف على شكله السابق للأصناف الفريدة، ويضيف الفهرس فقط
      // عند تكرار الاسم والترتيب حتى لا تختلط الأصناف داخل السلة.
      const id = idCounts.get(baseId) > 1 ? `${baseId}-${index}` : baseId;

      return {
        id,
        name: product.name,
        category,
        categoryOrder: data.order,
        order: product.order,
        price: product.price,
        unit: product.unit || data.unit,
        image: product.image,
        badge: product.badge || '',
        craft: product.craft || null,
        family: getProductFamily(category, product.name),
        searchText: normalizeSearchText(`${product.name} ${category} ${getCraftSearchText(product.craft)}`),
      };
    });
  });
}

function getCraftSearchText(craft) {
  if (!craft || !Array.isArray(craft.groups)) return '';
  const parts = [craft.desc || '', craft.intro || ''];
  craft.groups.forEach(group => {
    parts.push(group.label || '', Array.isArray(group.options) ? group.options.join(' ') : '');
  });
  return parts.join(' ');
}

const menuItems = createMenuItems();
const menuItemsById = new Map(menuItems.map(item => [item.id, item]));

// ---------------------------------------------------------------------------
// عناصر الصفحة وحالة التطبيق
// ---------------------------------------------------------------------------

const elements = {
  grid: document.querySelector('#menu-grid'),
  loadMore: document.querySelector('#load-more'),
  categories: document.querySelector('#categories'),
  search: document.querySelector('#search'),
  empty: document.querySelector('#empty'),
  imageModal: document.querySelector('#image-modal'),
  imageModalPhoto: document.querySelector('#image-modal-photo'),
  imageModalTitle: document.querySelector('#image-modal-title'),
  imageModalClose: document.querySelector('#image-modal-close'),
  cartToggle: document.querySelector('#cart-toggle'),
  cartPanel: document.querySelector('#cart-panel'),
  cartClose: document.querySelector('#cart-close'),
  backdrop: document.querySelector('#cart-backdrop'),
  cartItems: document.querySelector('#cart-items'),
  cartEmpty: document.querySelector('#cart-empty'),
  cartCount: document.querySelector('#cart-count'),
  cartTotal: document.querySelector('#cart-total'),
  cartTotalLabel: document.querySelector('#cart-total-label'),
  cartNote: document.querySelector('#cart-note'),
  checkoutButton: document.querySelector('#checkout-button'),
  checkoutForm: document.querySelector('#checkout-form'),
  orderConfirmation: document.querySelector('#order-confirmation'),
  orderConfirmationText: document.querySelector('#order-confirmation-text'),
  orderRetryLink: document.querySelector('#order-retry-link'),
  orderClearButton: document.querySelector('#order-clear-button'),
  invoiceBox: document.querySelector('#invoice-box'),
  invoiceDownload: document.querySelector('#invoice-download'),
  invoiceDownloadLabel: document.querySelector('#invoice-download-label'),
  invoiceImage: document.querySelector('#invoice-image'),
  invoiceImageLabel: document.querySelector('#invoice-image-label'),
  invoicePrint: document.querySelector('#invoice-print-button'),
  invoicePrintLabel: document.querySelector('#invoice-print-label'),
  invoicePrintImage: document.querySelector('#invoice-print-image'),
  resultsStatus: document.querySelector('#menu-results-status'),
  phone: document.querySelector('#customer-phone'),
  locationField: document.querySelector('#location-field'),
  location: document.querySelector('#customer-location'),
  storeStatus: document.querySelector('#store-status'),
  toast: document.querySelector('#cart-toast'),
  checkoutStatus: document.querySelector('#checkout-status'),
  craftBanner: document.querySelector('#craft-banner'),
  craftModal: document.querySelector('#craft-modal'),
  craftDialog: document.querySelector('#craft-dialog'),
  craftClose: document.querySelector('#craft-close'),
  craftPhoto: document.querySelector('#craft-photo'),
  craftVisualBadge: document.querySelector('#craft-visual-badge'),
  craftKicker: document.querySelector('#craft-kicker'),
  craftTitle: document.querySelector('#craft-title'),
  craftDesc: document.querySelector('#craft-desc'),
  craftIntro: document.querySelector('#craft-intro'),
  craftNote: document.querySelector('#craft-note'),
  craftProgress: document.querySelector('#craft-progress'),
  craftProgressText: document.querySelector('#craft-progress-text'),
  craftPresetsWrap: document.querySelector('#craft-presets-wrap'),
  craftPresetsTitle: document.querySelector('#craft-presets-title'),
  craftPresets: document.querySelector('#craft-presets'),
  craftContent: document.querySelector('#craft-content'),
  craftPreview: document.querySelector('#craft-preview'),
  craftPreviewOptions: document.querySelector('#craft-preview-options'),
  craftPreviewPrice: document.querySelector('#craft-preview-price'),
  craftMood: document.querySelector('#craft-mood'),
  craftReset: document.querySelector('#craft-reset'),
  craftQuantity: document.querySelector('#craft-quantity'),
  craftAdd: document.querySelector('#craft-add'),
  craftAddLabel: document.querySelector('#craft-add-label'),
  coffeeSection: document.querySelector('#coffee'),
  coffeeShowcase: document.querySelector('#coffee-showcase'),
  coffeeDetail: document.querySelector('#coffee-detail'),
  coffeeDetailStatus: document.querySelector('#coffee-detail-status'),
  coffeePicks: document.querySelector('#coffee-picks-line'),
};

const state = {
  activeCategory: 'الكل',
  searchTerm: '',
  cart: [],
  visibleLimit: MENU_PAGE_SIZE,
};

let toastTimer;
let searchTimer;
let menuRenderFrame;
let renderedMenuKey = '';
let renderedMenuItemIds = [];
let renderedCraftBannerKey = '';
let craftState = null;
let lastFocusedElement;
let invoiceState = null;
let invoiceBusy = false;
let invoiceRequestId = 0;
let revealObserver = null;
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

function prefersReducedMotion() {
  return Boolean(window.matchMedia?.(REDUCED_MOTION_QUERY).matches);
}

// ---------------------------------------------------------------------------
// دوال مساعدة
// ---------------------------------------------------------------------------

function formatMoney(value) {
  return `${MONEY_FORMATTER.format(Number(value))} د.ل`;
}

// يعيد تشغيل أنيميشن قصير عبر كلاس CSS دون أنماط inline (متوافق مع CSP).
function pulseClass(element, className) {
  if (!element || prefersReducedMotion()) return;
  element.classList.remove(className);
  void element.offsetWidth;
  element.classList.add(className);
  const clear = () => element.classList.remove(className);
  element.addEventListener('animationend', clear, { once: true });
  window.setTimeout(clear, 900);
}

function applySiteSettings() {
  document.querySelectorAll('[data-phone-link]').forEach(link => {
    link.href = `tel:${SITE_SETTINGS.phoneTel}`;
  });
  document.querySelectorAll('[data-phone-display]').forEach(element => {
    element.textContent = SITE_SETTINGS.phoneDisplay;
  });
  document.querySelectorAll('[data-whatsapp-link]').forEach(link => {
    link.href = `https://wa.me/${SITE_SETTINGS.whatsappNumber}`;
  });

  const businessSchema = document.querySelector('#business-schema');
  if (businessSchema) {
    try {
      const schema = JSON.parse(businessSchema.textContent);
      schema.telephone = SITE_SETTINGS.phoneTel;
      businessSchema.textContent = JSON.stringify(schema);
    } catch {
      // لا نمنع الموقع من العمل إذا عُدّل ترميز البيانات المنظمة يدويًا بشكل غير صحيح.
    }
  }
}

function updateStoreStatus() {
  if (!elements.storeStatus) return;

  let statusText = 'ساعات العمل';
  let statusState = '';

  try {
    const timeParts = new Intl.DateTimeFormat('en-US', {
      timeZone: STORE_TIME_ZONE,
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    }).formatToParts(new Date()).reduce((parts, part) => {
      parts[part.type] = part.value;
      return parts;
    }, {});
    const schedule = timeParts.weekday === 'Fri'
      ? STORE_OPENING_HOURS.friday
      : STORE_OPENING_HOURS.regular;
    const currentMinutes = Number(timeParts.hour) * 60 + Number(timeParts.minute);
    const isOpen = currentMinutes >= schedule.opens && currentMinutes < schedule.closes;

    statusText = isOpen ? 'مفتوح الآن' : 'مغلق الآن';
    statusState = isOpen ? 'open' : 'closed';
  } catch {
    statusText = 'ساعات العمل';
  }

  // لا نعيد كتابة النص إن لم تتغير الحالة حتى لا يقاطع قارئ الشاشة كل دقيقة.
  if (elements.storeStatus.textContent !== statusText) {
    elements.storeStatus.textContent = statusText;
  }
  if (statusState) elements.storeStatus.dataset.state = statusState;
  else delete elements.storeStatus.dataset.state;
}

function escapeHtml(value) {
  const characters = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(value).replace(/[&<>"']/g, character => characters[character]);
}

function getUnitLabel(unit) {
  if (unit === 'kg') return 'سعر الكيلو';
  if (unit === 'piece') return 'سعر القطعة';
  return 'سعر الحافظة';
}

function hasKnownPrice(item) {
  return Number.isFinite(item.price) && item.price >= 0;
}

function getQuantityLabel(unit) {
  return unit === 'piece' ? 'قطعة' : 'حافظة';
}

function getItemById(id) {
  return menuItemsById.get(id);
}

function getCategories() {
  return [
    'الكل',
    ...Object.entries(PRODUCT_DATA)
      .sort(([, first], [, second]) => first.order - second.order)
      .map(([category]) => category),
  ];
}

function getVisibleItems() {
  const query = normalizeSearchText(state.searchTerm);

  const matchingItems = menuItems.filter(item => {
    const categoryMatches =
      state.activeCategory === 'الكل' || item.category === state.activeCategory;
    const textMatches = item.searchText.includes(query);

    return categoryMatches && textMatches;
  });

  return sortMenuItems(matchingItems);
}

function getSelectedValue(output) {
  return Number(normalizeDigits(output?.value).replace(/[^0-9.]/g, ''));
}

function isValidPhone(value) {
  const normalized = normalizeDigits(value).replace(/[^\d+]/g, '');
  return /^(?:\+?218|0)9\d{8}$/.test(normalized)
    || /^\+\d{8,15}$/.test(normalized)
    || /^00\d{8,15}$/.test(normalized);
}

function getControlOutput(itemId) {
  return [...elements.grid.querySelectorAll('[data-value]')]
    .find(output => output.dataset.value === itemId);
}

function getWeightHint(itemId) {
  return [...elements.grid.querySelectorAll('[data-weight-for]')]
    .find(hint => hint.dataset.weightFor === itemId);
}

// يحوّل قيمة الطلب بالدينار إلى وزن تقريبي اعتمادًا على سعر الكيلو.
function getApproxWeightText(item, value) {
  if (item.unit !== 'kg' || !hasKnownPrice(item) || item.price <= 0) return '';
  const grams = (value / item.price) * 1000;
  if (grams >= 1000) return `${WEIGHT_FORMATTER.format(grams / 1000)} كجم`;
  const rounded = Math.max(10, Math.round(grams / 5) * 5);
  return `${WEIGHT_FORMATTER.format(rounded)} جم`;
}

function validatePhoneInput() {
  const value = elements.phone.value.trim();
  elements.phone.setCustomValidity(
    value && !isValidPhone(value)
      ? 'اكتب رقم هاتف صحيحًا، مثل 091 985 0139 أو +218 91 985 0139.'
      : '',
  );
}

function setCheckoutStatus(message = '') {
  if (elements.checkoutStatus) elements.checkoutStatus.textContent = message;
}

function validateCheckoutDetails() {
  const name = elements.checkoutForm.elements.name;
  const location = elements.checkoutForm.elements.location;
  name.setCustomValidity(name.value.trim() ? '' : 'اكتب الاسم لإتمام الطلب.');
  location.setCustomValidity(
    isDeliverySelected() && !location.value.trim()
      ? 'اكتب عنوان التوصيل لإتمام الطلب.'
      : '',
  );
  validatePhoneInput();
}

function getCartTotals() {
  return state.cart.reduce((summary, line) => {
    if (hasKnownPrice(line)) {
      summary.knownTotal += getCartLineTotal(line);
      summary.knownLines += 1;
    } else {
      summary.pendingLines += 1;
    }
    return summary;
  }, { knownTotal: 0, knownLines: 0, pendingLines: 0 });
}

function calculateCartTotal() {
  return getCartTotals().knownTotal;
}

function getCartLineTotal(line) {
  if (!hasKnownPrice(line)) return 0;
  // الكيلو يُختار بقيمة مالية، أما الحافظة والقطعة فيُحسبان بالسعر × الكمية.
  if (line.unit === 'kg') return line.selectedValue * line.count;
  return line.price * line.selectedValue * line.count;
}

function isDeliverySelected() {
  return document.querySelector('input[name="fulfillment"]:checked')?.value === 'delivery';
}

function isPickupSelected() {
  return document.querySelector('input[name="fulfillment"]:checked')?.value === 'pickup';
}

function getCraftThemeKey(item) {
  return item?.category === 'مشروبات وعصائر' ? 'fresh' : 'coffee';
}

function getCraftTheme(item) {
  return CRAFT_THEMES[getCraftThemeKey(item)] || CRAFT_THEMES.coffee;
}

function getCraftGroups(item) {
  return Array.isArray(item?.craft?.groups) ? item.craft.groups : [];
}

// صياغة عربية سليمة لحد الاختيارات: خيار واحد / خيارين / 3 خيارات.
function formatCraftLimitPhrase(limit) {
  if (limit === 1) return 'خيار واحد';
  if (limit === 2) return 'خيارين';
  if (limit <= 10) return `${limit} خيارات`;
  return `${limit} خيارًا`;
}

function getCraftGroupLimit(group) {
  if (group.single) return 1;
  return Math.max(1, Number(group.max) || (Array.isArray(group.options) ? group.options.length : 1));
}

// يقبل الخيارات المخزّنة أو القادمة من النموذج ويعيدها على شكل مصفوفة لكل مجموعة،
// مع تجاهل أي قيمة غير موجودة في قائمة النكهات أو تتجاوز الحد المسموح.
function sanitizeCraftOptions(item, rawOptions) {
  const groups = getCraftGroups(item);
  if (!groups.length) return [];
  const source = Array.isArray(rawOptions) ? rawOptions : [];

  return groups.map((group, groupIndex) => {
    const rawGroup = source[groupIndex];
    const picks = Array.isArray(rawGroup) ? rawGroup : (typeof rawGroup === 'string' ? [rawGroup] : []);
    const limit = getCraftGroupLimit(group);
    const options = Array.isArray(group.options) ? group.options : [];
    const result = [];

    picks.forEach(value => {
      const text = String(value);
      if (options.includes(text) && !result.includes(text) && result.length < limit) {
        result.push(text);
      }
    });
    return result;
  });
}

function getOptionsKey(options) {
  if (!Array.isArray(options)) return '';
  return options
    .map(list => (Array.isArray(list) ? [...list].sort().join('|') : ''))
    .join('||');
}

// نص الخيارات المختارة لعرضه في السلة أو رسالة واتساب.
function getCraftOptionsText(line, withLabels = false) {
  const options = line?.options;
  if (!Array.isArray(options)) return '';
  const groups = getCraftGroups(line);

  return options
    .map((picks, index) => {
      if (!Array.isArray(picks) || !picks.length) return '';
      const values = picks.join('، ');
      const label = groups[index]?.label;
      return withLabels && label ? `${label}: ${values}` : values;
    })
    .filter(Boolean)
    .join(' · ');
}

function getCartLineDescription(line) {
  if (line.unit === 'kg') {
    const weight = getApproxWeightText(line, getCartLineTotal(line));
    return `القيمة: ${formatMoney(getCartLineTotal(line))}${weight ? ` (${weight} تقريبًا)` : ''}`;
  }

  const quantity = line.selectedValue * line.count;
  if (!hasKnownPrice(line)) {
    return `${quantity} ${getQuantityLabel(line.unit)} — السعر عند التأكيد عبر واتساب`;
  }
  return `${quantity} ${getQuantityLabel(line.unit)} — القيمة: ${formatMoney(getCartLineTotal(line))}`;
}

function getCartMessageLine(line) {
  const optionsText = getCraftOptionsText(line, true);
  const optionsPart = optionsText ? ` (${optionsText})` : '';
  return `• ${line.name}${optionsPart} — ${getCartLineDescription(line)}`;
}

// ---------------------------------------------------------------------------
// عرض المنيو
// ---------------------------------------------------------------------------

function getItemImagePath(item) {
  const imageSource = String(item.image || '').trim();
  if (!imageSource) return '';
  return imageSource.includes('/') ? imageSource : `images/${imageSource}`;
}

function createPlaceholderMarkup(name) {
  return `<div class="image-placeholder" role="img" aria-label="لا تتوفر صورة لـ ${escapeHtml(name)}"><span>الصورة غير متوفرة</span></div>`;
}

function createImageMarkup(item) {
  const imagePath = getItemImagePath(item);
  if (!imagePath) return createPlaceholderMarkup(item.name);

  return `<button class="image-zoom" type="button" data-action="zoom" data-id="${escapeHtml(item.id)}" aria-label="تكبير صورة ${escapeHtml(item.name)}"><img data-product-image src="${escapeHtml(imagePath)}" alt="${escapeHtml(item.name)}" width="640" height="640" loading="lazy" decoding="async"></button>`;
}

function createQuantityControl(item) {
  const initialValue = item.unit === 'kg' ? `${INITIAL_PACKING_VALUE} د.ل` : '1';
  const controlClass = item.unit === 'kg' ? 'pack-control' : 'quantity-control';
  const label = item.unit === 'kg' ? 'اختر قيمة الطلب' : 'اختر الكمية';
  const suffix = item.unit === 'kg'
    ? `<span class="unit-label weight-hint" data-weight-for="${escapeHtml(item.id)}">${getApproxWeightLabel(item, INITIAL_PACKING_VALUE)}</span>`
    : `<span class="unit-label">${getQuantityLabel(item.unit)}</span>`;

  return `
    <div class="${controlClass}">
      <span class="control-label">${label}</span>
      <div class="control-buttons">
      <button type="button" aria-label="تقليل ${escapeHtml(item.name)}" data-action="decrease" data-id="${escapeHtml(item.id)}">−</button>
      <output data-value="${escapeHtml(item.id)}">${initialValue}</output>
      <button type="button" aria-label="زيادة ${escapeHtml(item.name)}" data-action="increase" data-id="${escapeHtml(item.id)}">+</button>
      </div>
      ${suffix}
    </div>
  `;
}

function getApproxWeightLabel(item, value) {
  const weight = getApproxWeightText(item, value);
  return weight ? `الوزن التقريبي: ${weight}` : '';
}

function createCraftFlagMarkup(item) {
  const theme = getCraftTheme(item);
  const icon = item.craft.icon || theme.bannerIcon;
  return `<span class="craft-flag"><span aria-hidden="true">${escapeHtml(icon)}</span> ${escapeHtml(theme.flag)}</span>`;
}

function createCraftTeaserMarkup(item) {
  const groups = getCraftGroups(item);
  const flavorGroup = groups.find(group => !group.single && Array.isArray(group.options) && group.options.length)
    || groups.find(group => Array.isArray(group.options) && group.options.length);
  if (!flavorGroup) return '';

  const preview = flavorGroup.options.slice(0, 3).join(' · ');
  const more = flavorGroup.options.length > 3 ? ' …' : '';
  return `<p class="craft-flavors"><b>${escapeHtml(flavorGroup.label)}:</b> ${escapeHtml(preview)}${more}</p>`;
}

function createMenuCard(item) {
  const knownPrice = hasKnownPrice(item);
  const priceMarkup = knownPrice
    ? `${getUnitLabel(item.unit)}: <strong>${formatMoney(item.price)}</strong>`
    : `السعر: <strong class="price-on-request">عند الطلب</strong>`;
  const isCraft = getCraftGroups(item).length > 0;

  if (isCraft) {
    const themeKey = getCraftThemeKey(item);
    const theme = getCraftTheme(item);
    const description = String(item.craft.desc || '').trim();

    return `
    <article class="item item--craft item--${themeKey}">
      <div class="item-photo">${createImageMarkup(item)}${item.badge ? `<span class="item-badge">${escapeHtml(item.badge)}</span>` : ''}${createCraftFlagMarkup(item)}</div>
      <div class="item-body">
        <span class="item-category">${escapeHtml(item.category)}</span>
        <h3>${escapeHtml(item.name)}</h3>
        ${description ? `<p class="item-desc">${escapeHtml(description)}</p>` : ''}
        <p class="item-price">${priceMarkup}</p>
        ${createCraftTeaserMarkup(item)}
        <button class="item-order item-order--craft" type="button" data-action="customize" data-id="${escapeHtml(item.id)}">
          <span class="item-order-icon" aria-hidden="true">✨</span>
          <span>${escapeHtml(theme.cta)}</span>
        </button>
      </div>
    </article>
  `;
  }

  const action = knownPrice ? 'add' : 'inquire';
  const actionIcon = knownPrice ? '🛒' : '💬';
  const actionLabel = knownPrice ? 'أضف إلى السلة' : 'اسأل عن السعر';

  return `
    <article class="item">
      <div class="item-photo">${createImageMarkup(item)}${item.badge ? `<span class="item-badge">${escapeHtml(item.badge)}</span>` : ''}</div>
      <div class="item-body">
        <span class="item-category">${escapeHtml(item.category)}</span>
        <h3>${escapeHtml(item.name)}</h3>
        <p class="item-price">${priceMarkup}</p>
        ${knownPrice ? createQuantityControl(item) : '<p class="item-help">تواصل معنا لتأكيد السعر والطلب</p>'}
        <button class="item-order" type="button" data-action="${action}" data-id="${escapeHtml(item.id)}">
          <span class="item-order-icon" aria-hidden="true">${actionIcon}</span>
          <span>${actionLabel}</span>
        </button>
      </div>
    </article>
  `;
}

function updateCategoryButtons() {
  elements.categories.querySelectorAll('[data-category]').forEach(button => {
    const isActive = button.dataset.category === state.activeCategory;
    button.classList.toggle('active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });
}

function renderCategories() {
  elements.categories.innerHTML = getCategories()
    .map(category => {
      const isActive = category === state.activeCategory;
      return `
      <button class="category${isActive ? ' active' : ''}" type="button" data-category="${escapeHtml(category)}" aria-pressed="${isActive}">
        ${escapeHtml(category)}
      </button>
    `;
    })
    .join('');
}

function getMenuRenderKey() {
  return `${state.activeCategory}\u0000${normalizeSearchText(state.searchTerm)}`;
}

function createMenuMarkup(items, startIndex = 0) {
  let markup = '';
  let previousItem = startIndex > 0 ? items[startIndex - 1] : null;

  for (let index = startIndex; index < items.length; index += 1) {
    const item = items[index];
    const categoryChanged = !previousItem || item.category !== previousItem.category;
    const familyChanged = categoryChanged || item.family !== previousItem.family;
    const categoryHeading = state.activeCategory === 'الكل' && categoryChanged
      ? `<div class="menu-category-title">${escapeHtml(item.category)}</div>`
      : '';
    const familyHeading = familyChanged
      ? `<div class="menu-family-title">${escapeHtml(item.family)}</div>`
      : '';

    markup += `${categoryHeading}${familyHeading}${createMenuCard(item)}`;
    previousItem = item;
  }

  return markup;
}

const CRAFT_BANNER_THEMES = Object.freeze({
  'مشروبات وعصائر': 'fresh',
  'القهوة والحلويات': 'coffee',
});

function findMenuItemByName(name) {
  return menuItems.find(item => item.name === name);
}

function renderCraftBanner() {
  if (!elements.craftBanner) return;
  const themeKey = CRAFT_BANNER_THEMES[state.activeCategory];

  if (!themeKey) {
    if (renderedCraftBannerKey !== '') {
      elements.craftBanner.hidden = true;
      elements.craftBanner.innerHTML = '';
      renderedCraftBannerKey = '';
    }
    return;
  }
  if (renderedCraftBannerKey === themeKey) return;

  const theme = CRAFT_THEMES[themeKey];
  const picksMarkup = theme.picks
    .map(findMenuItemByName)
    .filter(item => item?.craft)
    .map(item => `<button class="craft-pick" type="button" data-craft-pick="${escapeHtml(item.id)}"><span aria-hidden="true">${escapeHtml(item.craft.icon || '✨')}</span> ${escapeHtml(item.name)}</button>`)
    .join('');
  const tagsMarkup = theme.bannerTags
    .map(tag => `<span>${escapeHtml(tag)}</span>`)
    .join('');

  elements.craftBanner.innerHTML = `
    <span class="craft-banner-icon" aria-hidden="true">${escapeHtml(theme.bannerIcon)}</span>
    <div class="craft-banner-copy">
      <p class="craft-banner-kicker">${escapeHtml(theme.kicker)}</p>
      <h3>${escapeHtml(theme.bannerTitle)}</h3>
      <p>${escapeHtml(theme.bannerText)}</p>
      <div class="craft-banner-tags">${tagsMarkup}</div>
      <div class="craft-banner-actions">${picksMarkup}</div>
    </div>
  `;
  elements.craftBanner.classList.toggle('craft-banner--fresh', themeKey === 'fresh');
  elements.craftBanner.hidden = false;
  renderedCraftBannerKey = themeKey;
}

// ---------------------------------------------------------------------------
// قسم القهوة: بطاقات العرض الداكنة، لوحة تفاصيل المشروب، ومختارات الشيف
// ---------------------------------------------------------------------------

const COFFEE_SHOWCASE = Object.freeze([
  {
    name: 'كابتشينو',
    number: '01',
    tagline: 'رغوة مخملية متوازنة',
    note: 'الأكثر طلبًا',
    temp: 'ساخن',
    ingredients: [
      'شوت إسبريسو مركّز',
      'حليب مبخّر على البخار',
      'رغوة حليب كثيفة وناعمة',
      'نكهة تختارها: كراميل، لوتس، بندق أو فستق',
    ],
  },
  {
    name: 'لاتيه',
    number: '02',
    tagline: 'ناعم… ساخن أو مثلج',
    note: 'خفيف وناعم',
    temp: 'ساخن أو مثلج',
    ingredients: [
      'شوت إسبريسو',
      'حليب سلس بكمية أكبر',
      'طبقة رغوة خفيفة',
      'يُقدَّم ساخنًا أو مثلجًا على ذوقك',
    ],
  },
  {
    name: 'إسبريسو',
    number: '03',
    tagline: 'مركّز، غني، وكريما ذهبية',
    note: 'قلب القهوة',
    temp: 'ساخن',
    ingredients: [
      'شوت إسبريسو مركّز',
      'كريما ذهبية طبيعية',
      'سنجل أو دبل على ذوقك',
      'نكهة خفيفة إن أحببت: بندق أو قرفة',
    ],
  },
]);

const COFFEE_PICKS = Object.freeze([
  { itemName: 'كابتشينو', presetLabel: 'كابتشينو لوتس', title: 'كابتشينو لوتس', icon: '🍮', note: 'لوتس · حليب عادي · وسط' },
  { itemName: 'لاتيه', presetLabel: 'لاتيه كراميل مثلج', title: 'لاتيه كراميل مثلج', icon: '🧋', note: 'كراميل · حليب عادي · مثلج' },
  { itemName: 'إسبريسو', presetLabel: 'إسبريسو بندق دبل', title: 'إسبريسو بندق دبل', icon: '☕', note: 'بندق · حجم دبل · سكر قليل' },
  { itemName: 'كريب', presetLabel: 'كريب لوتس وفراولة', title: 'كريب لوتس وفراولة', icon: '🍓', note: 'صوص لوتس · فراولة وكريمة' },
  { itemName: 'وافل', presetLabel: 'وافل شوكولاتة وموز', title: 'وافل شوكولاتة وموز', icon: '🧇', note: 'صوص شوكولاتة · موز وآيس كريم' },
]);

function getCoffeeEntryItem(entry) {
  const item = findMenuItemByName(entry?.name);
  return item?.craft ? item : null;
}

function getCoffeeFlavors(item) {
  const groups = getCraftGroups(item);
  const flavorGroup = groups.find(group => group.label === 'النكهة') || groups[0];
  return flavorGroup && Array.isArray(flavorGroup.options) ? flavorGroup.options.slice(0, 6) : [];
}

function getCoffeePriceText(item) {
  return hasKnownPrice(item) ? formatMoney(item.price) : 'عند الطلب';
}

function getCoffeePriceNote(item) {
  return hasKnownPrice(item) ? 'يتأكد نهائيًا عبر واتساب' : 'يُؤكَّد عبر واتساب';
}

function createCoffeeFlavorButtons(item, flavors) {
  return flavors.map(flavor => `
    <button class="coffee-add" type="button" data-coffee-item="${escapeHtml(item.name)}" data-coffee-flavor="${escapeHtml(flavor)}" aria-label="أضف نكهة ${escapeHtml(flavor)} إلى ${escapeHtml(item.name)}"><span aria-hidden="true">+</span> ${escapeHtml(flavor)}</button>
  `).join('');
}

function renderCoffeeShowcase() {
  if (!elements.coffeeShowcase) return;

  const cardsMarkup = COFFEE_SHOWCASE.map((entry, index) => {
    const item = getCoffeeEntryItem(entry);
    if (!item) return '';
    const active = index === 0;
    return `
      <article class="coffee-card${active ? ' is-active' : ''}" data-coffee-card="${escapeHtml(entry.name)}">
        <div class="coffee-card-media">
          <img src="${escapeHtml(getItemImagePath(item))}" alt="${escapeHtml(item.name)}" width="640" height="640" loading="lazy" decoding="async">
          <span class="coffee-card-num" aria-hidden="true">${escapeHtml(entry.number)}</span>
          <span class="coffee-card-tag">${escapeHtml(entry.tagline)}</span>
        </div>
        <div class="coffee-card-body">
          <div class="coffee-card-title">
            <h4>${escapeHtml(item.name)}</h4>
            <span class="coffee-card-note">${escapeHtml(entry.note)}</span>
          </div>
          <p class="coffee-card-desc">${escapeHtml(item.craft.desc || '')}</p>
          <p class="coffee-card-price">
            <span>السعر <small>${escapeHtml(getCoffeePriceNote(item))}</small></span>
            <strong>${escapeHtml(getCoffeePriceText(item))}</strong>
          </p>
          <div class="coffee-adds" role="group" aria-label="أضف نكهة إلى ${escapeHtml(item.name)}">
            ${createCoffeeFlavorButtons(item, getCoffeeFlavors(item))}
          </div>
          <div class="coffee-card-actions">
            <button class="coffee-card-cta" type="button" data-coffee-open="${escapeHtml(entry.name)}">خصّص طلبك <span aria-hidden="true">←</span></button>
            <button class="coffee-card-more" type="button" data-coffee-select="${escapeHtml(entry.name)}" aria-pressed="${active}">التفاصيل</button>
          </div>
        </div>
      </article>
    `;
  }).join('');

  elements.coffeeShowcase.innerHTML = `
    <div class="coffee-showcase-head">
      <div>
        <p class="coffee-eyebrow">قهوة البيت</p>
        <h3>اختر قهوتك… ثم أضف لمستك</h3>
      </div>
      <p class="coffee-showcase-hint"><span aria-hidden="true">+</span> اضغط على أي نكهة لإضافتها إلى طلبك</p>
    </div>
    <div class="coffee-cards">${cardsMarkup}</div>
  `;
}

function syncCoffeeSelection(name) {
  if (!elements.coffeeShowcase) return;
  elements.coffeeShowcase.querySelectorAll('[data-coffee-card]').forEach(card => {
    card.classList.toggle('is-active', card.dataset.coffeeCard === name);
  });
  elements.coffeeShowcase.querySelectorAll('[data-coffee-select]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.coffeeSelect === name));
  });
}

function renderCoffeeDetail(name, { announce = false } = {}) {
  if (!elements.coffeeDetail) return;
  const entry = COFFEE_SHOWCASE.find(item => item.name === name) || COFFEE_SHOWCASE[0];
  const item = getCoffeeEntryItem(entry);
  if (!item) return;
  const flavors = getCoffeeFlavors(item);
  const ingredientsMarkup = entry.ingredients.map((line, index) => `
    <li><span class="coffee-ing-num" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span><span>${escapeHtml(line)}</span></li>
  `).join('');

  elements.coffeeDetail.dataset.coffeeDetail = entry.name;
  elements.coffeeDetail.innerHTML = `
    <div class="coffee-detail-visual">
      <img src="${escapeHtml(getItemImagePath(item))}" alt="${escapeHtml(item.name)}" width="640" height="640" loading="lazy" decoding="async">
      <span class="coffee-detail-icon" aria-hidden="true">${escapeHtml(item.craft.icon || '☕')}</span>
    </div>
    <div class="coffee-detail-content">
      <p class="coffee-eyebrow">تفاصيل المشروب · ${escapeHtml(entry.temp)}</p>
      <div class="coffee-detail-top">
        <h3>${escapeHtml(item.name)}</h3>
        <p class="coffee-detail-price">
          <span>السعر</span>
          <strong>${escapeHtml(getCoffeePriceText(item))}</strong>
          <small>${escapeHtml(getCoffeePriceNote(item))}</small>
        </p>
      </div>
      <p class="coffee-detail-desc">${escapeHtml(item.craft.desc || item.craft.intro || '')}</p>
      <div class="coffee-detail-ingredients">
        <h4>المكوّنات</h4>
        <ul>${ingredientsMarkup}</ul>
      </div>
      <div class="coffee-detail-flavors">
        <span class="coffee-detail-flavors-label">أضف نكهة:</span>
        ${createCoffeeFlavorButtons(item, flavors.slice(0, 4))}
      </div>
      <div class="coffee-detail-actions">
        <button class="coffee-detail-cta" type="button" data-coffee-open="${escapeHtml(entry.name)}">اطلب ${escapeHtml(item.name)} على ذوقك <span aria-hidden="true">←</span></button>
        <span class="coffee-detail-hint">اختر الحجم والحليب والنكهات داخل مختبر النكهات</span>
      </div>
    </div>
  `;
  syncCoffeeSelection(entry.name);
  if (announce && elements.coffeeDetailStatus) {
    elements.coffeeDetailStatus.textContent = `عرض تفاصيل ${item.name}`;
  }
}

function renderCoffeePicks() {
  if (!elements.coffeePicks) return;
  const cardsMarkup = COFFEE_PICKS.map(pick => {
    const item = getCoffeeEntryItem({ name: pick.itemName });
    if (!item) return '';
    return `
      <article class="pick-card">
        <span class="pick-pin" aria-hidden="true"></span>
        <div class="pick-card-inner">
          <div class="pick-media">
            <img src="${escapeHtml(getItemImagePath(item))}" alt="${escapeHtml(item.name)}" width="640" height="640" loading="lazy" decoding="async">
            <span class="pick-icon" aria-hidden="true">${escapeHtml(pick.icon)}</span>
          </div>
          <h4>${escapeHtml(pick.title)}</h4>
          <p class="pick-desc">${escapeHtml(pick.note)}</p>
          <p class="pick-price">السعر: <strong>${escapeHtml(getCoffeePriceText(item))}</strong></p>
          <button class="pick-cta" type="button" data-coffee-pick="${escapeHtml(pick.itemName)}" data-preset-label="${escapeHtml(pick.presetLabel)}">جرّب اقتراح الشيف</button>
        </div>
      </article>
    `;
  }).join('');

  elements.coffeePicks.innerHTML = `<div class="coffee-picks-track">${cardsMarkup}</div>`;
}

function renderCoffeeSection() {
  if (!elements.coffeeSection) return;
  renderCoffeeShowcase();
  renderCoffeeDetail(COFFEE_SHOWCASE[0].name);
  renderCoffeePicks();
  if (typeof observeReveal === 'function') {
    observeReveal([...elements.coffeeSection.querySelectorAll('.coffee-hero, .coffee-showcase, .coffee-detail, .coffee-picks')]);
  }
}

function selectCoffeeDrink(name) {
  if (!COFFEE_SHOWCASE.some(entry => entry.name === name)) return;
  renderCoffeeDetail(name, { announce: true });
}

function openCoffeeCraft(name, trigger, initial = {}) {
  const item = findMenuItemByName(name);
  if (!item?.craft) return;
  openCraftModal(item, trigger, initial);
}

// يفعّل تصنيفًا في المنيو ثم ينتقل إليه (يُستخدم من روابط قسم القهوة).
function selectMenuCategory(category) {
  const target = document.querySelector('#menu');
  state.activeCategory = category;
  state.visibleLimit = MENU_PAGE_SIZE;
  state.searchTerm = '';
  if (elements.search) elements.search.value = '';
  updateCategoryButtons();
  renderMenu();
  target?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
  [...elements.categories.querySelectorAll('[data-category]')]
    .find(button => button.dataset.category === category)
    ?.focus({ preventScroll: true });
}

function renderMenu() {
  renderCraftBanner();
  const items = getVisibleItems();
  const visibleItems = items.slice(0, state.visibleLimit);
  const renderKey = getMenuRenderKey();
  const visibleItemIds = visibleItems.map(item => item.id);
  const canAppend = renderKey === renderedMenuKey
    && visibleItemIds.length > renderedMenuItemIds.length
    && renderedMenuItemIds.every((id, index) => id === visibleItemIds[index]);

  elements.grid.setAttribute('aria-busy', 'true');
  if (canAppend) {
    elements.grid.insertAdjacentHTML(
      'beforeend',
      createMenuMarkup(visibleItems, renderedMenuItemIds.length),
    );
  } else {
    elements.grid.innerHTML = createMenuMarkup(visibleItems);
  }
  elements.grid.setAttribute('aria-busy', 'false');
  renderedMenuKey = renderKey;
  renderedMenuItemIds = visibleItemIds;
  elements.empty.hidden = items.length > 0;
  elements.loadMore.hidden = visibleItems.length >= items.length;
  elements.loadMore.textContent = `عرض المزيد (${items.length - visibleItems.length} صنف)`;
  if (elements.resultsStatus) {
    elements.resultsStatus.textContent = items.length
      ? `عدد الأصناف المعروضة: ${visibleItems.length} من ${items.length}`
      : 'لا توجد أصناف مطابقة';
  }
  observeMenuReveal();
}

function requestMenuRender() {
  cancelAnimationFrame(menuRenderFrame);
  menuRenderFrame = requestAnimationFrame(() => {
    renderMenu();
    menuRenderFrame = undefined;
  });
}

function setModalBackgroundInert(isInert) {
  document.querySelectorAll('body > header, body > main, body > footer, body > .mobile-dock, body > #cart-toggle').forEach(element => {
    element.inert = isInert;
  });
}

function openImageModal(item, imageElement) {
  if (!elements.imageModal || !item) return;

  const fallbackApplied = imageElement?.dataset.fallbackApplied === 'true';
  const imagePath = fallbackApplied ? LOGO_IMAGE : (getItemImagePath(item) || LOGO_IMAGE);
  lastFocusedElement = document.activeElement;
  elements.imageModalPhoto.src = imagePath;
  elements.imageModalPhoto.alt = fallbackApplied || !getItemImagePath(item) ? 'شعار الشيخ للحلويات' : item.name;
  elements.imageModalTitle.textContent = item.name;
  elements.imageModal.hidden = false;
  elements.imageModal.setAttribute('aria-hidden', 'false');
  setModalBackgroundInert(true);
  document.body.classList.add('modal-open');
  elements.imageModalClose.focus();
}

function closeImageModal() {
  if (!elements.imageModal || elements.imageModal.hidden) return;

  elements.imageModal.hidden = true;
  elements.imageModal.setAttribute('aria-hidden', 'true');
  setModalBackgroundInert(false);
  document.body.classList.remove('modal-open');
  elements.imageModalPhoto.removeAttribute('src');
  elements.imageModalPhoto.alt = '';
  lastFocusedElement?.focus?.();
}

// ---------------------------------------------------------------------------
// مختبر النكهات (نافذة تخصيص المشروبات والقهوة والحلويات)
// ---------------------------------------------------------------------------

function isCraftModalOpen() {
  return Boolean(elements.craftModal && !elements.craftModal.hidden);
}

function createCraftGroupMarkup(group, groupIndex) {
  const limit = getCraftGroupLimit(group);
  const hint = group.hint || (group.single ? 'خيار واحد' : formatCraftLimitPhrase(limit));
  const options = Array.isArray(group.options) ? group.options : [];
  const iconMarkup = group.icon ? `<span class="craft-group-icon" aria-hidden="true">${escapeHtml(group.icon)}</span> ` : '';

  return `
    <fieldset class="craft-group" data-craft-group="${groupIndex}">
      <legend>
        <span class="craft-group-title">${iconMarkup}${escapeHtml(group.label)}</span>
        <span class="craft-hint">${escapeHtml(hint)}</span>
      </legend>
      <div class="craft-chips">
        ${options.map(option => `<button class="craft-chip" type="button" data-craft-option data-group="${groupIndex}" data-value="${escapeHtml(option)}" aria-pressed="false"><span class="craft-chip-check" aria-hidden="true">✓</span>${escapeHtml(option)}</button>`).join('')}
      </div>
    </fieldset>
  `;
}

function renderCraftGroups(item) {
  elements.craftContent.innerHTML = getCraftGroups(item)
    .map(createCraftGroupMarkup)
    .join('');
}

// اقتراحات جاهزة من «الشيف»: تُطبَّق فقط على المجموعات التي تحمل نفس الاسم والاختيارات المتاحة.
function getCraftPresets(item) {
  const theme = getCraftTheme(item);
  const groups = getCraftGroups(item);
  return (theme.presets || [])
    .map(preset => {
      const picks = groups.map(group => {
        const wanted = Array.isArray(preset.picks?.[group.label]) ? preset.picks[group.label] : [];
        const options = Array.isArray(group.options) ? group.options : [];
        return wanted
          .filter(value => options.includes(value))
          .slice(0, getCraftGroupLimit(group));
      });
      return { label: preset.label, icon: preset.icon || '✨', picks };
    })
    .filter(preset => preset.picks.some(list => list.length));
}

function renderCraftPresets(item) {
  if (!elements.craftPresets || !elements.craftPresetsWrap) return;
  const theme = getCraftTheme(item);
  const presets = getCraftPresets(item);
  craftState.presets = presets;

  if (!presets.length) {
    elements.craftPresets.innerHTML = '';
    elements.craftPresets.hidden = true;
    elements.craftPresetsWrap.hidden = true;
    return;
  }

  if (elements.craftPresetsTitle) {
    elements.craftPresetsTitle.textContent = theme.chefTitle || 'اقتراحات الشيف';
  }
  elements.craftPresets.innerHTML = presets.map((preset, index) => `
    <button class="craft-preset" type="button" data-craft-preset="${index}" aria-pressed="false">
      <span class="craft-preset-icon" aria-hidden="true">${escapeHtml(preset.icon)}</span>
      <span>${escapeHtml(preset.label)}</span>
    </button>
  `).join('');
  elements.craftPresets.hidden = false;
  elements.craftPresetsWrap.hidden = false;
}

function getCraftMoodLabel(pickCount) {
  if (!pickCount) return 'على الطريقة الأصلية';
  if (pickCount <= 2) return 'لمسة خاصة ✨';
  if (pickCount <= 4) return 'مزيج مميز 🌟';
  return 'ابتكار الشيف 👑';
}

function updateCraftPreview({ pulse = false } = {}) {
  if (!craftState) return;
  const groups = getCraftGroups(craftState.item);
  const parts = [];
  let pickCount = 0;
  let doneGroups = 0;

  craftState.options.forEach((picks, index) => {
    if (!picks.length) return;
    doneGroups += 1;
    pickCount += picks.length;
    parts.push(`${groups[index]?.label || 'اختيار'}: ${picks.join('، ')}`);
  });

  elements.craftPreviewOptions.textContent = parts.length
    ? parts.join(' · ')
    : 'على الطريقة الأصلية';
  elements.craftQuantity.textContent = String(craftState.quantity);
  if (elements.craftMood) elements.craftMood.textContent = getCraftMoodLabel(pickCount);
  if (elements.craftReset) {
    elements.craftReset.disabled = !parts.length && craftState.quantity === 1;
  }

  const totalGroups = groups.length;
  if (elements.craftProgress) {
    elements.craftProgress.max = Math.max(1, totalGroups);
    elements.craftProgress.value = doneGroups;
  }
  if (elements.craftProgressText) {
    if (doneGroups === 0) {
      elements.craftProgressText.textContent = 'اختر ما تشاء… أو جرّب اقتراحات الشيف';
    } else if (doneGroups === totalGroups) {
      elements.craftProgressText.textContent = 'تمام! طلبك صار جاهزًا للإضافة إلى السلة';
    } else {
      elements.craftProgressText.textContent = `اخترت ${doneGroups} من ${totalGroups} خطوات`;
    }
  }
  if (pulse) pulseClass(elements.craftPreview, 'is-bumped');
}

function syncCraftChips() {
  if (!craftState) return;
  elements.craftContent.querySelectorAll('[data-craft-option]').forEach(chip => {
    const groupIndex = Number(chip.dataset.group);
    const selected = Boolean(craftState.options[groupIndex]?.includes(chip.dataset.value));
    chip.setAttribute('aria-pressed', String(selected));
  });
}

function applyCraftPreset(index) {
  if (!craftState) return;
  const preset = craftState.presets?.[index];
  if (!preset) return;

  craftState.options = preset.picks.map(picks => [...picks]);
  syncCraftChips();
  updateCraftPreview({ pulse: true });

  elements.craftPresets?.querySelectorAll('[data-craft-preset]').forEach(button => {
    const active = Number(button.dataset.craftPreset) === index;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
    if (active) pulseClass(button, 'is-pop');
  });
  showToast(`جرّب اقتراح الشيف: ${preset.label} ✨`);
}

function openCraftModal(item, trigger, initial = {}) {
  if (!elements.craftModal || !getCraftGroups(item).length) return;
  const themeKey = getCraftThemeKey(item);
  const theme = getCraftTheme(item);
  const imagePath = getItemImagePath(item);

  lastFocusedElement = trigger || document.activeElement;
  craftState = {
    item,
    options: getCraftGroups(item).map(() => []),
    quantity: 1,
    presets: [],
  };

  elements.craftDialog.dataset.theme = themeKey;
  elements.craftKicker.textContent = theme.kicker;
  elements.craftTitle.textContent = item.name;
  if (elements.craftDesc) {
    elements.craftDesc.textContent = item.craft.desc || '';
    elements.craftDesc.hidden = !item.craft.desc;
  }
  elements.craftIntro.textContent = item.craft.intro || 'اختر التفاصيل التي تناسبك وسنجهّز طلبك على ذوقك.';
  elements.craftVisualBadge.textContent = `${item.craft.icon || theme.bannerIcon} ${theme.flag}`;
  if (elements.craftAddLabel) elements.craftAddLabel.textContent = theme.addLabel || 'أضف إلى السلة';

  elements.craftPhoto.classList.remove('is-logo-fallback');
  delete elements.craftPhoto.dataset.fallbackApplied;
  elements.craftPhoto.alt = imagePath ? item.name : 'شعار الشيخ للحلويات';
  elements.craftPhoto.src = imagePath || LOGO_IMAGE;
  if (!imagePath) {
    elements.craftPhoto.classList.add('is-logo-fallback');
    elements.craftPhoto.dataset.fallbackApplied = 'true';
  }

  elements.craftPreviewPrice.textContent = hasKnownPrice(item)
    ? `السعر: ${formatMoney(item.price)} — يتأكد نهائيًا عبر واتساب`
    : 'السعر: عند الطلب — يُؤكَّد عبر واتساب';

  renderCraftPresets(item);
  renderCraftGroups(item);
  if (initial.flavor) applyCraftFlavorValue(initial.flavor);
  updateCraftPreview();

  elements.craftModal.hidden = false;
  elements.craftModal.setAttribute('aria-hidden', 'false');
  setModalBackgroundInert(true);
  document.body.classList.add('modal-open');
  elements.craftClose?.focus();
  elements.craftContent.parentElement?.scrollTo({ top: 0 });

  // عند الفتح من «مختارات الشيف» نطبّق الاقتراح بعد ظهور النافذة ليراه الزبون مباشرة.
  if (initial.presetLabel) {
    const presetIndex = craftState.presets.findIndex(preset => preset.label === initial.presetLabel);
    if (presetIndex >= 0) applyCraftPreset(presetIndex);
  }
}

function closeCraftModal() {
  if (!isCraftModalOpen()) return;

  elements.craftModal.hidden = true;
  elements.craftModal.setAttribute('aria-hidden', 'true');
  if (!elements.imageModal || elements.imageModal.hidden) {
    setModalBackgroundInert(false);
    document.body.classList.remove('modal-open');
  }
  craftState = null;
  elements.craftContent.innerHTML = '';
  if (elements.craftPresets) elements.craftPresets.innerHTML = '';
  lastFocusedElement?.focus?.();
  lastFocusedElement = null;
}

// يفعّل نكهة محددة مسبقًا (عند فتح النافذة من شرائح «+» في قسم القهوة).
function applyCraftFlavorValue(value) {
  if (!craftState || !value) return false;
  const groups = getCraftGroups(craftState.item);
  const groupIndex = groups.findIndex(group => Array.isArray(group.options) && group.options.includes(value));
  if (groupIndex < 0) return false;
  craftState.options[groupIndex] = [value];
  syncCraftChips();
  return true;
}

function toggleCraftChip(button) {
  if (!craftState) return;
  const groupIndex = Number(button.dataset.group);
  const value = button.dataset.value;
  const group = getCraftGroups(craftState.item)[groupIndex];
  if (!group) return;

  const picks = craftState.options[groupIndex];
  const existingIndex = picks.indexOf(value);

  if (existingIndex >= 0) {
    picks.splice(existingIndex, 1);
  } else {
    const limit = getCraftGroupLimit(group);
    if (group.single) {
      picks.splice(0, picks.length, value);
    } else if (picks.length >= limit) {
      showToast(`اختر حتى ${formatCraftLimitPhrase(limit)} من «${group.label}»`);
      return;
    } else {
      picks.push(value);
    }
  }

  if (group.single) {
    elements.craftContent.querySelectorAll(`[data-craft-option][data-group="${groupIndex}"]`).forEach(chip => {
      chip.setAttribute('aria-pressed', String(chip === button ? picks.includes(value) : false));
    });
  } else {
    button.setAttribute('aria-pressed', String(picks.includes(value)));
  }
  // أي تعديل يدوي يلغي تحديد «اقتراح الشيف» لأنه صار مخصصًا بالكامل.
  elements.craftPresets?.querySelectorAll('.craft-preset.is-active').forEach(presetButton => {
    presetButton.classList.remove('is-active');
    presetButton.setAttribute('aria-pressed', 'false');
  });
  pulseClass(button, 'is-pop');
  updateCraftPreview({ pulse: true });
}

function changeCraftQuantity(delta) {
  if (!craftState) return;
  craftState.quantity = Math.min(
    MAX_NON_KG_QUANTITY,
    Math.max(1, craftState.quantity + delta),
  );
  updateCraftPreview();
}

function resetCraftSelection() {
  if (!craftState) return;
  craftState.options = getCraftGroups(craftState.item).map(() => []);
  craftState.quantity = 1;
  syncCraftChips();
  elements.craftPresets?.querySelectorAll('.craft-preset.is-active').forEach(presetButton => {
    presetButton.classList.remove('is-active');
    presetButton.setAttribute('aria-pressed', 'false');
  });
  updateCraftPreview({ pulse: true });
  elements.craftContent.querySelector('[data-craft-option]')?.focus();
}

function addCraftSelectionToCart() {
  if (!craftState) return;
  const { item, options, quantity } = craftState;
  if (addToCart(item, quantity, options)) closeCraftModal();
}

function renderCart() {
  const itemCount = state.cart.reduce((total, line) => total + line.count, 0);
  const { knownTotal, knownLines, pendingLines } = getCartTotals();
  const deliverySelected = isDeliverySelected();
  const hasPending = pendingLines > 0;
  const hasKnown = knownLines > 0;
  const previousCount = Number(elements.cartCount.textContent) || 0;
  const previousTotal = elements.cartTotal.textContent;

  elements.cartCount.textContent = itemCount;
  elements.cartEmpty.hidden = state.cart.length > 0;
  elements.checkoutButton.disabled = state.cart.length === 0;
  elements.checkoutForm.hidden = state.cart.length === 0;
  if (state.cart.length === 0) elements.orderConfirmation.hidden = true;

  if (hasPending) {
    elements.cartTotalLabel.textContent = hasKnown
      ? (deliverySelected ? 'إجمالي الأصناف المعلومة (غير شامل التوصيل)' : 'إجمالي الأصناف المعلومة')
      : 'إجمالي الطلب';
    elements.cartTotal.textContent = hasKnown ? formatMoney(knownTotal) : 'يُحدَّد عبر واتساب';
    elements.cartTotal.classList.toggle('is-pending', !hasKnown);

    const deliveryNote = deliverySelected ? ' ورسوم التوصيل غير مشمولة وتُؤكَّد عبر واتساب.' : '';
    elements.cartNote.textContent = hasKnown
      ? `يوجد ${pendingLines} من الأصناف بسعر عند الطلب؛ يُحدَّد سعرها معك عبر واتساب.${deliveryNote}`
      : `بعض الأصناف سعرها عند الطلب؛ يُحدَّد السعر الإجمالي معك عبر واتساب قبل التجهيز.${deliveryNote}`;
  } else {
    elements.cartTotalLabel.textContent = deliverySelected ? 'إجمالي المنتجات' : 'إجمالي الطلب';
    elements.cartTotal.textContent = formatMoney(knownTotal);
    elements.cartTotal.classList.remove('is-pending');
    elements.cartNote.textContent = deliverySelected
      ? 'السعر المعروض غير شامل التوصيل؛ يتم تأكيد رسومه عبر واتساب.'
      : 'هذا هو إجمالي طلب الاستلام الشخصي.';
  }

  elements.cartItems.innerHTML = state.cart.map((line, index) => {
    const optionsText = getCraftOptionsText(line, false);
    return `
    <div class="cart-line">
      <div>
        <strong>${escapeHtml(line.name)}</strong>
        ${optionsText ? `<span class="cart-line-options">${escapeHtml(optionsText)}</span>` : ''}
        <small>${escapeHtml(getCartLineDescription(line))}</small>
      </div>
      <div class="cart-line-actions">
        <button type="button" data-cart-action="increase" data-index="${index}" aria-label="زيادة كمية ${escapeHtml(line.name)}">+</button>
        <b>${line.count}</b>
        <button type="button" data-cart-action="decrease" data-index="${index}" aria-label="تقليل كمية ${escapeHtml(line.name)}">−</button>
      </div>
    </div>
  `;
  }).join('');

  updateInvoiceBox();
  if (itemCount !== previousCount) pulseClass(elements.cartToggle, 'is-bumped');
  if (elements.cartTotal.textContent !== previousTotal) pulseClass(elements.cartTotal, 'is-bumped');
}

function renderPage() {
  renderCategories();
  renderMenu();
  renderCart();
}

// ---------------------------------------------------------------------------
// السلة والطلب
// ---------------------------------------------------------------------------

function updateControlValue(item, output, action) {
  if (!output) return;

  const currentValue = getSelectedValue(output);
  const step = item.unit === 'kg' ? PACKING_STEP : 1;
  const maximum = item.unit === 'kg' ? MAX_KG_ORDER_VALUE : MAX_NON_KG_QUANTITY;
  const newValue = action === 'increase'
    ? Math.min(maximum, currentValue + step)
    : Math.max(step, currentValue - step);

  output.value = item.unit === 'kg' ? `${newValue} د.ل` : newValue;

  if (item.unit === 'kg') {
    const hint = getWeightHint(item.id);
    if (hint) hint.textContent = getApproxWeightLabel(item, newValue);
  }
}

function resetOrderConfirmation() {
  if (elements.orderConfirmation) elements.orderConfirmation.hidden = true;
  if (elements.orderRetryLink) elements.orderRetryLink.removeAttribute('href');
  invalidateInvoice();
  setCheckoutStatus('');
}

function addToCart(item, selectedValue, rawOptions) {
  const maximum = item.unit === 'kg' ? MAX_KG_ORDER_VALUE : MAX_NON_KG_QUANTITY;
  if (!Number.isFinite(selectedValue) || selectedValue <= 0 || selectedValue > maximum) return false;

  const options = item.craft ? sanitizeCraftOptions(item, rawOptions) : [];
  const optionsKey = getOptionsKey(options);
  const sameLine = state.cart.find(line =>
    line.id === item.id
    && line.selectedValue === selectedValue
    && (line.optionsKey || '') === optionsKey,
  );

  if (sameLine) {
    sameLine.count = Math.min(MAX_CART_LINE_COUNT, sameLine.count + 1);
  } else {
    state.cart.push({ ...item, selectedValue, options, optionsKey, count: 1 });
  }

  renderCart();
  saveCart();
  resetOrderConfirmation();
  showToast(`${item.name} أُضيف إلى السلة ✓`);
  return true;
}

function updateCartLine(index, action) {
  const line = state.cart[index];
  if (!line) return;

  if (action === 'increase') {
    line.count = Math.min(MAX_CART_LINE_COUNT, line.count + 1);
  } else {
    line.count -= 1;
    if (line.count === 0) state.cart.splice(index, 1);
  }

  renderCart();
  saveCart();
  resetOrderConfirmation();
}

function clearCart() {
  state.cart = [];
  saveCart();
  renderCart();
}

function saveCart() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.cart));
  } catch {
    // يبقى الطلب صالحًا خلال الجلسة حتى لو منع المتصفح التخزين المحلي.
  }
}

function restoreCart() {
  try {
    const savedCart = JSON.parse(localStorage.getItem(CART_STORAGE_KEY));
    if (!Array.isArray(savedCart)) return;

    state.cart = savedCart.reduce((cart, line) => {
      const item = getItemById(line?.id);
      const selectedValue = Number(line?.selectedValue);
      const count = Math.floor(Number(line?.count));

      const maximum = item?.unit === 'kg' ? MAX_KG_ORDER_VALUE : MAX_NON_KG_QUANTITY;
      if (!item || !Number.isFinite(selectedValue) || selectedValue <= 0 || selectedValue > maximum || !Number.isFinite(count) || count <= 0 || count > MAX_CART_LINE_COUNT) {
        return cart;
      }

      // قيم الكيلو تُحفظ دائمًا كمضاعفات خمسة دنانير، مثل واجهة الاختيار.
      if (item.unit === 'kg' && selectedValue % PACKING_STEP !== 0) return cart;

      const options = item.craft ? sanitizeCraftOptions(item, line?.options) : [];
      cart.push({ ...item, selectedValue, options, optionsKey: getOptionsKey(options), count });
      return cart;
    }, []);
  } catch {
    // نتجاهل بيانات قديمة أو تالفة بدلاً من تعطيل المتجر.
  }
}

function openCart() {
  elements.cartPanel.inert = false;
  elements.cartPanel.removeAttribute('inert');
  elements.cartPanel.classList.add('open');
  elements.cartPanel.setAttribute('aria-hidden', 'false');
  elements.cartToggle.setAttribute('aria-expanded', 'true');
  elements.backdrop.hidden = false;
  document.body.classList.add('cart-open');
  elements.cartClose.focus();
}

function closeCart() {
  elements.cartPanel.classList.remove('open');
  elements.cartPanel.setAttribute('aria-hidden', 'true');
  elements.cartPanel.inert = true;
  elements.cartPanel.setAttribute('inert', '');
  elements.cartToggle.setAttribute('aria-expanded', 'false');
  elements.backdrop.hidden = true;
  document.body.classList.remove('cart-open');
  elements.cartToggle.focus();
}

function showToast(message = 'تمت إضافة الصنف إلى السلة') {
  elements.toast.textContent = message;
  elements.toast.hidden = false;
  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    elements.toast.hidden = true;
  }, 2500);
}

function setDeliveryFields(deliverySelected) {
  elements.locationField.hidden = !deliverySelected;
  elements.location.required = deliverySelected;
  elements.location.disabled = !deliverySelected;
  if (!deliverySelected) elements.location.value = '';
  renderCart();
}

// ---------------------------------------------------------------------------
// فاتورة PDF للاستلام الشخصي: Canvas عربي RTL ← JPEG ← ملف PDF بسيط بدون مكتبات
// ---------------------------------------------------------------------------

const INVOICE_LAYOUT = Object.freeze({
  canvasWidth: 1240,
  canvasHeight: 1754,
  pageWidth: 595.28,
  pageHeight: 841.89,
});

const INVOICE_COLORS = Object.freeze({
  paper: '#fbf5ee',
  white: '#ffffff',
  brand: '#7d0f22',
  brandBright: '#a5162f',
  deep: '#25030a',
  wine: '#3d0612',
  gold: '#e7b85e',
  goldSoft: '#fbeccf',
  blush: '#f8e6e8',
  blushSoft: '#fcf4f3',
  line: '#e6cdc4',
  ink: '#2c0a11',
  muted: '#6f4f56',
});

function createInvoiceMeta(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: STORE_TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date).reduce((result, part) => {
    result[part.type] = part.value;
    return result;
  }, {});

  let dateLabel;
  try {
    dateLabel = new Intl.DateTimeFormat('ar-LY', {
      timeZone: STORE_TIME_ZONE,
      dateStyle: 'full',
      timeStyle: 'short',
    }).format(date);
  } catch {
    dateLabel = `${parts.year}/${parts.month}/${parts.day} ${parts.hour}:${parts.minute}`;
  }

  return {
    invoiceNumber: `SH-${parts.year}${parts.month}${parts.day}-${parts.hour}${parts.minute}${parts.second}`,
    dateLabel,
  };
}

function getCheckoutOrderData() {
  const formData = new FormData(elements.checkoutForm);
  const { knownTotal, knownLines, pendingLines } = getCartTotals();
  const name = String(formData.get('name') || '').trim();
  const phone = String(formData.get('phone') || '').trim();
  const note = String(formData.get('note') || '').trim();

  return {
    name: name || 'عميل حلويات الشيخ',
    phone: phone || SITE_SETTINGS.phoneDisplay,
    note,
    lines: state.cart.map(line => ({
      name: line.name,
      options: getCraftOptionsText(line, true) || 'على الطريقة الأصلية',
      description: getCartLineDescription(line),
    })),
    knownTotal,
    knownLines,
    pendingLines,
    meta: createInvoiceMeta(),
  };
}

async function ensureInvoiceFonts() {
  if (!document.fonts?.load) return;
  try {
    await Promise.all([
      document.fonts.load('400 24px Alexandria', 'حلويات الشيخ فاتورة 123'),
      document.fonts.load('600 24px Alexandria', 'حلويات الشيخ فاتورة 123'),
      document.fonts.load('700 24px Alexandria', 'حلويات الشيخ فاتورة 123'),
      document.fonts.load('800 24px Alexandria', 'حلويات الشيخ فاتورة 123'),
    ]);
  } catch {
    // نكمل بالخط الاحتياطي إن تعذّر تحميل الخط.
  }
}

function loadInvoiceLogo() {
  return new Promise(resolve => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => resolve(null);
    image.src = LOGO_IMAGE;
  });
}

function setInvoiceFont(ctx, weight, size) {
  ctx.font = `${weight} ${size}px Alexandria, Tahoma, "Segoe UI", sans-serif`;
}

function roundRectPath(ctx, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + width, y, x + width, y + height, r);
  ctx.arcTo(x + width, y + height, x, y + height, r);
  ctx.arcTo(x, y + height, x, y, r);
  ctx.arcTo(x, y, x + width, y, r);
  ctx.closePath();
}

function drawInvoiceText(ctx, text, x, y, options = {}) {
  const {
    align = 'right',
    direction = 'rtl',
    weight = 400,
    size = 24,
    color = INVOICE_COLORS.ink,
  } = options;
  setInvoiceFont(ctx, weight, size);
  ctx.direction = direction;
  ctx.textAlign = align;
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = color;
  ctx.fillText(String(text), x, y);
}

// يصغّر الخط تدريجيًا حتى يدخل النص في العرض المطلوب (للعناوين الطويلة والملاحظات).
function fitInvoiceFontSize(ctx, text, maxWidth, weight, size, minSize = 14) {
  let current = size;
  while (current > minSize) {
    setInvoiceFont(ctx, weight, current);
    if (ctx.measureText(String(text)).width <= maxWidth) break;
    current -= 1;
  }
  return current;
}

function wrapInvoiceText(ctx, text, maxWidth) {
  const words = String(text || '').split(/\s+/).filter(Boolean);
  if (!words.length) return [''];
  const lines = [];
  let line = '';
  words.forEach(word => {
    const candidate = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(candidate).width > maxWidth) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  });
  if (line) lines.push(line);
  return lines;
}

function createInvoiceRowLayouts(ctx, order, scale) {
  const nameSize = Math.round(28 * scale);
  const optionSize = Math.round(21 * scale);
  const detailSize = Math.round(23 * scale);
  const paddingY = Math.round(22 * scale);
  const nameLineHeight = Math.round(39 * scale);
  const optionLineHeight = Math.round(31 * scale);
  const detailLineHeight = Math.round(35 * scale);
  const itemX = 1124;
  const itemWidth = 646;
  const detailX = 452;
  const detailWidth = 340;

  const rows = order.lines.map(line => {
    setInvoiceFont(ctx, 800, nameSize);
    const nameLines = wrapInvoiceText(ctx, line.name, itemWidth);
    setInvoiceFont(ctx, 600, optionSize);
    const optionLines = wrapInvoiceText(ctx, line.options, itemWidth);
    setInvoiceFont(ctx, 700, detailSize);
    const detailLines = wrapInvoiceText(ctx, line.description, detailWidth);
    const rightHeight = nameLines.length * nameLineHeight + optionLines.length * optionLineHeight;
    const leftHeight = detailLines.length * detailLineHeight;
    const height = Math.max(rightHeight, leftHeight) + paddingY * 2;
    return {
      nameLines,
      optionLines,
      detailLines,
      height,
      rightHeight,
      leftHeight,
    };
  });

  const gap = Math.round(14 * scale);
  const totalHeight = rows.reduce((sum, row) => sum + row.height, 0) + gap * Math.max(0, rows.length - 1);

  return {
    rows,
    gap,
    totalHeight,
    nameSize,
    optionSize,
    detailSize,
    paddingY,
    nameLineHeight,
    optionLineHeight,
    detailLineHeight,
    itemX,
    detailX,
  };
}

function drawInvoice(ctx, order, meta, logo) {
  const W = INVOICE_LAYOUT.canvasWidth;
  const H = INVOICE_LAYOUT.canvasHeight;
  const colors = INVOICE_COLORS;
  const rightEdge = W - 84;
  const leftEdge = 84;

  // الخلفية
  ctx.fillStyle = colors.paper;
  ctx.fillRect(0, 0, W, H);

  // ترويسة عنابية متدرجة
  const headerGradient = ctx.createLinearGradient(W, 0, 0, 316);
  headerGradient.addColorStop(0, '#b01a36');
  headerGradient.addColorStop(0.42, colors.brand);
  headerGradient.addColorStop(0.8, '#4a0714');
  headerGradient.addColorStop(1, colors.deep);
  ctx.fillStyle = headerGradient;
  ctx.fillRect(0, 0, W, 316);

  // زخارف دائرية خفيفة
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 255, 255, .1)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(1150, 10, 210, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(1150, 10, 280, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(231, 184, 94, .35)';
  ctx.beginPath();
  ctx.arc(120, 360, 170, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // خط ذهبي أسفل الترويسة
  const goldLine = ctx.createLinearGradient(0, 0, W, 0);
  goldLine.addColorStop(0, colors.gold);
  goldLine.addColorStop(0.5, '#f6d99a');
  goldLine.addColorStop(1, colors.gold);
  ctx.fillStyle = goldLine;
  ctx.fillRect(0, 310, W, 6);

  // الشعار داخل إطار ذهبي
  const logoX = 1090;
  const logoY = 120;
  const logoRadius = 60;
  ctx.save();
  ctx.beginPath();
  ctx.arc(logoX, logoY, logoRadius + 7, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 255, 255, .14)';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = colors.gold;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(logoX, logoY, logoRadius - 2, 0, Math.PI * 2);
  ctx.clip();
  if (logo && logo.naturalWidth) {
    ctx.drawImage(logo, logoX - logoRadius, logoY - logoRadius, logoRadius * 2, logoRadius * 2);
  } else {
    ctx.fillStyle = colors.deep;
    ctx.fillRect(logoX - logoRadius, logoY - logoRadius, logoRadius * 2, logoRadius * 2);
  }
  ctx.restore();
  if (!logo || !logo.naturalWidth) {
    drawInvoiceText(ctx, 'ش', logoX, logoY + 22, { align: 'center', weight: 800, size: 62, color: colors.gold });
  }

  // اسم المحل والشعار النصي
  const brandX = logoX - logoRadius - 26;
  drawInvoiceText(ctx, 'حلويات الشيخ', brandX, 110, { weight: 800, size: 52, color: colors.gold });
  drawInvoiceText(ctx, 'للحلويات والشوكولاتة · تاجوراء – القمودي', brandX, 154, {
    weight: 500,
    size: 23,
    color: 'rgba(255, 255, 255, .92)',
  });
  drawInvoiceText(ctx, 'المذاق الأصيل في كل قطعة', brandX, 192, {
    weight: 600,
    size: 21,
    color: 'rgba(251, 236, 207, .95)',
  });

  // شارة نوع الفاتورة
  roundRectPath(ctx, leftEdge, 70, 322, 58, 29);
  ctx.fillStyle = colors.gold;
  ctx.fill();
  drawInvoiceText(ctx, 'فاتورة استلام شخصي', leftEdge + 161, 109, {
    align: 'center',
    weight: 800,
    size: 25,
    color: colors.deep,
  });
  drawInvoiceText(ctx, 'نسخة العميل — تُسلَّم عند الاستلام', leftEdge + 161, 166, {
    align: 'center',
    weight: 500,
    size: 20,
    color: 'rgba(255, 255, 255, .85)',
  });

  // بطاقة بيانات العميل والفاتورة
  const cardX = 84;
  const cardY = 236;
  const cardW = 1072;
  const cardH = 244;
  roundRectPath(ctx, cardX, cardY + 8, cardW, cardH, 26);
  ctx.fillStyle = 'rgba(37, 3, 10, .09)';
  ctx.fill();
  roundRectPath(ctx, cardX, cardY, cardW, cardH, 26);
  ctx.fillStyle = colors.white;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = colors.line;
  ctx.stroke();

  // العمود الأيمن: بيانات العميل
  const infoRightX = cardX + cardW - 34;
  drawInvoiceText(ctx, 'بيانات العميل', infoRightX, cardY + 52, { weight: 800, size: 22, color: colors.brand });
  const nameSize = fitInvoiceFontSize(ctx, order.name, 620, 800, 34, 18);
  drawInvoiceText(ctx, order.name, infoRightX, cardY + 102, { weight: 800, size: nameSize, color: colors.deep });
  const phoneText = `رقم التواصل: ${order.phone}`;
  const phoneSize = fitInvoiceFontSize(ctx, phoneText, 620, 600, 25, 16);
  drawInvoiceText(ctx, phoneText, infoRightX, cardY + 146, { weight: 600, size: phoneSize, color: colors.ink });
  if (order.note) {
    const noteText = `ملاحظات: ${order.note}`;
    const noteSize = fitInvoiceFontSize(ctx, noteText, 620, 500, 21, 14);
    drawInvoiceText(ctx, noteText, infoRightX, cardY + 190, { weight: 500, size: noteSize, color: colors.muted });
  }

  // فاصل عمودي
  ctx.fillStyle = '#f0ded8';
  ctx.fillRect(478, cardY + 28, 2, cardH - 56);

  // العمود الأيسر: تفاصيل الفاتورة
  const infoLeftX = 446;
  drawInvoiceText(ctx, 'تفاصيل الفاتورة', infoLeftX, cardY + 52, { weight: 800, size: 22, color: colors.brand });
  drawInvoiceText(ctx, 'رقم الفاتورة', infoLeftX, cardY + 88, { weight: 600, size: 19, color: colors.muted });
  drawInvoiceText(ctx, meta.invoiceNumber, infoLeftX, cardY + 120, {
    direction: 'ltr',
    weight: 800,
    size: 25,
    color: colors.deep,
  });
  const dateText = `التاريخ: ${meta.dateLabel}`;
  const dateSize = fitInvoiceFontSize(ctx, dateText, 334, 600, 21, 14);
  drawInvoiceText(ctx, dateText, infoLeftX, cardY + 164, { weight: 600, size: dateSize, color: colors.ink });
  drawInvoiceText(ctx, 'الاستلام: شخصي من المحل', infoLeftX, cardY + 204, { weight: 800, size: 22, color: colors.brand });

  // عنوان قسم الأصناف
  roundRectPath(ctx, rightEdge + 14, 512, 8, 30, 4);
  ctx.fillStyle = colors.gold;
  ctx.fill();
  drawInvoiceText(ctx, 'تفاصيل الطلب', rightEdge, 538, { weight: 800, size: 30, color: colors.deep });
  drawInvoiceText(ctx, `عدد الأصناف: ${order.lines.length}`, leftEdge, 538, {
    align: 'left',
    weight: 600,
    size: 22,
    color: colors.muted,
  });

  // رأس الجدول
  const tableHeaderY = 558;
  const tableHeaderH = 58;
  const tableGradient = ctx.createLinearGradient(rightEdge, 0, leftEdge, 0);
  tableGradient.addColorStop(0, colors.brand);
  tableGradient.addColorStop(1, colors.brandBright);
  roundRectPath(ctx, leftEdge, tableHeaderY, 1072, tableHeaderH, 16);
  ctx.fillStyle = tableGradient;
  ctx.fill();
  drawInvoiceText(ctx, 'الصنف والتخصيص', 1126, tableHeaderY + 38, { weight: 800, size: 23, color: '#ffffff' });
  drawInvoiceText(ctx, 'الكمية / القيمة', 452, tableHeaderY + 38, { weight: 800, size: 23, color: '#ffffff' });

  // صفوف الأصناف: قياس ثم تصغير تلقائي إن طال الطلب
  const rowsStartY = tableHeaderY + tableHeaderH + 18;
  const maxRowsHeight = 750;
  let scale = 1;
  let layout = createInvoiceRowLayouts(ctx, order, scale);
  for (let attempt = 0; attempt < 8 && layout.totalHeight > maxRowsHeight; attempt += 1) {
    scale = Math.max(0.62, scale * (maxRowsHeight / layout.totalHeight) * 0.97);
    layout = createInvoiceRowLayouts(ctx, order, scale);
  }

  let hiddenCount = 0;
  if (layout.totalHeight > maxRowsHeight) {
    let used = 0;
    let fitCount = 0;
    layout.rows.forEach((row, index) => {
      const next = used + (index > 0 ? layout.gap : 0) + row.height;
      if (next > maxRowsHeight - 44) return;
      used = next;
      fitCount += 1;
    });
    hiddenCount = layout.rows.length - fitCount;
    layout = { ...layout, rows: layout.rows.slice(0, fitCount) };
  }

  let rowY = rowsStartY;
  layout.rows.forEach((row, index) => {
    roundRectPath(ctx, leftEdge, rowY, 1072, row.height, 16);
    ctx.fillStyle = index % 2 === 0 ? colors.white : colors.blushSoft;
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = colors.line;
    ctx.stroke();

    const barGradient = ctx.createLinearGradient(0, rowY + 16, 0, rowY + row.height - 16);
    barGradient.addColorStop(0, colors.brandBright);
    barGradient.addColorStop(1, colors.gold);
    roundRectPath(ctx, 1136, rowY + 16, 7, Math.max(20, row.height - 32), 3.5);
    ctx.fillStyle = barGradient;
    ctx.fill();

    let top = rowY + layout.paddingY;
    row.nameLines.forEach(lineText => {
      drawInvoiceText(ctx, lineText, layout.itemX, top + layout.nameSize, {
        weight: 800,
        size: layout.nameSize,
        color: colors.deep,
      });
      top += layout.nameLineHeight;
    });
    row.optionLines.forEach(lineText => {
      drawInvoiceText(ctx, lineText, layout.itemX, top + layout.optionSize, {
        weight: 600,
        size: layout.optionSize,
        color: colors.brand,
      });
      top += layout.optionLineHeight;
    });

    let detailTop = rowY + layout.paddingY + Math.max(0, (row.rightHeight - row.leftHeight) / 2);
    row.detailLines.forEach(lineText => {
      drawInvoiceText(ctx, lineText, layout.detailX, detailTop + layout.detailSize, {
        weight: 700,
        size: layout.detailSize,
        color: colors.ink,
      });
      detailTop += layout.detailLineHeight;
    });

    rowY += row.height + layout.gap;
  });

  const rowsEndY = rowY;
  if (hiddenCount > 0) {
    drawInvoiceText(ctx, `+ ${hiddenCount} أصناف أخرى في الطلب`, layout.detailX, rowsEndY + 26, {
      weight: 700,
      size: 21,
      color: colors.brand,
    });
  }

  // صندوق الإجمالي والملاحظات
  const totalsY = Math.min(Math.max(rowsEndY, rowsStartY) + 40, 1418);
  const totalsX = leftEdge;
  const totalsW = 480;
  const totalsH = 144;
  const totalsGradient = ctx.createLinearGradient(totalsX + totalsW, totalsY, totalsX, totalsY + totalsH);
  totalsGradient.addColorStop(0, colors.brandBright);
  totalsGradient.addColorStop(0.55, colors.brand);
  totalsGradient.addColorStop(1, colors.wine);
  roundRectPath(ctx, totalsX, totalsY, totalsW, totalsH, 24);
  ctx.fillStyle = totalsGradient;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = colors.gold;
  ctx.stroke();

  const totalRightX = totalsX + totalsW - 32;
  drawInvoiceText(ctx, 'إجمالي الطلب', totalRightX, totalsY + 48, { weight: 700, size: 24, color: colors.goldSoft });
  if (order.pendingLines > 0 && order.knownTotal > 0) {
    drawInvoiceText(ctx, formatMoney(order.knownTotal), totalRightX, totalsY + 98, {
      weight: 800,
      size: 40,
      color: colors.gold,
    });
    drawInvoiceText(ctx, '+ أصناف يُحدَّد سعرها عبر واتساب', totalRightX, totalsY + 128, {
      weight: 500,
      size: 19,
      color: colors.goldSoft,
    });
  } else if (order.pendingLines > 0) {
    drawInvoiceText(ctx, 'يُحدَّد عبر واتساب', totalRightX, totalsY + 102, {
      weight: 800,
      size: 36,
      color: colors.gold,
    });
  } else {
    drawInvoiceText(ctx, formatMoney(order.knownTotal), totalRightX, totalsY + 104, {
      weight: 800,
      size: 44,
      color: colors.gold,
    });
  }

  // ملاحظات بجانب صندوق الإجمالي
  const notesX = rightEdge;
  const notesMaxWidth = 552;
  drawInvoiceText(ctx, 'ملاحظات مهمة', notesX, totalsY + 34, { weight: 800, size: 22, color: colors.brand });
  const notes = [];
  if (order.pendingLines > 0) {
    notes.push('يشمل الطلب أصنافًا يُحدَّد سعرها عند التأكيد عبر واتساب؛ الإجمالي النهائي يُعتمد بعد مراجعة الطلب.');
  }
  notes.push('الدفع نقدًا عند الاستلام الشخصي من المحل.');
  notes.push('الأسعار بالدينار الليبي (د.ل).');
  let noteBaseline = totalsY + 68;
  setInvoiceFont(ctx, 500, 20);
  notes.forEach(note => {
    wrapInvoiceText(ctx, note, notesMaxWidth).forEach(lineText => {
      drawInvoiceText(ctx, lineText, notesX, noteBaseline, { weight: 500, size: 20, color: colors.muted });
      noteBaseline += 30;
    });
  });

  // تذييل الفاتورة
  ctx.fillStyle = colors.line;
  ctx.fillRect(leftEdge, 1620, 1072, 2);
  ctx.save();
  ctx.translate(W / 2, 1620);
  ctx.rotate(Math.PI / 4);
  ctx.fillStyle = colors.gold;
  ctx.fillRect(-7, -7, 14, 14);
  ctx.restore();

  drawInvoiceText(ctx, 'شكرًا لاختيارك حلويات الشيخ', rightEdge, 1678, { weight: 800, size: 28, color: colors.brand });
  drawInvoiceText(ctx, `هاتف: ${SITE_SETTINGS.phoneDisplay}`, leftEdge, 1676, {
    align: 'left',
    weight: 700,
    size: 23,
    color: colors.deep,
  });
  drawInvoiceText(ctx, 'تاجوراء – القمودي · السبت–الخميس 9 ص–10 م · الجمعة 3:30 م–10 م', rightEdge, 1712, {
    weight: 500,
    size: 19,
    color: colors.muted,
  });
  drawInvoiceText(ctx, 'واتساب: \u2066+218 91 985 0139\u2069', leftEdge, 1712, {
    align: 'left',
    direction: 'rtl',
    weight: 600,
    size: 20,
    color: colors.ink,
  });
  drawInvoiceText(ctx, 'فاتورة إلكترونية صادرة من موقع حلويات الشيخ · استلام شخصي · صفحة 1 من 1', W / 2, 1742, {
    align: 'center',
    weight: 500,
    size: 18,
    color: colors.muted,
  });
}

function canvasToBytes(canvas, type = 'image/jpeg', quality = 0.92) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(blob => {
      if (!blob) {
        reject(new Error('Canvas export failed'));
        return;
      }
      if (blob.arrayBuffer) {
        blob.arrayBuffer().then(resolve, reject);
        return;
      }
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(reader.error || new Error('FileReader failed'));
      reader.readAsArrayBuffer(blob);
    }, type, quality);
  });
}

// يبني ملف PDF من صفحة واحدة تضم صورة JPEG (DCTDecode) بدون أي مكتبة خارجية.
function buildPdfFromJpeg(jpegBytes, imageWidth, imageHeight, pageWidth, pageHeight) {
  const encoder = new TextEncoder();
  const chunks = [];
  const offsets = [];
  let offset = 0;

  const push = chunk => {
    const bytes = typeof chunk === 'string' ? encoder.encode(chunk) : chunk;
    chunks.push(bytes);
    offset += bytes.length;
  };
  const startObject = () => {
    offsets.push(offset);
  };

  push('%PDF-1.4\n');
  push(new Uint8Array([0x25, 0xe2, 0xe3, 0xcf, 0xd3, 0x0a]));

  startObject();
  push('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

  startObject();
  push('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');

  startObject();
  push(`3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth.toFixed(2)} ${pageHeight.toFixed(2)}] /Resources << /XObject << /Im0 4 0 R >> /ProcSet [/PDF /ImageC] >> /Contents 5 0 R >>\nendobj\n`);

  startObject();
  push(`4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${imageWidth} /Height ${imageHeight} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.length} >>\nstream\n`);
  push(jpegBytes);
  push('\nendstream\nendobj\n');

  startObject();
  const pageContent = `q\n${pageWidth.toFixed(2)} 0 0 ${pageHeight.toFixed(2)} 0 0 cm\n/Im0 Do\nQ\n`;
  push(`5 0 obj\n<< /Length ${pageContent.length} >>\nstream\n${pageContent}endstream\nendobj\n`);

  const xrefOffset = offset;
  push(`xref\n0 6\n0000000000 65535 f \n`);
  offsets.forEach(objectOffset => {
    push(`${String(objectOffset).padStart(10, '0')} 00000 n \n`);
  });
  push(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`);

  const totalLength = chunks.reduce((sum, chunk) => sum + chunk.length, 0);
  const pdfBytes = new Uint8Array(totalLength);
  let position = 0;
  chunks.forEach(chunk => {
    pdfBytes.set(chunk, position);
    position += chunk.length;
  });
  return pdfBytes;
}

async function generateInvoiceAssets(order) {
  await ensureInvoiceFonts();
  const logo = await loadInvoiceLogo();
  const canvas = document.createElement('canvas');
  canvas.width = INVOICE_LAYOUT.canvasWidth;
  canvas.height = INVOICE_LAYOUT.canvasHeight;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D is unavailable');

  drawInvoice(ctx, order, order.meta, logo);
  const jpegBytes = new Uint8Array(await canvasToBytes(canvas, 'image/jpeg', 0.92));
  const pdfBytes = buildPdfFromJpeg(
    jpegBytes,
    INVOICE_LAYOUT.canvasWidth,
    INVOICE_LAYOUT.canvasHeight,
    INVOICE_LAYOUT.pageWidth,
    INVOICE_LAYOUT.pageHeight,
  );
  // data URL جاهز للطباعة داخل الصفحة (يُسمح به ضمن img-src 'self' data: في CSP).
  const dataUrl = canvas.toDataURL('image/jpeg', 0.92);
  return { pdfBytes, jpegBytes, dataUrl, meta: order.meta };
}

const INVOICE_BUTTONS = [
  { key: 'pdf', el: 'invoiceDownload', label: 'invoiceDownloadLabel', text: 'تحميل PDF', busyText: 'جارٍ تجهيز الفاتورة…' },
  { key: 'image', el: 'invoiceImage', label: 'invoiceImageLabel', text: 'حفظ كصورة JPG', busyText: 'جارٍ تجهيز الصورة…' },
  { key: 'print', el: 'invoicePrint', label: 'invoicePrintLabel', text: 'طباعة الفاتورة', busyText: 'جارٍ تجهيز الطباعة…' },
];

function setInvoiceButtonsBusy(busy, activeAction = '') {
  INVOICE_BUTTONS.forEach(({ key, el, label, text, busyText }) => {
    const button = elements[el];
    if (!button) return;
    button.disabled = busy;
    const isActive = busy && key === activeAction;
    button.classList.toggle('is-busy', isActive);
    if (isActive) button.setAttribute('aria-busy', 'true');
    else button.removeAttribute('aria-busy');
    const labelEl = elements[label];
    if (labelEl) labelEl.textContent = isActive ? busyText : text;
  });
}

function invalidateInvoice() {
  invoiceRequestId += 1;
  invoiceBusy = false;
  if (invoiceState) {
    [invoiceState.pdfUrl, invoiceState.imageUrl].filter(Boolean).forEach(url => {
      try {
        URL.revokeObjectURL(url);
      } catch {
        // رابط مؤقت أُلغي مسبقًا.
      }
    });
  }
  invoiceState = null;
  elements.invoicePrintImage?.removeAttribute('src');
  setInvoiceButtonsBusy(false);
}

function updateInvoiceBox() {
  if (!elements.invoiceBox) return;
  elements.invoiceBox.hidden = !(isPickupSelected() && state.cart.length > 0);
}

// ينشئ نسخة الفاتورة مرة واحدة (PDF + صورة JPG + data URL للطباعة) ويعيد استخدامها حتى تتغير بيانات الطلب.
async function ensureInvoiceState(requestId) {
  if (invoiceState) return invoiceState;
  const file = await generateInvoiceAssets(getCheckoutOrderData());
  const nextState = {
    pdfUrl: URL.createObjectURL(new Blob([file.pdfBytes], { type: 'application/pdf' })),
    imageUrl: URL.createObjectURL(new Blob([file.jpegBytes], { type: 'image/jpeg' })),
    dataUrl: file.dataUrl,
    invoiceNumber: file.meta.invoiceNumber,
    pdfFileName: `فاتورة-الشيخ-${file.meta.invoiceNumber}.pdf`,
    imageFileName: `فاتورة-الشيخ-${file.meta.invoiceNumber}.jpg`,
  };
  if (requestId !== invoiceRequestId) {
    URL.revokeObjectURL(nextState.pdfUrl);
    URL.revokeObjectURL(nextState.imageUrl);
    return null;
  }
  invoiceState = nextState;
  return invoiceState;
}

function triggerFileDownload(url, fileName) {
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  link.rel = 'noopener';
  document.body.append(link);
  link.click();
  link.remove();
}

async function downloadInvoice(mode = 'manual') {
  if (invoiceBusy || !isPickupSelected() || !state.cart.length) return;
  const requestId = ++invoiceRequestId;
  invoiceBusy = true;
  setInvoiceButtonsBusy(true, 'pdf');

  try {
    const invoice = await ensureInvoiceState(requestId);
    if (!invoice) return;
    triggerFileDownload(invoice.pdfUrl, invoice.pdfFileName);
    if (mode === 'auto') {
      setCheckoutStatus('فُتح واتساب في تبويب جديد، ونُزّلت فاتورة PDF للاستلام الشخصي. أرسل الرسالة هناك ثم اضغط «تم الإرسال — إفراغ السلة».');
    } else {
      setCheckoutStatus(`تم تجهيز فاتورة PDF (${invoice.pdfFileName}) وتنزيلها.`);
    }
  } catch {
    if (mode === 'auto') {
      setCheckoutStatus('فُتح واتساب في تبويب جديد. تعذّر تجهيز فاتورة PDF تلقائيًا؛ يمكنك إعادة المحاولة من زر «تحميل PDF».');
    } else {
      setCheckoutStatus('تعذّر تجهيز فاتورة PDF الآن؛ أعد المحاولة بعد لحظات.');
    }
  } finally {
    if (requestId === invoiceRequestId) {
      invoiceBusy = false;
      setInvoiceButtonsBusy(false);
    }
  }
}

async function downloadInvoiceImage() {
  if (invoiceBusy || !isPickupSelected() || !state.cart.length) return;
  const requestId = ++invoiceRequestId;
  invoiceBusy = true;
  setInvoiceButtonsBusy(true, 'image');

  try {
    const invoice = await ensureInvoiceState(requestId);
    if (!invoice) return;
    triggerFileDownload(invoice.imageUrl, invoice.imageFileName);
    setCheckoutStatus(`تم حفظ الفاتورة كصورة (${invoice.imageFileName}). أرسلها أو أظهرها لمن يحضر طلبك.`);
  } catch {
    setCheckoutStatus('تعذّر حفظ الفاتورة كصورة الآن؛ أعد المحاولة بعد لحظات.');
  } finally {
    if (requestId === invoiceRequestId) {
      invoiceBusy = false;
      setInvoiceButtonsBusy(false);
    }
  }
}

async function printInvoice() {
  if (invoiceBusy || !isPickupSelected() || !state.cart.length) return;
  const requestId = ++invoiceRequestId;
  invoiceBusy = true;
  setInvoiceButtonsBusy(true, 'print');

  try {
    const invoice = await ensureInvoiceState(requestId);
    if (!invoice) return;
    const image = elements.invoicePrintImage;
    if (!image) throw new Error('Print area is unavailable');
    image.alt = `فاتورة حلويات الشيخ رقم ${invoice.invoiceNumber}`;

    if (image.getAttribute('src') !== invoice.dataUrl) {
      await new Promise((resolve, reject) => {
        image.addEventListener('load', resolve, { once: true });
        image.addEventListener('error', () => reject(new Error('Invoice image failed to load')), { once: true });
        image.setAttribute('src', invoice.dataUrl);
      });
    }
    if (requestId !== invoiceRequestId) return;
    if (typeof window.print !== 'function') throw new Error('Printing is unavailable');

    // نمط الطباعة يعزل صورة الفاتورة على صفحة A4 واحدة، ثم يُزال الوضع بعد إغلاق النافذة.
    const root = document.documentElement;
    const cleanup = () => {
      root.classList.remove('invoice-print-mode');
      window.removeEventListener('afterprint', cleanup);
    };
    root.classList.add('invoice-print-mode');
    window.addEventListener('afterprint', cleanup);
    window.print();
    window.setTimeout(cleanup, 30000);
    setCheckoutStatus('فُتحت نافذة الطباعة؛ اختر الطابعة أو «حفظ بتنسيق PDF» ثم أكّد. إن لم تظهر النافذة فأعد المحاولة.');
  } catch {
    document.documentElement.classList.remove('invoice-print-mode');
    setCheckoutStatus('تعذّر تجهيز الفاتورة للطباعة الآن؛ أعد المحاولة بعد لحظات.');
  } finally {
    if (requestId === invoiceRequestId) {
      invoiceBusy = false;
      setInvoiceButtonsBusy(false);
    }
  }
}

function createWhatsappMessage(formData) {
  const isDelivery = formData.get('fulfillment') === 'delivery';
  const lines = state.cart.map(getCartMessageLine).join('\n');
  const { knownTotal, pendingLines } = getCartTotals();
  let totalLine;

  if (pendingLines > 0) {
    if (knownTotal > 0) {
      totalLine = `إجمالي الأصناف المعلومة: ${formatMoney(knownTotal)}${isDelivery ? ' (غير شامل التوصيل)' : ''} + أصناف يُحدَّد سعرها عند التأكيد عبر واتساب`;
    } else {
      totalLine = 'إجمالي الطلب: يُحدَّد السعر عبر واتساب';
    }
  } else {
    totalLine = isDelivery
      ? `إجمالي المنتجات: ${formatMoney(knownTotal)} (غير شامل التوصيل)`
      : `إجمالي الطلب: ${formatMoney(knownTotal)}`;
  }

  return [
    `طلب جديد من موقع ${SITE_SETTINGS.orderBusinessName}`,
    '',
    lines,
    '',
    totalLine,
    `طريقة الاستلام: ${isDelivery ? 'توصيل' : 'استلام شخصي'}`,
    `الاسم: ${formData.get('name')}`,
    `رقم التواصل: ${formData.get('phone')}`,
    isDelivery ? `الموقع: ${formData.get('location')}` : '',
    formData.get('note') ? `ملاحظات العميل: ${formData.get('note')}` : '',
  ].filter(Boolean).join('\n');
}

function completeOrder(event) {
  event.preventDefault();
  validateCheckoutDetails();
  if (!elements.checkoutForm.reportValidity()) {
    setCheckoutStatus('راجِع الحقول المطلوبة والمعلّمة برسالة خطأ قبل إرسال الطلب.');
    return;
  }
  if (!state.cart.length) {
    showToast('أضف صنفًا واحدًا على الأقل قبل إرسال الطلب');
    setCheckoutStatus('أضف صنفًا واحدًا على الأقل قبل إرسال الطلب.');
    return;
  }

  const formData = new FormData(elements.checkoutForm);
  const isPickup = formData.get('fulfillment') === 'pickup';
  const message = createWhatsappMessage(formData);
  const whatsappUrl = `https://wa.me/${SITE_SETTINGS.whatsappNumber}?text=${encodeURIComponent(message)}`;

  // نفتح واتساب أولًا وبشكل متزامن قبل أي عمل غير متزامن (توليد الفاتورة).
  window.open(whatsappUrl, '_blank', 'noopener');
  // لا نفرّغ السلة تلقائيًا: قد يُحجب التبويب الجديد أو يغلق المستخدم واتساب قبل الإرسال.
  // تبقى السلة والبيانات كما هي حتى يضغط المستخدم زر التأكيد بعد إرسال الرسالة.
  elements.orderRetryLink.href = whatsappUrl;
  if (elements.orderConfirmationText) {
    elements.orderConfirmationText.textContent = isPickup
      ? 'إذا لم يُفتح واتساب تلقائيًا استخدم الزر التالي. فاتورة PDF للاستلام الشخصي جاهزة للتنزيل من صندوق الفاتورة داخل نموذج الطلب، ويمكنك أيضًا حفظها كصورة أو طباعتها لتسليمها لمن يحضر الطلب. بعد إرسال الرسالة داخل واتساب اضغط «تم الإرسال — إفراغ السلة».'
      : 'إذا لم يُفتح واتساب تلقائيًا استخدم الزر التالي. بعد إرسال الرسالة داخل واتساب اضغط «تم الإرسال — إفراغ السلة».';
  }
  elements.orderConfirmation.hidden = false;
  if (isPickup) {
    setCheckoutStatus('فُتح واتساب في تبويب جديد، وجارٍ تجهيز فاتورة PDF للاستلام الشخصي…');
    showToast('فُتح واتساب ونُجهّز فاتورة PDF 📄');
    downloadInvoice('auto');
  } else {
    setCheckoutStatus('فُتح واتساب في تبويب جديد. أرسل الرسالة هناك ثم اضغط «تم الإرسال — إفراغ السلة».');
    showToast('فُتح واتساب لإرسال طلبك');
  }
}

function clearOrderAfterSend() {
  elements.checkoutForm.reset();
  setDeliveryFields(isDeliverySelected());
  resetOrderConfirmation();
  clearCart();
  showToast('تم إفراغ السلة. نتمنى لك يومًا حلوًا ✓');
}

// ---------------------------------------------------------------------------
// أحداث الصفحة
// ---------------------------------------------------------------------------

elements.categories.addEventListener('click', event => {
  const button = event.target.closest('[data-category]');
  if (!button) return;

  state.activeCategory = button.dataset.category;
  state.visibleLimit = MENU_PAGE_SIZE;
  updateCategoryButtons();
  renderMenu();
});

elements.search.addEventListener('input', event => {
  state.searchTerm = event.target.value;
  state.visibleLimit = MENU_PAGE_SIZE;
  clearTimeout(searchTimer);
  searchTimer = setTimeout(requestMenuRender, SEARCH_DEBOUNCE_MS);
});

elements.loadMore.addEventListener('click', () => {
  state.visibleLimit += MENU_PAGE_SIZE;
  renderMenu();
});

elements.grid.addEventListener('click', event => {
  const button = event.target.closest('[data-action]');
  if (!button) return;

  const item = getItemById(button.dataset.id);
  if (!item) return;

  if (button.dataset.action === 'zoom') {
    openImageModal(item, button.querySelector('img'));
    return;
  }

  if (button.dataset.action === 'inquire') {
    const message = `مرحبًا، أريد معرفة سعر صنف ${item.name} من ${SITE_SETTINGS.orderBusinessName}.`;
    window.open(
      `https://wa.me/${SITE_SETTINGS.whatsappNumber}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener',
    );
    showToast('تم فتح واتساب للاستفسار عن السعر');
    return;
  }

  if (button.dataset.action === 'customize') {
    if (item.craft) openCraftModal(item, button);
    return;
  }

  const output = getControlOutput(item.id);

  if (button.dataset.action === 'increase' || button.dataset.action === 'decrease') {
    updateControlValue(item, output, button.dataset.action);
    return;
  }

  if (button.dataset.action === 'add') {
    const selectedValue = getSelectedValue(output);
    if (selectedValue > 0) addToCart(item, selectedValue);
  }
});

elements.grid.addEventListener('error', event => {
  const image = event.target;
  if (!(image instanceof HTMLImageElement) || !image.matches('[data-product-image]')) return;

  if (image.dataset.fallbackApplied !== 'true') {
    image.dataset.productName = image.alt;
    image.dataset.fallbackApplied = 'true';
    image.src = LOGO_IMAGE;
    image.alt = 'شعار الشيخ للحلويات';
    image.classList.add('is-logo-fallback');
    image.closest('.item-photo')?.classList.add('has-image-fallback');
    return;
  }

  const placeholder = document.createElement('div');
  placeholder.innerHTML = createPlaceholderMarkup(image.dataset.productName || 'الصنف');
  (image.closest('.image-zoom') || image).replaceWith(placeholder.firstElementChild);
}, true);

elements.grid.addEventListener('load', event => {
  if (event.target instanceof HTMLImageElement && event.target.matches('[data-product-image]')) {
    event.target.classList.add('is-loaded');
  }
}, true);

elements.cartItems.addEventListener('click', event => {
  const button = event.target.closest('[data-cart-action]');
  if (!button) return;

  updateCartLine(Number(button.dataset.index), button.dataset.cartAction);
});

elements.cartToggle.addEventListener('click', openCart);
elements.cartClose.addEventListener('click', closeCart);
elements.backdrop.addEventListener('click', closeCart);
elements.imageModalClose.addEventListener('click', closeImageModal);
elements.imageModal.addEventListener('click', event => {
  if (event.target === elements.imageModal) closeImageModal();
});

function trapFocusIn(event, container) {
  const focusableElements = [...container.querySelectorAll(
    'button:not(:disabled), [href], input:not(:disabled), textarea:not(:disabled), select:not(:disabled), [tabindex]:not([tabindex="-1"])',
  )].filter(element => !element.hidden && element.getClientRects().length > 0);
  if (!focusableElements.length) {
    event.preventDefault();
    return;
  }

  const firstElement = focusableElements[0];
  const lastElement = focusableElements.at(-1);
  const focusIsInside = container.contains(document.activeElement);
  if (event.shiftKey && (!focusIsInside || document.activeElement === firstElement)) {
    event.preventDefault();
    lastElement.focus();
  } else if (!event.shiftKey && (!focusIsInside || document.activeElement === lastElement)) {
    event.preventDefault();
    firstElement.focus();
  }
}

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    if (isCraftModalOpen()) {
      closeCraftModal();
      return;
    }
    if (elements.imageModal && !elements.imageModal.hidden) {
      closeImageModal();
      return;
    }
    if (elements.cartPanel.classList.contains('open')) closeCart();
    return;
  }

  if (event.key !== 'Tab') return;
  if (isCraftModalOpen()) {
    trapFocusIn(event, elements.craftModal);
    return;
  }
  if (elements.imageModal && !elements.imageModal.hidden) {
    trapFocusIn(event, elements.imageModal);
    return;
  }
  if (elements.cartPanel.classList.contains('open')) {
    trapFocusIn(event, elements.cartPanel);
  }
});

// أحداث مختبر النكهات
if (elements.craftBanner) {
  elements.craftBanner.addEventListener('click', event => {
    const button = event.target.closest('[data-craft-pick]');
    if (!button) return;
    const item = getItemById(button.dataset.craftPick);
    if (item?.craft) openCraftModal(item, button);
  });
}

if (elements.craftModal) {
  elements.craftClose.addEventListener('click', closeCraftModal);
  elements.craftModal.addEventListener('click', event => {
    if (event.target === elements.craftModal) closeCraftModal();
  });

  elements.craftContent.addEventListener('click', event => {
    const chip = event.target.closest('[data-craft-option]');
    if (chip) toggleCraftChip(chip);
  });

  elements.craftModal.addEventListener('click', event => {
    const quantityButton = event.target.closest('[data-craft-qty]');
    if (quantityButton) {
      changeCraftQuantity(quantityButton.dataset.craftQty === 'increase' ? 1 : -1);
    }
  });

  elements.craftReset?.addEventListener('click', resetCraftSelection);
  elements.craftAdd?.addEventListener('click', addCraftSelectionToCart);
  elements.craftPresets?.addEventListener('click', event => {
    const presetButton = event.target.closest('[data-craft-preset]');
    if (presetButton) applyCraftPreset(Number(presetButton.dataset.craftPreset));
  });

  elements.craftPhoto?.addEventListener('error', () => {
    if (elements.craftPhoto.dataset.fallbackApplied === 'true') return;
    elements.craftPhoto.dataset.fallbackApplied = 'true';
    elements.craftPhoto.src = LOGO_IMAGE;
    elements.craftPhoto.alt = 'شعار الشيخ للحلويات';
    elements.craftPhoto.classList.add('is-logo-fallback');
  });
}

// أحداث قسم القهوة (تفويض واحد لكل الأزرار المولّدة)
if (elements.coffeeSection) {
  elements.coffeeSection.addEventListener('click', event => {
    const categoryLink = event.target.closest('[data-category-link]');
    if (categoryLink) {
      event.preventDefault();
      selectMenuCategory(categoryLink.dataset.categoryLink);
      return;
    }

    const flavorButton = event.target.closest('[data-coffee-flavor]');
    if (flavorButton) {
      openCoffeeCraft(flavorButton.dataset.coffeeItem, flavorButton, { flavor: flavorButton.dataset.coffeeFlavor });
      return;
    }

    const openButton = event.target.closest('[data-coffee-open]');
    if (openButton) {
      openCoffeeCraft(openButton.dataset.coffeeOpen, openButton);
      return;
    }

    const selectButton = event.target.closest('[data-coffee-select]');
    if (selectButton) {
      selectCoffeeDrink(selectButton.dataset.coffeeSelect);
      pulseClass(selectButton, 'is-pop');
      return;
    }

    const pickButton = event.target.closest('[data-coffee-pick]');
    if (pickButton) {
      openCoffeeCraft(pickButton.dataset.coffeePick, pickButton, { presetLabel: pickButton.dataset.presetLabel });
    }
  });
}

elements.checkoutForm.addEventListener('change', event => {
  if (event.target.name === 'fulfillment') {
    setDeliveryFields(event.target.value === 'delivery');
  }
  resetOrderConfirmation();
});

elements.checkoutForm.addEventListener('input', event => {
  if (event.target === elements.phone || event.target.name === 'name' || event.target.name === 'location') {
    validateCheckoutDetails();
  }
  resetOrderConfirmation();
});
elements.phone.addEventListener('blur', validatePhoneInput);

elements.checkoutForm.addEventListener('submit', completeOrder);
elements.orderClearButton.addEventListener('click', clearOrderAfterSend);
elements.invoiceDownload?.addEventListener('click', () => downloadInvoice('manual'));
elements.invoiceImage?.addEventListener('click', downloadInvoiceImage);
elements.invoicePrint?.addEventListener('click', printInvoice);

// أنيميشن الظهور التدريجي عند التمرير (يتعطل تلقائيًا مع prefers-reduced-motion).
function initMenuReveal() {
  if (prefersReducedMotion() || !('IntersectionObserver' in window)) return;
  revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const target = entry.target;
      target.classList.add('is-visible');
      revealObserver.unobserve(target);
      const delay = Number(target.dataset.revealDelay || 0) * 60;
      window.setTimeout(() => {
        target.classList.remove('reveal', 'is-visible');
        delete target.dataset.revealDelay;
      }, 720 + delay);
    });
  }, { rootMargin: '0px 0px -36px 0px', threshold: 0.06 });
}

function observeReveal(targets) {
  if (!revealObserver || !targets.length) return;
  targets.forEach((element, index) => {
    if (element.dataset.revealBound === 'true') return;
    element.dataset.revealBound = 'true';
    element.dataset.revealDelay = String(index % 8);
    element.classList.add('reveal');
    revealObserver.observe(element);
  });
}

function observeMenuReveal() {
  observeReveal([...elements.grid.querySelectorAll('.menu-category-title, .menu-family-title, .item')]);
}

function observePageReveal() {
  observeReveal([...document.querySelectorAll('.intro > div')]);
  observeReveal([...document.querySelectorAll('.section-head')]);
  observeReveal([...document.querySelectorAll('.faq-item')]);
}

// التشغيل الأولي عند فتح الموقع.
applySiteSettings();
updateStoreStatus();
setInterval(updateStoreStatus, 60 * 1000);
initMenuReveal();
renderCoffeeSection();
observePageReveal();
restoreCart();
renderPage();
