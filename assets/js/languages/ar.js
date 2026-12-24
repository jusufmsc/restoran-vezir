export const menu = {
    categories: {
        pica: "المشروبات",
        supe: "الشوربات",
        cevapi: "الكباب",
        ostala: "أطباق أخرى",
        piletina: "أطباق الدجاج",
        mijesano: "مشاوي مشكلة والأطباق",
        riba: "الأسماك والمأكولات البحرية",
        salate: "السلطات",
        prilozi: "المقبلات والصلصات",
        slatko: "الحلويات"
    },
    items: {
        pica: [
            {
                subcategory: "مشروبات غازية",
                items: [
                    { name: "كوكا كولا", price: "3,00 KM" },
                    { name: "كوكا كولا زيرو", price: "3,00 KM" },
                    { name: "كوكيتا", price: "3,00 KM" },
                    { name: "كوكيتا زيرو", price: "3,00 KM" },
                    { name: "كولا سفري", price: "2,50 KM" },
                    { name: "فانتا", price: "3,00 KM" },
                    { name: "سبرايت", price: "3,00 KM" },
                    { name: "مشروب الطاقة", price: "4,00 KM" },
                    { name: "مشروب هيدرا الرياضي", price: "3,00 KM" },
                    { name: "إكزوتيك كمثرى", price: "3,00 KM" },
                    { name: "شوِبس يوسفي", price: "3,00 KM" },
                    { name: "شوِبس بيتر ليمون", price: "3,00 KM" },
                    { name: "شوِبس تونك", price: "3,00 KM" }
                ]
            },
            {
                subcategory: "عصائر طبيعية والشاي المثلج",
                items: [
                    { name: "عصير ليمون", price: "3,00 KM" },
                    { name: "سيديفيتا", price: "2,00 KM" },
                    { name: "عصير برتقال", price: "3,00 KM" },
                    { name: "عصير تفاح", price: "3,00 KM" },
                    { name: "عصير التوت الأزرق", price: "3,00 KM" },
                    { name: "عصير الخوخ", price: "3,00 KM" },
                    { name: "عصير الفراولة", price: "3,00 KM" },
                    { name: "شاي مثلج بنكهة الخوخ", price: "3,00 KM" },
                    { name: "شاي مثلج بنكهة التوت البري", price: "3,00 KM" }
                ]
            },
            {
                subcategory: "مشروبات ساخنة",
                items: [
                    { name: "قهوة", price: "2,00 KM" },
                    { name: "قهوة تركية", price: "3,00 KM" },
                    { name: "نسكافيه 3 في 1", price: "2,50 KM" },
                    { name: "نسكافيه فانيليا", price: "2,50 KM" },
                    { name: "نسكافيه آيريش", price: "2,50 KM" },
                    { name: "نسكافيه شوكولاتة", price: "2,50 KM" },
                    { name: "قهوة مثلجة", price: "4,00 KM" },
                    { name: "شوكولاتة ساخنة", price: "3,00 KM" },
                    { name: "شاي", price: "2,00 KM" }
                ]
            },
            {
                subcategory: "ماء",
                items: [
                    { name: "ماء غازي 0.33 ليتر", price: "2,00 KM" },
                    { name: "ماء غازي 1 ليتر", price: "5,00 KM" },
                    { name: "ماء عادي 0.33 ليتر", price: "2,00 KM" },
                    { name: "ماء بنكهة الليمون واللايم", price: "2,00 KM" }
                ]
            }
        ],
        supe: [
            { subcategory: "شوربات تقليدية", items: [
                { name: "شوربة الباي (Begova čorba)", price: "3,00 KM", desc: "شوربة بوسنية تقليدية بالدجاج والبامية والخضار. طعم غني وكريمي. لحم حلال 100%.", img: "./assets/images/begova.webp" },
                { name: "شوربة ترهانا", price: "4,00 KM", desc: "شوربة بوسنية تقليدية بالعجين المخمر والطماطم ذات طعم حامض مميز.", img: "./assets/images/trahana.webp" },
                { name: "شوربة لحم البقر", price: "4,00 KM", desc: "مرق لحم بقري دافئ يقدّم مع الشعيرية. لحم حلال 100%.", img: "./assets/images/govedja.webp" }
            ]}
        ],
        cevapi: [
            { subcategory: "الكباب", items: [
                { name: "5 كباب في نصف خبز", price: "6,00 KM", desc: "5 قطع كباب مشوي على الفحم في نصف خبز مع البصل الطازج. لحم حلال 100%.", img: "./assets/images/petica-pola.webp" },
                { name: "5 كباب في خبز كامل", price: "7,00 KM", desc: "5 قطع كباب مشوي في خبز كامل مع البصل. لحم حلال 100%.", img: "./assets/images/petica-cijela.webp" },
                { name: "10 كباب في نصف خبز", price: "10,00 KM", desc: "10 قطع كباب مشوي في نصف خبز مع البصل. لحم حلال 100%.", img: "./assets/images/desetka-pola.webp" },
                { name: "10 كباب في خبز كامل", price: "12,00 KM", desc: "10 قطع كباب مشوي في خبز كامل مع البصل. لحم حلال 100%.", img: "./assets/images/desetka-cijela.webp" },
                { name: "15 كباب في خبز كامل", price: "15,00 KM", desc: "15 قطعة كباب مشوي تقدم في خبز كامل. لحم حلال 100%.", img: "./assets/images/petnaeska.webp" },
                { name: "20 كباب في خبز كامل", price: "20,00 KM", desc: "20 قطعة كباب مشوي وجبة ملكية فاخرة. لحم حلال 100%.", img: "./assets/images/dvadesetka.webp" }
            ]}
        ],
        ostala: [
            { subcategory: "أطباق أخرى والبرغر", items: [
                { name: "بليسكافيتسا محشوة بالجبن", price: "15,00 KM", desc: "قرص لحم مفروم مشوي على الفحم محشو بالجبن في الخبز. لحم حلال 100%.", img: "./assets/images/punjena-pljeskavica.webp" },
                { name: "بليسكافيتسا تقليدية", price: "10,00 KM", desc: "قرص لحم مفروم متبل مشوي على الفحم في الخبز. لحم حلال 100%.", img: "./assets/images/pljeskavica.webp" },
                { name: "سجق مشوي – وجبة صغيرة", price: "7,00 KM", desc: "قطعتان من السجق المتبل المشوي مع الخبز والخردل. لحم حلال 100%.", img: "./assets/images/sudzukice-mala.webp" },
                { name: "سجق مشوي – وجبة كبيرة", price: "9,00 KM", desc: "ثلاث قطع من السجق المتبل المشوي مع الخبز والخردل. لحم حلال 100%.", img: "./assets/images/sudzukice-velika.webp" },
                { name: "برغر الوزير", price: "8,00 KM", desc: "هامبرغر / تشيز برغر مع السلطة والصوصات، ويقدّم مع بطاطس مقلية. حلال.", img: "./assets/images/vezir-burger.webp" }
            ]}
        ],
        piletina: [
            { subcategory: "أطباق الدجاج", items: [
                { name: "فيليه دجاج – وجبة صغيرة", price: "10,00 KM", desc: "قطعتان من فيليه الدجاج المشوي مع الخبز والسلطة. دجاج حلال 100%.", img: "./assets/images/file-mali.webp" },
                { name: "فيليه دجاج – وجبة كبيرة", price: "12,00 KM", desc: "ثلاث قطع من فيليه الدجاج المشوي مع الخبز والسلطة. دجاج حلال 100%.", img: "./assets/images/file-veliki.webp" },
                { name: "شيش طاووق – وجبة صغيرة", price: "12,00 KM", desc: "سيخان من شيش طاووق الدجاج المشوي. دجاج حلال 100%.", img: "./assets/images/logo.webp" },
                { name: "شيش طاووق – وجبة كبيرة", price: "14,00 KM", desc: "ثلاثة أسياخ من شيش طاووق الدجاج المشوي. دجاج حلال 100%.", img: "./assets/images/raznjici-veliki.webp" },
                { name: "فخذ دجاج في الخبز", price: "10,00 KM", desc: "فخذ دجاج طري مخل من العظم ومشوي يقدم في الخبز. دجاج حلال 100%.", img: "./assets/images/batak.webp" },
                { name: "أجنحة دجاج مشوية", price: "10,00 KM", desc: "6 إلى 7 أجنحة دجاج مشوية تقدم مع البطاطس المقلية. دجاج حلال 100%.", img: "./assets/images/krila.webp" },
                { name: "شنيتزل دجاج فيينا", price: "12,00 KM", desc: "فيليه دجاج مقرمش مقلي بالبقسماط يقدم مع البطاطس المقلية والسلطة. دجاج حلال 100%.", img: "./assets/images/becka.webp" },
                { name: "دجاج بصوص الفطر", price: "7,00 KM", desc: "فيليه دجاج مشوي مع صوص الفطر الكريمي والبطاطس أو الأرز. دجاج حلال 100%.", img: "./assets/images/dnevna.webp" }
            ]}
        ],
        mijesano: [
            { subcategory: "مشاوي مشكلة والأطباق", items: [
                { name: "مشاوي مشكلة لشخص واحد", price: "15,00 KM", desc: "3 كباب، 1 شيش طاووق، 1 برغر، 1 سجق، دجاج مقرمش، فيليه + خبز، بطاطس وسلطة. لحم حلال 100%.", img: "./assets/images/mijesano1.webp" },
                { name: "مشاوي مشكلة لشخصين", price: "28,00 KM", desc: "6 كباب، 2 شيش طاووق، 2 برغر، 2 سجق، 2 دجاج مقرمش، 2 فيليه دجاج + 2 خبز، بطاطس وسلطة. لحم حلال 100%.", img: "./assets/images/mijesano2.webp" },
                { name: "مشاوي مشكلة لثلاثة أشخاص", price: "38,00 KM", desc: "9 كباب، 3 شيش طاووق، 3 برغر، 3 سجق، 3 دجاج مقرمش، 3 فيليه دجاج + 3 خبز، بطاطس وسلطة. لحم حلال 100%.", img: "./assets/images/mijesano3.webp" },
                { name: "طبق الوزير الفاخر", price: "65,00 KM", desc: "طبق فاخر غني: 10 كباب، 4 فيليه، 4 ريش، 4 سجق، 4 برغر، 4 شيش طاووق + 4 خبز، بطاطس وصلصة. لحم حلال 100%.", img: "./assets/images/vezir-plata.webp" }
            ]}
        ],
        riba: [
            { subcategory: "الأسماك والمأكولات البحرية", items: [
                { name: "سمك تروات مشوي – وجبة صغيرة", price: "12,00 KM", desc: "قطعة سمك تروات طازجة مشوية تقدم مع البطاطس والليمون.", img: "./assets/images/pastrmka1.webp" },
                { name: "سمك تروات مشوي – وجبة كبيرة", price: "20,00 KM", desc: "قطعتان من سمك التروات المشوي تقدم مع البطاطس والليمون.", img: "./assets/images/logo.webp" },
                { name: "كاليماري مشوي", price: "18,00 KM", desc: "حبار طري مشوي على الفحم يقدم مع البطاطس المقلية.", img: "./assets/images/lignje.webp" }
            ]}
        ],
        salate: [
            { subcategory: "السلطات", items: [
                { name: "سلطة مشكلة", price: "3,00 KM", desc: "طماطم طازجة، خيار وملفوف.", img: "./assets/images/mijesana.webp" },
                { name: "سلطة شوبسكا", price: "5,00 KM", desc: "طماطم، خيار، بصل وفلفل يعلوها الجبن الأبيض المبشور.", img: "./assets/images/sopska.webp" },
                { name: "سلطة الملفوف", price: "3,00 KM", desc: "ملفوف طازج ومقرمش.", img: "./assets/images/kupus.webp" },
                { name: "سلطة الطماطم", price: "3,00 KM", desc: "طماطم طازجة مقطعة ومتبلة.", img: "./assets/images/paradajz.webp" }
            ]}
        ],
        prilozi: [
            { subcategory: "المقبلات والصلصات", items: [
                { name: "لبن رائب", price: "2,00 KM", desc: "مشروب لبن مخمر طازج." },
                { name: "عيران", price: "2,00 KM", desc: "لبن مالح بارد ومنعش." },
                { name: "قيمر بلدي", price: "2,50 KM", desc: "قشطة تقليدية غنية وكريمية." },
                { name: "أيفار بلدي", price: "1,00 KM", desc: "معجون الفلفل الأحمر المشوي." },
                { name: "بطاطس مقلية", price: "3,00 KM", desc: "بطاطس مقرمشة ذهبية." },
                { name: "قطعة سجق", price: "2,00 KM", desc: "سجق مشوي على الفحم. لحم حلال 100%." },
                { name: "قطعة سجق مشوي", price: "2,00 KM", desc: "سجق مشوي على الفحم. لحم حلال 100%." },
                { name: "خبز إضافي", price: "2,00 KM", desc: "خبز دافئ مغموس بمرق المشاوي." },
                { name: "مايونيز", price: "1,00 KM" },
                { name: "كاتشب", price: "مجاناً" },
                { name: "خردل", price: "1,00 KM" },
                { name: "صلصة خفيفة", price: "2,00 KM" }
            ]}
        ],
        slatko: [
            { subcategory: "الحلويات", items: [
                { name: "كريب بالنوتيلا", price: "7,00 KM", desc: "كريب ناعم محشو بالنوتيلا ومزين بالبسكويت المطحون.", img: "./assets/images/palacinke.webp" }
            ]}
        ]
    },
    sideDetails: {
        kajmak: { name: "قيمر بلدي", price: "2,50 KM", desc: "قشطة بلدي تقليدية غنية ورائعة مع المشاوي.", img: "./assets/images/kajmak.webp" },
        ajvar: { name: "أيفار بلدي", price: "1,00 KM", desc: "معجون الفلفل الأحمر المشوي.", img: "./assets/images/ajvar.webp" },
        lepinja: { name: "خبز إضافي", price: "2,00 KM", desc: "خبز طازج دافئ مغموس بالمرق.", img: "./assets/images/lepinja.webp" },
        jogurt: { name: "لبن رائب / عيران", price: "2,00 KM", desc: "مشروب لبن بارد ومنعش.", img: "./assets/images/jogurt.webp" },
        sudzukica_komad: { name: "قطعة سجق", price: "2,00 KM", desc: "سجق متبل مشوي. لحم حلال 100%.", img: "./assets/images/sudzukica.webp" },
        kobasica_komad: { name: "قطعة سجق مشوي", price: "2,00 KM", desc: "سجق مشوي. لحم حلال 100%.", img: "./assets/images/kobasica.webp" },
        senf: { name: "خردل", price: "1,00 KM", desc: "صلصة الخردل الكلاسيكية.", img: "./assets/images/logo.webp" }
    }
};

export const labels = {
    galleryTitle: "من مطبخنا",
    galleryAll: "عرض الكل",
    galleryModal: "معرض الأطباق",
    galleryClose: "إغلاق",
    galleryOpen: "افتح المعرض",
    galleryZoom: "تكبير الصورة",
    closeSearch: "إغلاق البحث",
    itemRemoved: "تمت إزالة {name}",
    listCleared: "تم مسح القائمة",
    undo: "تراجع",
    listTitle: "قائمتي",
    estimate: "المجموع التقديري",
    addItem: "أضف إلى القائمة",
    decrease: "تقليل الكمية",
    increase: "زيادة الكمية",
    removeItem: "إزالة",
    clearList: "مسح القائمة",
    closeList: "إغلاق القائمة",
    status: { open: `مفتوح حتى {close}`, closingSoon: "نغلق قريبًا · {close}", closed: `مغلق · يفتح الساعة {open}`, unavailable: "الحالة غير متاحة", closedDay: "مغلق" },
    languageError: "تعذر تحميل اللغة.", retry: "إعادة المحاولة",
    placeholder: "🔍 ابحث عن طعام أو شراب...", results: "نتائج البحث عن", empty: "لا توجد نتائج لـ",
    heroSub: "حيث تلتقي التقاليد بالجودة", btnScroll: "عرض القائمة ↓", catTitle: "القائمة",
    learnMore: "التفاصيل", backBtn: "← العودة للقائمة", sideRecBtn: "💡 يُطلب كثيراً مع هذا الطبق",
    modalTitle: "يُطلب كثيراً مع هذا الطبق", modalSub: "انقر للتفاصيل:",
    ratingTitle: "اترك تقييمك", ratingSub: "رأيك يهمنا جداً!",
    overall: "التقييم العام:", googleBtn: "تقييم على Google",
    aboutTitle: "من نحن", aboutText: "مطعم الوزير - أشهى المشاوي والوجبات التقليدية من لحم حلال 100%.",
    contactTitle: "التواصل والموقع", socialTitle: "تابعنا",
    mKajmak: "🧀 قيمر", mAjvar: "🌶️ أيفار", mLepinja: "🫓 خبز إضافي",
    mJogurt: "لبن / عيران 🥛", mSudzukica: "🌭 سجق", mKobasica: "🌭 سجق مشوي", mSenf: "🟡 خردل",
    zoomHint: "🔍 تكبير", zoomTitle: "انقر للتكبير"
};
