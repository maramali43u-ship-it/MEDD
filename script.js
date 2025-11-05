// بيانات الأدوية
const drugsData = {
    painkillers: [
        {
            id: 'unadol',
            name: 'يونادول',
            composition: 'باراسيتامول',
            caliber: '500 ملغ',
            form: 'مضغوطات',
            indication: 'مسكن ألم - خافض حرارة',
            dosage: '1 غرام - ٤ مرات باليوم',
            usage: '3 مرات يومياً بعد الطعام',
            price: '8500 ليرة سورية',
            oldName: '',
            summary: '',
            notes: '',
            image: 'https://picsum.photos/seed/unadol/300/200.jpg'
        },
        {
            id: 'unadol_extra',
            name: 'يونادول إكسترا (أحمر)',
            composition: 'باراسيتامول 500 ملغ وكافيين 65 ملغ',
            caliber: '',
            form: 'مضغوطة مُلبسة بالفيلم',
            indication: 'مسكن ألم وخافض حرارة',
            dosage: 'تجنب أخذه قبل النوم لاحتوائه على الكافيين. مضغوطة مرتين/ثلاث مرات يومياً بعد الأكل.',
            usage: '',
            price: '10500 ليرة سورية',
            oldName: 'unadol extra',
            summary: '',
            notes: 'أقوى من الأزرق لاحتوائه على كافيين فيعزز تأثير المسكن. ممكن أن يُعطى للحامل بوصفة طبيب. لا يُعطى لمريض ضغط ولا للأطفال تحت 12 سنة.',
            image: 'https://picsum.photos/seed/unadol_extra/300/200.jpg'
        },
        {
            id: 'unadol_cold_day',
            name: 'يونادول كولد اند فلو داي (أصفر)',
            composition: 'باراسيتامول 500، كافيين 25 ملغ، فينيل افرين (مضاد احتقان) 5 ملغ',
            caliber: '',
            form: '',
            indication: 'تخفيف أعراض الرشح والكريب ومسكن ألم (تكسيرة الجسم)',
            dosage: '',
            usage: '',
            price: '10500 ليرة سورية',
            oldName: '',
            summary: '',
            notes: '',
            image: 'https://picsum.photos/seed/unadol_cold_day/300/200.jpg'
        },
        {
            id: 'unadol_cold_night',
            name: 'يونادول كولد اند فلو نايت (أخضر)',
            composition: 'باراسيتامول 500، كلورفينيرامين ماليأت (مضاد هيستامين h1 جيل أول) 2 ملغ، فينيل افرين 5 ملغ',
            caliber: '',
            form: 'مضغوطات مُلبسة بالفيلم',
            indication: 'تخفيف آلام الرشح في وقت النوم. علاج آلام وقت النوم على المدى القصير مثل ألم الروماتيزم والعضلات، آلام الظهر، وجع الأسنان، الصداع النصفي.',
            dosage: 'مضغوطة 3 مرات يومياً بعد الطعام',
            usage: '',
            price: '9500 ليرة سورية',
            oldName: '',
            summary: '',
            notes: 'طبيب ليش نايت وداي؟ الداي فيه كافيين بتنشط الجسم. النايت فيه كلورفينيرامين مضاد تحسس يعبر الحاجز الدماغي فينعكس بتخفيف آلام الرشح في وقت النوم. طبعاً غير آمن للحامل ولا لمريض الضغط لأنه مضاد احتقان. وكل مضاد احتقان يرفع الضغط.',
            image: 'https://picsum.photos/seed/unadol_cold_night/300/200.jpg'
        },
        {
            id: 'unadol_night',
            name: 'يونادول نايت (بنفسجي)',
            composition: 'باراسيتامول 500 ملغ، ديفينهدرامين 25 ملغ',
            caliber: '',
            form: 'مضغوطة مُلبسة بالفيلم',
            indication: 'يستعمل لتسكين الألم ويساعد عالنوم',
            dosage: 'مضغوطتان قبل النوم بـ 20 دقيقة',
            usage: '',
            price: '10500 ليرة سورية',
            oldName: 'unadol night',
            summary: '',
            notes: '',
            image: 'https://picsum.photos/seed/unadol_night/300/200.jpg'
        },
        {
            id: 'unadol_sinus',
            name: 'يونادول سينوس',
            composition: 'باراسيتامول 500، فينيل افرين 5 ملغ',
            caliber: '',
            form: 'مضغوطات مُلبسة',
            indication: 'إزالة فعالة للاحتقان والألم والصداع',
            dosage: '',
            usage: '',
            price: '',
            oldName: '',
            summary: '',
            notes: 'آلية التأثير: إن سبب الاحتقان الحاصل في التهاب الجيوب هو توسع الأوعية الدموية الأنفية، يعمل فينيل افرين على تقبض الأوعية الدموية الأنفية وبالتالي يوسع مجرى التنفس الأنفي وبالتالي التأثير المضاد للاحتقان.',
            image: 'https://picsum.photos/seed/unadol_sinus/300/200.jpg'
        },
        {
            id: 'panadol',
            name: 'بانادول',
            composition: 'باراسيتامول',
            caliber: '500 ملغ',
            form: 'مضغوطات',
            indication: 'مسكن ألم - خافض حرارة',
            dosage: '1-2 مضغوطة كل 4-6 ساعات',
            usage: 'بعد الطعام',
            price: '9000 ليرة سورية',
            oldName: '',
            summary: '',
            notes: 'لا تتجاوز 8 مضغوطات في اليوم',
            image: 'https://picsum.photos/seed/panadol/300/200.jpg'
        },
        {
            id: 'brufen',
            name: 'بروفين',
            composition: 'إيبوبروفين',
            caliber: '400 ملغ',
            form: 'مضغوطات',
            indication: 'مسكن ألم - مضاد التهاب',
            dosage: '1 مضغوطة كل 6-8 ساعات',
            usage: 'بعد الطعام',
            price: '11000 ليرة سورية',
            oldName: '',
            summary: '',
            notes: 'يجب تناوله مع الطعام لتجنب تهيج المعدة',
            image: 'https://picsum.photos/seed/brufen/300/200.jpg'
        },
        {
            id: 'cataflam',
            name: 'كاتافلام',
            composition: 'ديكلوفيناك بوتاسيوم',
            caliber: '50 ملغ',
            form: 'مضغوطات',
            indication: 'مسكن ألم - مضاد التهاب',
            dosage: '1-2 مضغوطة كل 8 ساعات',
            usage: 'بعد الطعام',
            price: '12000 ليرة سورية',
            oldName: '',
            summary: '',
            notes: 'يستخدم لتخفيف الآلام الشديدة',
            image: 'https://picsum.photos/seed/cataflam/300/200.jpg'
        },
        {
            id: 'aspirin',
            name: 'أسبرين',
            composition: 'حمض أسيتيل ساليسيليك',
            caliber: '100 ملغ',
            form: 'مضغوطات',
            indication: 'مسكن ألم - خافض حرارة - مضاد تخثر',
            dosage: '1-2 مضغوطة كل 4-6 ساعات',
            usage: 'بعد الطعام',
            price: '7000 ليرة سورية',
            oldName: '',
            summary: '',
            notes: 'يستخدم بجرعات منخفضة للوقاية من الجلطات',
            image: 'https://picsum.photos/seed/aspirin/300/200.jpg'
        },
        {
            id: 'nurofen',
            name: 'نوروفين',
            composition: 'إيبوبروفين',
            caliber: '200 ملغ',
            form: 'مضغوطات',
            indication: 'مسكن ألم - خافض حرارة',
            dosage: '1-2 مضغوطة كل 4-6 ساعات',
            usage: 'بعد الطعام',
            price: '9500 ليرة سورية',
            oldName: '',
            summary: '',
            notes: 'مناسب للألم الخفيف إلى المتوسط',
            image: 'https://picsum.photos/seed/nurofen/300/200.jpg'
        },
        {
            id: 'advil',
            name: 'أدفيل',
            composition: 'إيبوبروفين',
            caliber: '400 ملغ',
            form: 'مضغوطات',
            indication: 'مسكن ألم - مضاد التهاب',
            dosage: '1 مضغوطة كل 6-8 ساعات',
            usage: 'بعد الطعام',
            price: '11500 ليرة سورية',
            oldName: '',
            summary: '',
            notes: 'فعال في تخفيف آلام الدورة الشهرية',
            image: 'https://picsum.photos/seed/advil/300/200.jpg'
        }
    ],
    digestive: [
        {
            id: 'omez',
            name: 'أوميز',
            composition: 'أوميبرازول',
            caliber: '20 ملغ',
            form: 'كبسولات',
            indication: 'علاج قرحة المعدة والاثني عشر',
            dosage: '1 كبسولة يومياً قبل الفطور',
            usage: 'قبل الطعام',
            price: '13000 ليرة سورية',
            oldName: '',
            summary: '',
            notes: 'يستخدم لعلاج الحموضة المزمنة',
            image: 'https://picsum.photos/seed/omez/300/200.jpg'
        },
        {
            id: 'motilium',
            name: 'موتيليوم',
            composition: 'دومبيريدون',
            caliber: '10 ملغ',
            form: 'مضغوطات',
            indication: 'علاج الغثيان والقيء',
            dosage: '1 مضغوطة قبل الأكل 3 مرات يومياً',
            usage: 'قبل الطعام',
            price: '11000 ليرة سورية',
            oldName: '',
            summary: '',
            notes: 'يحسن من حركة المعدة',
            image: 'https://picsum.photos/seed/motilium/300/200.jpg'
        },
        {
            id: 'gaviscon',
            name: 'جافيسكون',
            composition: 'ألجينات الصوديوم',
            caliber: '',
            form: 'سائل',
            indication: 'علاج الحموضة والارتجاع',
            dosage: '10-20 مل بعد الأكل وقبل النوم',
            usage: 'بعد الطعام وقبل النوم',
            price: '12000 ليرة سورية',
            oldName: '',
            summary: '',
            notes: 'يكون طبقة واقية على المعدة',
            image: 'https://picsum.photos/seed/gaviscon/300/200.jpg'
        },
        {
            id: 'nexium',
            name: 'نيكسيوم',
            composition: 'إسوميبرازول',
            caliber: '20 ملغ',
            form: 'مضغوطات',
            indication: 'علاج ارتجاع المريء',
            dosage: '1 مضغوطة يومياً',
            usage: 'قبل الطعام',
            price: '15000 ليرة سورية',
            oldName: '',
            summary: '',
            notes: 'أقوى من أوميز في علاج الحموضة',
            image: 'https://picsum.photos/seed/nexium/300/200.jpg'
        },
        {
            id: 'colospa',
            name: 'كولوسبا',
            composition: 'ميبيفرين هيدروكلوريد',
            caliber: '135 ملغ',
            form: 'مضغوطات',
            indication: 'علاج تشنجات القولون',
            dosage: '1 مضغوطة 3 مرات يومياً',
            usage: 'قبل الطعام',
            price: '10000 ليرة سورية',
            oldName: '',
            summary: '',
            notes: 'يخفف من آلام القولون العصبي',
            image: 'https://picsum.photos/seed/colospa/300/200.jpg'
        },
        {
            id: 'lacteol',
            name: 'لاكتول',
            composition: 'لاكتوباسيلوس',
            caliber: '',
            form: 'كبسولات',
            indication: 'علاج الإسهال',
            dosage: '1-2 كبسولة يومياً',
            usage: 'مع أو بدون طعام',
            price: '9000 ليرة سورية',
            oldName: '',
            summary: '',
            notes: 'يعيد توازن البكتيريا في الأمعاء',
            image: 'https://picsum.photos/seed/lacteol/300/200.jpg'
        },
        {
            id: 'imodium',
            name: 'إيموديوم',
            composition: 'لوبراميد',
            caliber: '2 ملغ',
            form: 'مضغوطات',
            indication: 'علاج الإسهال الحاد',
            dosage: '2 مضغوطة في البداية ثم 1 بعد كل براز سائل',
            usage: 'مع أو بدون طعام',
            price: '8000 ليرة سورية',
            oldName: '',
            summary: '',
            notes: 'لا يستخدم للأطفال أقل من 12 سنة',
            image: 'https://picsum.photos/seed/imodium/300/200.jpg'
        },
        {
            id: 'debridat',
            name: 'ديبريدات',
            composition: 'تريمبوتين',
            caliber: '100 ملغ',
            form: 'مضغوطات',
            indication: 'علاج اضطرابات الأمعاء',
            dosage: '1 مضغوطة 3 مرات يومياً',
            usage: 'قبل الطعام',
            price: '11000 ليرة سورية',
            oldName: '',
            summary: '',
            notes: 'ينظم حركة الأمعاء',
            image: 'https://picsum.photos/seed/debridat/300/200.jpg'
        },
        {
            id: 'pancreatin',
            name: 'بانكرياتين',
            composition: 'إنزيمات البنكرياس',
            caliber: '',
            form: 'مضغوطات',
            indication: 'علاج سوء الهضم',
            dosage: '1-2 مضغوطة مع الأكل',
            usage: 'مع الطعام',
            price: '9500 ليرة سورية',
            oldName: '',
            summary: '',
            notes: 'يساعد على هضم الدهون والبروتينات والكربوهيدرات',
            image: 'https://picsum.photos/seed/pancreatin/300/200.jpg'
        },
        {
            id: 'phosphalugel',
            name: 'فوسفالوجل',
            composition: 'فوسفات الألومنيوم',
            caliber: '',
            form: 'جل',
            indication: 'علاج الحموضة والقرحة',
            dosage: '1-2 كيس 3-4 مرات يومياً',
            usage: 'بين الوجبات وقبل النوم',
            price: '10000 ليرة سورية',
            oldName: '',
            summary: '',
            notes: 'يكون طبقة واقية على المعدة',
            image: 'https://picsum.photos/seed/phosphalugel/300/200.jpg'
        },
        {
            id: 'buscopan',
            name: 'بوسكوبان',
            composition: 'هيوسين بوتيل برومايد',
            caliber: '10 ملغ',
            form: 'مضغوطات',
            indication: 'علاج تشنجات البطن',
            dosage: '1-2 مضغوطة 3-4 مرات يومياً',
            usage: 'قبل الطعام',
            price: '9000 ليرة سورية',
            oldName: '',
            summary: '',
            notes: 'يخفف من آلام التشنج',
            image: 'https://picsum.photos/seed/buscopan/300/200.jpg'
        },
        {
            id: 'smecta',
            name: 'سميكتا',
            composition: 'ديوسمكتيت',
            caliber: '3 غ',
            form: 'مسحوق',
            indication: 'علاج الإسهال',
            dosage: '1 كيس 3 مرات يومياً',
            usage: 'بعد تخفيفه في الماء',
            price: '8500 ليرة سورية',
            oldName: '',
            summary: '',
            notes: 'يمتص السموم من الأمعاء',
            image: 'https://picsum.photos/seed/smecta/300/200.jpg'
        }
    ],
    dermatological: [
        {
            id: 'betnovate',
            name: 'بيتونوفيت',
            composition: 'بيتاميثازون فاليرات',
            caliber: '0.1%',
            form: 'كريم',
            indication: 'علاج الالتهابات الجلدية',
            dosage: 'يدهن مرة واحدة يومياً',
            usage: 'يدهن على المنطقة المصابة',
            price: '12000 ليرة سورية',
            oldName: '',
            summary: '',
            notes: 'لا يستخدم على الوجه لفترة طويلة',
            image: 'https://picsum.photos/seed/betnovate/300/200.jpg'
        },
        {
            id: 'canesten',
            name: 'كانستين',
            composition: 'كلوتريمازول',
            caliber: '1%',
            form: 'كريم',
            indication: 'علاج الفطريات الجلدية',
            dosage: 'يدهن مرتين يومياً',
            usage: 'يدهن على المنطقة المصابة',
            price: '10000 ليرة سورية',
            oldName: '',
            summary: '',
            notes: 'يستمر العلاج حتى اختفاء الأعراض',
            image: 'https://picsum.photos/seed/canesten/300/200.jpg'
        },
        {
            id: 'fucidin',
            name: 'فيوسيدين',
            composition: 'فيوسيديك أسيد',
            caliber: '2%',
            form: 'كريم',
            indication: 'علاج الالتهابات البكتيرية',
            dosage: 'يدهن 3 مرات يومياً',
            usage: 'يدهن على المنطقة المصابة',
            price: '11000 ليرة سورية',
            oldName: '',
            summary: '',
            notes: 'فعال ضد البكتيريا المقاومة للمضادات الحيوية',
            image: 'https://picsum.photos/seed/fucidin/300/200.jpg'
        },
        {
            id: 'dermovate',
            name: 'ديرموفيت',
            composition: 'كلوبيتازول بروبيونات',
            caliber: '0.05%',
            form: 'كريم',
            indication: 'علاج الالتهابات الجلدية الشديدة',
            dosage: 'يدهن مرة واحدة يومياً',
            usage: 'يدهن على المنطقة المصابة',
            price: '15000 ليرة سورية',
            oldName: '',
            summary: '',
            notes: 'أقوى كورتيزون موضعي',
            image: 'https://picsum.photos/seed/dermovate/300/200.jpg'
        },
        {
            id: 'bepanthen',
            name: 'بيباثين',
            composition: 'ديكسبانثينول',
            caliber: '5%',
            form: 'كريم',
            indication: 'علاج الجفاف والحروق الخفيفة',
            dosage: 'يدهن مرتين يومياً',
            usage: 'يدهن على المنطقة المصابة',
            price: '9000 ليرة سورية',
            oldName: '',
            summary: '',
            notes: 'يساعد على تجديد خلايا الجلد',
            image: 'https://picsum.photos/seed/bepanthen/300/200.jpg'
        },
        {
            id: 'lamisil',
            name: 'لاميسيل',
            composition: 'تربينافين',
            caliber: '1%',
            form: 'كريم',
            indication: 'علاج الفطريات الجلدية',
            dosage: 'يدهن مرة واحدة يومياً',
            usage: 'يدهن على المنطقة المصابة',
            price: '13000 ليرة سورية',
            oldName: '',
            summary: '',
            notes: 'فعال في علاج فطريات القدم',
            image: 'https://picsum.photos/seed/lamisil/300/200.jpg'
        },
        {
            id: 'elocon',
            name: 'إيلوكون',
            composition: 'موميتازون فيورات',
            caliber: '0.1%',
            form: 'كريم',
            indication: 'علاج الالتهابات الجلدية',
            dosage: 'يدهن مرة واحدة يومياً',
            usage: 'يدهن على المنطقة المصابة',
            price: '14000 ليرة سورية',
            oldName: '',
            summary: '',
            notes: 'كورتيزون قوي بآثار جانبية أقل',
            image: 'https://picsum.photos/seed/elocon/300/200.jpg'
        },
        {
            id: 'sebamed',
            name: 'سيباميد',
            composition: 'مكونات طبيعية',
            caliber: '',
            form: 'صابون سائل',
            indication: 'علاج حب الشباب',
            dosage: 'يستخدم مرتين يومياً',
            usage: 'يغسل به الوجه',
            price: '8000 ليرة سورية',
            oldName: '',
            summary: '',
            notes: 'ينظم درجة حموضة الجلد',
            image: 'https://picsum.photos/seed/sebamed/300/200.jpg'
        },
        {
            id: 'sudocrem',
            name: 'سودوكريم',
            composition: 'أكسيد الزنك',
            caliber: '15%',
            form: 'كريم',
            indication: 'علاج التهاب الحفاض',
            dosage: 'يدهن عند تغيير الحفاض',
            usage: 'يدهن على المنطقة المصابة',
            price: '9500 ليرة سورية',
            oldName: '',
            summary: '',
            notes: 'يحمي الجلد من الرطوبة',
            image: 'https://picsum.photos/seed/sudocrem/300/200.jpg'
        },
        {
            id: 'zinc oxide',
            name: 'أكسيد الزنك',
            composition: 'أكسيد الزنك',
            caliber: '10%',
            form: 'مرهم',
            indication: 'علاج التهابات الجلد',
            dosage: 'يدهن مرتين يومياً',
            usage: 'يدهن على المنطقة المصابة',
            price: '7000 ليرة سورية',
            oldName: '',
            summary: '',
            notes: 'يحمي الجلد ويساعد على الشفاء',
            image: 'https://picsum.photos/seed/zinc_oxide/300/200.jpg'
        },
        {
            id: 'calamine',
            name: 'كالامين',
            composition: 'كالامين',
            caliber: '',
            form: 'سائل',
            indication: 'علاج الحكة والطفح الجلدي',
            dosage: 'يدهن عند الحاجة',
            usage: 'يدهن على المنطقة المصابة',
            price: '6000 ليرة سورية',
            oldName: '',
            summary: '',
            notes: 'يبرد الجلد ويخفف الحكة',
            image: 'https://picsum.photos/seed/calamine/300/200.jpg'
        },
        {
            id: 'hydrocortisone',
            name: 'هيدروكورتيزون',
            composition: 'هيدروكورتيزون',
            caliber: '1%',
            form: 'كريم',
            indication: 'علاج الالتهابات الجلدية الخفيفة',
            dosage: 'يدهن مرتين يومياً',
            usage: 'يدهن على المنطقة المصابة',
            price: '8000 ليرة سورية',
            oldName: '',
            summary: '',
            notes: 'كورتيزون خفيف مناسب للاستخدام على الوجه',
            image: 'https://picsum.photos/seed/hydrocortisone/300/200.jpg'
        }
    ]
};

// المتغيرات العامة
let currentDrug = null;
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
let currentPage = 'home';
let userName = localStorage.getItem('userName') || '';

// عناصر DOM
const welcomeScreen = document.getElementById('welcome-screen');
const userNameInput = document.getElementById('user-name');
const startBtn = document.getElementById('start-btn');
const displayName = document.getElementById('display-name');
const menuToggle = document.getElementById('menu-toggle');
const sideMenu = document.getElementById('side-menu');
const themeToggle = document.getElementById('theme-toggle');
const drugModal = document.getElementById('drug-modal');
const closeModalBtn = document.getElementById('close-modal');
const favoriteBtn = document.getElementById('favorite-btn');
const printBtn = document.getElementById('print-btn');
const shareBtn = document.getElementById('share-btn');
const rotateImageBtn = document.getElementById('rotate-image');
const zoomImageBtn = document.getElementById('zoom-image');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toast-message');

// أحداث الصفحة الرئيسية
document.addEventListener('DOMContentLoaded', () => {
    // التحقق من وجود اسم المستخدم
    if (userName) {
        displayName.textContent = `مرحباً ${userName}`;
        welcomeScreen.classList.remove('active');
    }

    // تحميل الأدوية
    loadDrugs('painkillers');
    loadDrugs('digestive');
    loadDrugs('dermatological');
    loadFavorites();

    // تحديث الوضع الليلي
    if (localStorage.getItem('darkMode') === 'true') {
        document.body.classList.add('dark-mode');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i><span>الوضع النهاري</span>';
    }
});

// حدث النقر على زر البدء
startBtn.addEventListener('click', () => {
    const name = userNameInput.value.trim();
    if (name) {
        userName = name;
        localStorage.setItem('userName', userName);
        displayName.textContent = `مرحباً ${userName}`;
        welcomeScreen.classList.remove('active');
        showToast(`مرحباً ${userName}!`);
    } else {
        showToast('الرجاء إدخال اسمك', 'error');
    }
});

// حدث النقر على زر القائمة
menuToggle.addEventListener('click', () => {
    sideMenu.classList.toggle('active');
});

// أحداث القائمة الجانبية
document.querySelectorAll('.menu-list a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const page = link.getAttribute('data-page');
        navigateToPage(page);
        sideMenu.classList.remove('active');
        
        // تحديث الرابط النشط
        document.querySelectorAll('.menu-list a').forEach(a => a.classList.remove('active'));
        link.classList.add('active');
    });
});

// أحدث بطاقات الفئات في الصفحة الرئيسية
document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', () => {
        const category = card.getAttribute('data-category');
        navigateToPage(category);
    });
});

// وظيفة التنقل بين الصفحات
function navigateToPage(page) {
    // إخفاء جميع الصفحات
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    
    // إظهار الصفحة المطلوبة
    switch(page) {
        case 'home':
            document.getElementById('home-page').classList.add('active');
            break;
        case 'painkillers':
            document.getElementById('painkillers-page').classList.add('active');
            break;
        case 'digestive':
            document.getElementById('digestive-page').classList.add('active');
            break;
        case 'dermatological':
            document.getElementById('dermatological-page').classList.add('active');
            break;
        case 'favorites':
            document.getElementById('favorites-page').classList.add('active');
            break;
        case 'about':
            document.getElementById('about-page').classList.add('active');
            break;
    }
    
    currentPage = page;
}

// وظيفة تحميل الأدوية
function loadDrugs(category) {
    const grid = document.getElementById(`${category}-grid`);
    const drugs = drugsData[category];
    
    grid.innerHTML = '';
    
    drugs.forEach(drug => {
        const card = document.createElement('div');
        card.className = 'drug-card';
        card.innerHTML = `
            <div class="drug-image">
                <img src="${drug.image}" alt="${drug.name}">
            </div>
            <div class="drug-info">
                <h3 class="drug-name">${drug.name}</h3>
                <span class="drug-type">${getCategoryName(category)}</span>
                <p class="drug-price">${drug.price}</p>
            </div>
        `;
        
        card.addEventListener('click', () => showDrugDetails(drug));
        grid.appendChild(card);
    });
}

// وظيفة تحميل المفضلة
function loadFavorites() {
    const grid = document.getElementById('favorites-grid');
    const emptyMessage = document.getElementById('empty-favorites');
    
    grid.innerHTML = '';
    
    if (favorites.length === 0) {
        emptyMessage.style.display = 'block';
        return;
    }
    
    emptyMessage.style.display = 'none';
    
    favorites.forEach(drugId => {
        let drug = null;
        
        // البحث عن الدواء في جميع الفئات
        for (const category in drugsData) {
            const found = drugsData[category].find(d => d.id === drugId);
            if (found) {
                drug = found;
                break;
            }
        }
        
        if (drug) {
            const card = document.createElement('div');
            card.className = 'drug-card';
            card.innerHTML = `
                <div class="drug-image">
                    <img src="${drug.image}" alt="${drug.name}">
                </div>
                <div class="drug-info">
                    <h3 class="drug-name">${drug.name}</h3>
                    <span class="drug-type">${getCategoryName(getDrugCategory(drug.id))}</span>
                    <p class="drug-price">${drug.price}</p>
                </div>
            `;
            
            card.addEventListener('click', () => showDrugDetails(drug));
            grid.appendChild(card);
        }
    });
}

// وظيفة عرض تفاصيل الدواء
function showDrugDetails(drug) {
    currentDrug = drug;
    
    // ملء النافذة المنبثقة بالبيانات
    document.getElementById('modal-drug-name').textContent = drug.name;
    document.getElementById('modal-drug-image').src = drug.image;
    document.getElementById('modal-composition').textContent = drug.composition || '---';
    document.getElementById('modal-form').textContent = drug.form || '---';
    document.getElementById('modal-mechanism').textContent = drug.notes.includes('آلية التأثير') ? 
        drug.notes.split('آلية التأثير:')[1].split('. ')[0].trim() : '---';
    document.getElementById('modal-indication').textContent = drug.indication || '---';
    document.getElementById('modal-dosage').textContent = drug.dosage || '---';
    document.getElementById('modal-caliber').textContent = drug.caliber || '---';
    document.getElementById('modal-notes').textContent = drug.notes || '---';
    document.getElementById('modal-usage').textContent = drug.usage || '---';
    document.getElementById('modal-summary').textContent = drug.summary || '---';
    document.getElementById('modal-price').textContent = drug.price || '---';
    
    // تحديث حالة زر المفضلة
    updateFavoriteButton();
    
    // إظهار النافذة المنبثقة
    drugModal.classList.add('active');
}

// وظيفة تحديث زر المفضلة
function updateFavoriteButton() {
    if (!currentDrug) return;
    
    const isFavorite = favorites.includes(currentDrug.id);
    
    if (isFavorite) {
        favoriteBtn.innerHTML = '<i class="fas fa-heart"></i><span>إزالة من المفضلة</span>';
    } else {
        favoriteBtn.innerHTML = '<i class="far fa-heart"></i><span>إضافة للمفضلة</span>';
    }
}

// وظيفة إضافة/إزالة من المفضلة
favoriteBtn.addEventListener('click', () => {
    if (!currentDrug) return;
    
    const index = favorites.indexOf(currentDrug.id);
    
    if (index === -1) {
        favorites.push(currentDrug.id);
        showToast('تمت إضافة الدواء إلى المفضلة');
    } else {
        favorites.splice(index, 1);
        showToast('تمت إزالة الدواء من المفضلة');
    }
    
    localStorage.setItem('favorites', JSON.stringify(favorites));
    updateFavoriteButton();
    
    // إذا كنا في صفحة المفضلة، نحدث العرض
    if (currentPage === 'favorites') {
        loadFavorites();
    }
});

// وظيفة طباعة بطاقة الدواء
printBtn.addEventListener('click', () => {
    if (!currentDrug) return;
    
    // إنشاء نافذة جديدة للطباعة
    const printWindow = window.open('', '_blank');
    
    // إنشاء محتوى HTML للطباعة
    const printContent = `
        <!DOCTYPE html>
        <html dir="rtl" lang="ar">
        <head>
            <meta charset="UTF-8">
            <title>بطاقة دواء: ${currentDrug.name}</title>
            <style>
                body {
                    font-family: 'Tajawal', sans-serif;
                    margin: 0;
                    padding: 20px;
                    direction: rtl;
                }
                .card {
                    border: 1px solid #ddd;
                    border-radius: 10px;
                    padding: 20px;
                    max-width: 600px;
                    margin: 0 auto;
                }
                .header {
                    text-align: center;
                    border-bottom: 1px solid #ddd;
                    padding-bottom: 10px;
                    margin-bottom: 20px;
                }
                .header h1 {
                    margin: 0;
                    color: #6a11cb;
                }
                .image-container {
                    text-align: center;
                    margin-bottom: 20px;
                }
                .image-container img {
                    max-width: 200px;
                    max-height: 150px;
                }
                .details {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 15px;
                }
                .detail-item {
                    margin-bottom: 10px;
                }
                .detail-item h3 {
                    margin: 0 0 5px 0;
                    color: #2575fc;
                    font-size: 16px;
                }
                .detail-item p {
                    margin: 0;
                    font-size: 14px;
                }
                .footer {
                    text-align: center;
                    margin-top: 20px;
                    font-size: 12px;
                    color: #666;
                }
                @media print {
                    body { margin: 0; }
                    .card { box-shadow: none; }
                }
            </style>
        </head>
        <body>
            <div class="card">
                <div class="header">
                    <h1>${currentDrug.name}</h1>
                </div>
                <div class="image-container">
                    <img src="${currentDrug.image}" alt="${currentDrug.name}">
                </div>
                <div class="details">
                    <div class="detail-item">
                        <h3>التركيب</h3>
                        <p>${currentDrug.composition || '---'}</p>
                    </div>
                    <div class="detail-item">
                        <h3>الشكل الصيدلاني</h3>
                        <p>${currentDrug.form || '---'}</p>
                    </div>
                    <div class="detail-item">
                        <h3>الاستطباب</h3>
                        <p>${currentDrug.indication || '---'}</p>
                    </div>
                    <div class="detail-item">
                        <h3>الجرعة</h3>
                        <p>${currentDrug.dosage || '---'}</p>
                    </div>
                    <div class="detail-item">
                        <h3>العيار</h3>
                        <p>${currentDrug.caliber || '---'}</p>
                    </div>
                    <div class="detail-item">
                        <h3>طريقة الاستعمال</h3>
                        <p>${currentDrug.usage || '---'}</p>
                    </div>
                    <div class="detail-item">
                        <h3>ملاحظات</h3>
                        <p>${currentDrug.notes || '---'}</p>
                    </div>
                    <div class="detail-item">
                        <h3>سعر العموم</h3>
                        <p>${currentDrug.price || '---'}</p>
                    </div>
                </div>
                <div class="footer">
                    <p>موقع معلومات الأدوية - حمص</p>
                    <p>صمم بواسطة: Youlla Al Abdullah</p>
                    <p>تاريخ الطباعة: ${new Date().toLocaleDateString('ar-SA')}</p>
                </div>
            </div>
        </body>
        </html>
    `;
    
    // كتابة المحتوى في النافذة الجديدة
    printWindow.document.write(printContent);
    printWindow.document.close();
    
    // انتظار تحميل المحتوى ثم الطباعة
    printWindow.onload = function() {
        printWindow.print();
    };
    
    showToast('تم فتح نافذة الطباعة');
});

// وظيفة مشاركة الدواء
shareBtn.addEventListener('click', () => {
    if (!currentDrug) return;
    
    const shareText = `دواء: ${currentDrug.name}\nالتركيب: ${currentDrug.composition}\nالاستطباب: ${currentDrug.indication}\nالجرعة: ${currentDrug.dosage}\nالسعر: ${currentDrug.price}`;
    
    if (navigator.share) {
        navigator.share({
            title: currentDrug.name,
            text: shareText,
            url: window.location.href
        })
        .then(() => showToast('تمت المشاركة بنجاح'))
        .catch(error => console.log('خطأ في المشاركة:', error));
    } else {
        // نسخ النص إلى الحافظة
        navigator.clipboard.writeText(shareText)
            .then(() => showToast('تم نسخ المعلومات إلى الحافظة'))
            .catch(error => console.log('خطأ في النسخ:', error));
    }
});

// وظيفة تدوير الصورة
let rotation = 0;
rotateImageBtn.addEventListener('click', () => {
    rotation += 90;
    document.getElementById('modal-drug-image').style.transform = `rotate(${rotation}deg)`;
});

// وظيفة تكبير الصورة
let zoom = 1;
zoomImageBtn.addEventListener('click', () => {
    zoom = zoom === 1 ? 2 : 1;
    document.getElementById('modal-drug-image').style.transform = `rotate(${rotation}deg) scale(${zoom})`;
});

// إغلاق النافذة المنبثقة
closeModalBtn.addEventListener('click', () => {
    drugModal.classList.remove('active');
    rotation = 0;
    zoom = 1;
});

// النقر خارج النافذة المنبثقة لإغلاقها
drugModal.addEventListener('click', (e) => {
    if (e.target === drugModal) {
        drugModal.classList.remove('active');
        rotation = 0;
        zoom = 1;
    }
});

// وظيفة تبديل الوضع الليلي
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    
    const isDarkMode = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDarkMode);
    
    if (isDarkMode) {
        themeToggle.innerHTML = '<i class="fas fa-sun"></i><span>الوضع النهاري</span>';
    } else {
        themeToggle.innerHTML = '<i class="fas fa-moon"></i><span>الوضع الليلي</span>';
    }
});

// وظيفة البحث
document.getElementById('painkillers-search').addEventListener('input', (e) => {
    filterDrugs('painkillers', e.target.value);
});

document.getElementById('digestive-search').addEventListener('input', (e) => {
    filterDrugs('digestive', e.target.value);
});

document.getElementById('dermatological-search').addEventListener('input', (e) => {
    filterDrugs('dermatological', e.target.value);
});

// وظيفة فلترة الأدوية
function filterDrugs(category, searchTerm) {
    const grid = document.getElementById(`${category}-grid`);
    const drugs = drugsData[category];
    
    grid.innerHTML = '';
    
    const filteredDrugs = drugs.filter(drug => 
        drug.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        drug.composition.toLowerCase().includes(searchTerm.toLowerCase()) ||
        drug.indication.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    filteredDrugs.forEach(drug => {
        const card = document.createElement('div');
        card.className = 'drug-card';
        card.innerHTML = `
            <div class="drug-image">
                <img src="${drug.image}" alt="${drug.name}">
            </div>
            <div class="drug-info">
                <h3 class="drug-name">${drug.name}</h3>
                <span class="drug-type">${getCategoryName(category)}</span>
                <p class="drug-price">${drug.price}</p>
            </div>
        `;
        
        card.addEventListener('click', () => showDrugDetails(drug));
        grid.appendChild(card);
    });
    
    if (filteredDrugs.length === 0) {
        grid.innerHTML = `<div class="no-results">لم يتم العثور على نتائج لـ "${searchTerm}"</div>`;
    }
}

// وظيفة مساعدة للحصول على اسم الفئة
function getCategoryName(category) {
    switch(category) {
        case 'painkillers': return 'مسكن';
        case 'digestive': return 'هضمي';
        case 'dermatological': return 'جلدي';
        default: return 'غير محدد';
    }
}

// وظيفة مساعدة للحصول على فئة الدواء
function getDrugCategory(drugId) {
    for (const category in drugsData) {
        if (drugsData[category].find(drug => drug.id === drugId)) {
            return category;
        }
    }
    return null;
}

// وظيفة عرض رسالة التأكيد
function showToast(message, type = 'success') {
    toastMessage.textContent = message;
    
    if (type === 'error') {
        toast.style.backgroundColor = 'var(--danger-color)';
    } else {
        toast.style.backgroundColor = 'var(--success-color)';
    }
    
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}