export const menu = {
    categories: {
        pica: "İçecekler",
        supe: "Çorbalar",
        cevapi: "Köfteler",
        ostala: "Diğer Yemekler",
        piletina: "Tavuk Yemekleri",
        mijesano: "Karışık Izgara & Tabağı",
        riba: "Balık & Deniz Ürünleri",
        salate: "Salatalar",
        prilozi: "Mezeler & Soslar",
        slatko: "Tatlılar"
    },
    items: {
        pica: [
            {
                subcategory: "GAZLI İÇECEKLER",
                items: [
                    { name: "Coca-Cola", price: "3,00 KM" },
                    { name: "Coca-Cola Zero", price: "3,00 KM" },
                    { name: "Cockta", price: "3,00 KM" },
                    { name: "Cockta Zero", price: "3,00 KM" },
                    { name: "Paket Cola", price: "2,50 KM" },
                    { name: "Fanta", price: "3,00 KM" },
                    { name: "Sprite", price: "3,00 KM" },
                    { name: "Enerji İçeceği", price: "4,00 KM" },
                    { name: "Hidra İzo-İçecek", price: "3,00 KM" },
                    { name: "Exotic Armut", price: "3,00 KM" },
                    { name: "Schweppes Mandalina", price: "3,00 KM" },
                    { name: "Schweppes Bitter Lemon", price: "3,00 KM" },
                    { name: "Schweppes Tonik", price: "3,00 KM" }
                ]
            },
            {
                subcategory: "MEYVE SULARI & BUZLU ÇAYLAR",
                items: [
                    { name: "Limonata", price: "3,00 KM" },
                    { name: "Cedevita", price: "2,00 KM" },
                    { name: "Portakal Suyu", price: "3,00 KM" },
                    { name: "Elma Suyu", price: "3,00 KM" },
                    { name: "Yaban Mersini Suyu", price: "3,00 KM" },
                    { name: "Şeftali Suyu", price: "3,00 KM" },
                    { name: "Çilek Suyu", price: "3,00 KM" },
                    { name: "Şeftalili Buzlu Çay", price: "3,00 KM" },
                    { name: "Yaban Mersinli Buzlu Çay", price: "3,00 KM" }
                ]
            },
            {
                subcategory: "SICAK İÇECEKLER",
                items: [
                    { name: "Kahve", price: "2,00 KM" },
                    { name: "Türk Kahvesi", price: "3,00 KM" },
                    { name: "Nescafe 3'ü 1 Arada", price: "2,50 KM" },
                    { name: "Nescafe Vanilya", price: "2,50 KM" },
                    { name: "Nescafe Irish", price: "2,50 KM" },
                    { name: "Nescafe Çikolata", price: "2,50 KM" },
                    { name: "Buzlu Kahve", price: "4,00 KM" },
                    { name: "Sıcak Çikolata", price: "3,00 KM" },
                    { name: "Çay", price: "2,00 KM" }
                ]
            },
            {
                subcategory: "SU & MADEN SUYU",
                items: [
                    { name: "Maden Suyu 0.33l", price: "2,00 KM" },
                    { name: "Maden Suyu 1l", price: "5,00 KM" },
                    { name: "Doğal Su 0.33l", price: "2,00 KM" },
                    { name: "Limon & Misket Limonlu Su", price: "2,00 KM" }
                ]
            }
        ],
        supe: [
            { subcategory: "GELENEKSEL ÇORBALAR", items: [
                { name: "Begova Çorbası", price: "3,00 KM", desc: "Tavuk eti, bamya ve sebzelerle hazırlanan geleneksel Bosna çorbası. Kremamsı lezzet. %100 Helal.", img: "./assets/images/begova.jpg" },
                { name: "Trahana Çorbası", price: "4,00 KM", desc: "Geleneksel fermante hamur ve domates çorbası.", img: "./assets/images/trahana.jpg" },
                { name: "Dana Etli Şehriye Çorbası", price: "4,00 KM", desc: "Dana eti suyu ve erişte ile hazırlanan sıcak çorba. Helal et.", img: "./assets/images/govedja.jpg" }
            ]}
        ],
        cevapi: [
            { subcategory: "KÖFTELER", items: [
                { name: "Yarım Pidede 5 Köfte", price: "6,00 KM", desc: "Geleneksel Travnik ızgara köftesi, yarım pidede taze soğan ile. %100 Helal et.", img: "./assets/images/petica-pola.jpg" },
                { name: "Tam Pidede 5 Köfte", price: "7,00 KM", desc: "Geleneksel Travnik ızgara köftesi, tam pidede soğan ile. %100 Helal et.", img: "./assets/images/petica-cijela.jpg" },
                { name: "Yarım Pidede 10 Köfte", price: "10,00 KM", desc: "10 adet ızgara köfte yarım pidede soğan ile. %100 Helal et.", img: "./assets/images/desetka-pola.jpg" },
                { name: "Tam Pidede 10 Köfte", price: "12,00 KM", desc: "10 adet ızgara köfte tam pidede soğan ile. %100 Helal et.", img: "./assets/images/desetka-cijela.jpg" },
                { name: "Tam Pidede 15 Köfte", price: "15,00 KM", desc: "15 adet ızgara köfte tam pidede. %100 Helal et.", img: "./assets/images/petnaeska.jpg" },
                { name: "Tam Pidede 20 Köfte", price: "20,00 KM", desc: "20 adet ızgara köfte dev porsiyon. %100 Helal et.", img: "./assets/images/dvadesetka.jpg" }
            ]}
        ],
        ostala: [
            { subcategory: "DİĞER YEMEKLER & BURGERLER", items: [
                { name: "Kaşarlı Pljeskavica Köfte", price: "15,00 KM", desc: "Peynir dolgulu ızgara dana köfte, pide içinde. %100 Helal et.", img: "./assets/images/punjena-pljeskavica.jpg" },
                { name: "Klasik Pljeskavica Köfte", price: "10,00 KM", desc: "Geleneksel baharatlı ızgara dana köfte, pide içinde. %100 Helal et.", img: "./assets/images/pljeskavica.jpg" },
                { name: "Izgara Sucuk – Küçük Porsiyon", price: "7,00 KM", desc: "2 adet baharatlı ızgara dana sucuk, pide ve hardal ile. %100 Helal et.", img: "./assets/images/sudzukice-mala.jpg" },
                { name: "Izgara Sucuk – Büyük Porsiyon", price: "9,00 KM", desc: "3 adet baharatlı ızgara dana sucuk, pide ve hardal ile. %100 Helal et.", img: "./assets/images/sudzukice-velika.jpg" },
                { name: "Vezir Burger", price: "8,00 KM", desc: "Salata ve soslarla birlikte hazırlanan Hamburger/Cheeseburger, patates kızartması eşliğinde. Helal.", img: "./assets/images/vezir-burger.jpg" }
            ]}
        ],
        piletina: [
            { subcategory: "TAVUK YEMEKLERİ", items: [
                { name: "Tavuk Bonfile – Küçük Porsiyon", price: "10,00 KM", desc: "2 parça ızgara tavuk bonfile, pide ve salata ile. %100 Helal.", img: "./assets/images/file-mali.jpg" },
                { name: "Tavuk Bonfile – Büyük Porsiyon", price: "12,00 KM", desc: "3 parça ızgara tavuk bonfile, pide ve salata ile. %100 Helal.", img: "./assets/images/file-veliki.jpg" },
                { name: "Tavuk Şiş – Küçük Porsiyon", price: "12,00 KM", desc: "2 adet ızgara tavuk şiş pide ile. %100 Helal.", img: "./assets/images/logo.jpg" },
                { name: "Tavuk Şiş – Büyük Porsiyon", price: "14,00 KM", desc: "3 adet ızgara tavuk şiş pide ile. %100 Helal.", img: "./assets/images/raznjici-veliki.jpg" },
                { name: "Pidede Tavuk Pirzola", price: "10,00 KM", desc: "Kemiksiz yumuşak ızgara tavuk pirzola pidede. %100 Helal.", img: "./assets/images/batak.jpg" },
                { name: "Izgara Tavuk Kanat", price: "10,00 KM", desc: "6-7 adet ızgara kanat, pidede patates kızartması ile. %100 Helal.", img: "./assets/images/krila.jpg" },
                { name: "Tavuk Viyana Şnitzeli", price: "12,00 KM", desc: "Çıtır paneli tavuk bonfile, patates kızartması ve salata ile. %100 Helal.", img: "./assets/images/becka.jpg" },
                { name: "Mantarlı Tavuk Bonfile", price: "7,00 KM", desc: "Kremalı mantar soslu ızgara tavuk bonfile. %100 Helal.", img: "./assets/images/dnevna.jpg" }
            ]}
        ],
        mijesano: [
            { subcategory: "KARIŞIK IZGARA & TABAĞI", items: [
                { name: "Tek Kişilik Karışık Izgara", price: "15,00 KM", desc: "3 köfte, 1 şiş, 1 pljeskavica, 1 sosis, çıtır tavuk, bonfile + pide, patates ve salata. %100 Helal.", img: "./assets/images/mijesano1.jpg" },
                { name: "İki Kişilik Karışık Izgara", price: "28,00 KM", desc: "6 köfte, 2 tavuk şiş, 2 pljeskavica, 2 sosis, 2 çıtır tavuk, 2 tavuk bonfile + 2 pide, patates ve salata. %100 Helal.", img: "./assets/images/mijesano2.jpg" },
                { name: "Üç Kişilik Karışık Izgara", price: "38,00 KM", desc: "9 köfte, 3 tavuk şiş, 3 pljeskavica, 3 sosis, 3 çıtır tavuk, 3 tavuk bonfile + 3 pide, patates ve salata. %100 Helal.", img: "./assets/images/mijesano3.jpg" },
                { name: "Vezir Özel Ziyafet Tabağı", price: "65,00 KM", desc: "Zengin tabağı: 10 köfte, 4 bonfile, 4 pirzola, 4 sosis, 4 pljeskavica, 4 şiş + 4 pide, patates ve sos. %100 Helal.", img: "./assets/images/vezir-plata.jpg" }
            ]}
        ],
        riba: [
            { subcategory: "BALIK & DENİZ ÜRÜNLERİ", items: [
                { name: "Izgara Alabalık – Küçük", price: "12,00 KM", desc: "1 adet ızgara alabalık patates kızartması ve limon ile.", img: "./assets/images/pastrmka1.jpg" },
                { name: "Izgara Alabalık – Büyük", price: "20,00 KM", desc: "2 adet ızgara alabalık patates kızartması ve limon ile.", img: "./assets/images/logo.jpg" },
                { name: "Izgara Kalamar", price: "18,00 KM", desc: "Yumuşak ızgara kalamar patates kızartması ile.", img: "./assets/images/lignje.jpg" }
            ]}
        ],
        salate: [
            { subcategory: "SALATALAR", items: [
                { name: "Karışık Salata", price: "3,00 KM", desc: "Taze domates, salatalık ve lahana.", img: "./assets/images/mijesana.jpg" },
                { name: "Şopska Salatası", price: "5,00 KM", desc: "Domates, salatalık, biber ve üzerine rendelenmiş beyaz peynir.", img: "./assets/images/sopska.jpg" },
                { name: "Lahana Salatası", price: "3,00 KM", desc: "Taze doğranmış lahana salatası.", img: "./assets/images/kupus.jpg" },
                { name: "Domates Salatası", price: "3,00 KM", desc: "Taze dilimlenmiş domates.", img: "./assets/images/paradajz.jpg" }
            ]}
        ],
        prilozi: [
            { subcategory: "MEZELER & SOSLAR", items: [
                { name: "Yoğurt", price: "2,00 KM", desc: "Fermente süt içeceği.", img: "./assets/images/jogurt.jpg" },
                { name: "Ayran", price: "2,00 KM", desc: "Soğuk tuzlu ayran.", img: "./assets/images/ajran.jpg" },
                { name: "Ev Yapımı Kaymak", price: "2,50 KM", desc: "Geleneksel yoğun kaymak.", img: "./assets/images/kajmak.jpg" },
                { name: "Ev Yapımı Ajvar", price: "1,00 KM", desc: "Közlenmiş kırmızı biber ezmesi.", img: "./assets/images/ajvar.jpg" },
                { name: "Patates Kızartması", price: "3,00 KM", desc: "Çıtır patates kızartması.", img: "./assets/images/pomfrit.jpg" },
                { name: "1 Adet Sucuk", price: "2,00 KM", desc: "Izgara sucuk. %100 Helal.", img: "./assets/images/sudzukica.jpg" },
                { name: "1 Adet Sosis", price: "2,00 KM", desc: "Izgara sosis. %100 Helal.", img: "./assets/images/kobasica.jpg" },
                { name: "Ekstra Pide", price: "2,00 KM", desc: "Et suyuna batırılmış sıcak pide.", img: "./assets/images/lepinja.jpg" },
                { name: "Mayonez", price: "1,00 KM" },
                { name: "Ketçap", price: "Ücretsiz" },
                { name: "Hardal", price: "1,00 KM" },
                { name: "Hafif Sos", price: "2,00 KM" }
            ]}
        ],
        slatko: [
            { subcategory: "TATLI", items: [
                { name: "Nutellalı Krep", price: "7,00 KM", desc: "Nutella ve bisküvi parçacıklı tatlı krep.", img: "./assets/images/palacinke.jpg" }
            ]}
        ]
    },
    sideDetails: {
        kajmak: { name: "Ev Yapımı Kaymak", price: "2,50 KM", desc: "Geleneksel yoğun kremamsı kaymak.", img: "./assets/images/kajmak.jpg" },
        ajvar: { name: "Ev Yapımı Ajvar", price: "1,00 KM", desc: "Közlenmiş biber ezmesi.", img: "./assets/images/ajvar.jpg" },
        lepinja: { name: "Ekstra Pide", price: "2,00 KM", desc: "Et suyuna batırılmış taze pide.", img: "./assets/images/lepinja.jpg" },
        jogurt: { name: "Yoğurt / Ayran", price: "2,00 KM", desc: "Soğuk ayran içeceği.", img: "./assets/images/jogurt.jpg" },
        sudzukica_komad: { name: "1 Adet Sucuk", price: "2,00 KM", desc: "Baharatlı ızgara sucuk. Helal.", img: "./assets/images/sudzukica.jpg" },
        kobasica_komad: { name: "1 Adet Sosis", price: "2,00 KM", desc: "Izgara sosis. Helal.", img: "./assets/images/kobasica.jpg" },
        senf: { name: "Hardal", price: "1,00 KM", desc: "Klasik hardal sosu.", img: "./assets/images/logo.jpg" }
    }
};

export const labels = {
    status: { open: `23:00'e kadar açık`, closingSoon: "Yakında kapanıyor · 23:00", closed: `Kapalı · 07:00'da açılır` },
    placeholder: "🔍 Yemek veya içecek ara...", results: "Arama sonuçları", empty: "Sonuç bulunamadı",
    heroSub: "Geleneğin kaliteyle buluştuğu yer", btnScroll: "Menüyü İncele ↓", catTitle: "Menü",
    learnMore: "Detaylar", backBtn: "← Listeye Dön", sideRecBtn: "💡 Yanında en çok tercih edilenler",
    modalTitle: "Yanında en çok tercih edilenler", modalSub: "Detaylar için tıklayın:",
    ratingTitle: "Değerlendirme Yapın", ratingSub: "Fikriniz önemli!",
    overall: "Genel Puan:", googleBtn: "Google'da Değerlendirin",
    aboutTitle: "Hakkımızda", aboutText: "Restoran Vezir - Geleneğin kaliteyle buluştuğu yer. %100 Helal ızgara lezzetleri.",
    contactTitle: "İletişim & Konum", socialTitle: "Bizi Takip Edin",
    mKajmak: "🧀 Kaymak", mAjvar: "🌶️ Ajvar", mLepinja: "🫓 Ekstra Pide",
    mJogurt: "🥛 Yoğurt / Ayran", mSudzukica: "🌭 1 Adet Sucuk", mKobasica: "🌭 1 Adet Sosis", mSenf: "🟡 Hardal",
    zoomHint: "🔍 Büyüt", zoomTitle: "Büyütmek için tıklayın"
};
