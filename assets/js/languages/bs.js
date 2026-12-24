export const menu = {
    categories: {
        pica: "Pića",
        supe: "Supe",
        cevapi: "Ćevapi",
        ostala: "Ostala jela",
        piletina: "Pileći Specijaliteti",
        mijesano: "Miješana Mesa & Plate",
        riba: "Riba & Morski Plodovi",
        salate: "Salate",
        prilozi: "Prilozi & Sosevi",
        slatko: "Deserti"
    },
    items: {
        pica: [
            {
                subcategory: "GAZIRANA PIĆA",
                items: [
                    { name: "Coca-Cola", price: "3,00 KM" },
                    { name: "Coca-Cola Zero", price: "3,00 KM" },
                    { name: "Cockta", price: "3,00 KM" },
                    { name: "Cockta Zero", price: "3,00 KM" },
                    { name: "Cola za van", price: "2,50 KM" },
                    { name: "Fanta", price: "3,00 KM" },
                    { name: "Sprite", price: "3,00 KM" },
                    { name: "Energetsko piće", price: "4,00 KM" },
                    { name: "Hidra", price: "3,00 KM" },
                    { name: "Exotic Kruška", price: "3,00 KM" },
                    { name: "Schweppes Tangerina", price: "3,00 KM" },
                    { name: "Schweppes Bitter Lemon", price: "3,00 KM" },
                    { name: "Schweppes Tonic Water", price: "3,00 KM" }
                ]
            },
            {
                subcategory: "PRIRODNI SOKOVI & LEDENI ČAJEVI",
                items: [
                    { name: "Limunada", price: "3,00 KM" },
                    { name: "Cedevita", price: "2,00 KM" },
                    { name: "Sok od narandže", price: "3,00 KM" },
                    { name: "Sok od jabuke", price: "3,00 KM" },
                    { name: "Sok od borovnice", price: "3,00 KM" },
                    { name: "Sok od breskve", price: "3,00 KM" },
                    { name: "Sok od jagode", price: "3,00 KM" },
                    { name: "Ledeni čaj breskva", price: "3,00 KM" },
                    { name: "Ledeni čaj brusnica", price: "3,00 KM" }
                ]
            },
            {
                subcategory: "TOPLI NAPITCI",
                items: [
                    { name: "Kafa", price: "2,00 KM" },
                    { name: "Turska kafa", price: "3,00 KM" },
                    { name: "Nescafe 3u1", price: "2,50 KM" },
                    { name: "Nescafe Vanilija", price: "2,50 KM" },
                    { name: "Nescafe Irish", price: "2,50 KM" },
                    { name: "Nescafe Čokolada", price: "2,50 KM" },
                    { name: "Ledena kafa", price: "4,00 KM" },
                    { name: "Topla čokolada", price: "3,00 KM" },
                    { name: "Čaj", price: "2,00 KM" }
                ]
            },
            {
                subcategory: "VODA",
                items: [
                    { name: "Mineralna voda 0.33l", price: "2,00 KM" },
                    { name: "Mineralna voda 1l", price: "5,00 KM" },
                    { name: "Prirodna voda 0.33l", price: "2,00 KM" },
                    { name: "Voda limun & limeta", price: "2,00 KM" }
                ]
            }
        ],
        supe: [
            { subcategory: "TRADICIONALNE SUPE I ČORBE", items: [
                { name: "Begova čorba", price: "3,00 KM", desc: "Tradicionalna bosanska čorba od pilećeg mesa, bamije, povrća i začina. Guste, kremaste teksture. Poslužuje se topla. Halal meso.", img: "./assets/images/begova.webp" },
                { name: "Trahana", price: "4,00 KM", desc: "Tradicionalna supa od fermentirane smjese brašna i začina sa paradajzom. Blago kiselkastog ukusa.", img: "./assets/images/trahana.webp" },
                { name: "Goveđa supa", price: "4,00 KM", desc: "Topla domaća supa od kuhanog goveđeg mesa sa tjesteninom i začinima. Halal meso.", img: "./assets/images/govedja.webp" }
            ]}
        ],
        cevapi: [
            { subcategory: "ĆEVAPI", items: [
                { name: "Petica u pola", price: "6,00 KM", desc: "5 travničkih ćevapa na roštilju u polovini lepinje uz svježi luk. Halal meso.", img: "./assets/images/petica-pola.webp" },
                { name: "Petica u cijeloj", price: "7,00 KM", desc: "5 travničkih ćevapa na roštilju u cijeloj lepinji uz svježi luk. Halal meso.", img: "./assets/images/petica-cijela.webp" },
                { name: "Desetka u pola", price: "10,00 KM", desc: "10 travničkih ćevapa na roštilju u polovini lepinje uz svježi luk. Halal meso.", img: "./assets/images/desetka-pola.webp" },
                { name: "Desetka u cijeloj", price: "12,00 KM", desc: "10 travničkih ćevapa na roštilju u cijeloj lepinji uz svježi luk. Halal meso.", img: "./assets/images/desetka-cijela.webp" },
                { name: "Petnaestka u cijeloj", price: "15,00 KM", desc: "15 travničkih ćevapa na roštilju u cijeloj lepinji uz svježi luk. Halal meso.", img: "./assets/images/petnaeska.webp" },
                { name: "Dvadesetka u cijeloj", price: "20,00 KM", desc: "20 travničkih ćevapa na roštilju u cijeloj lepinji uz svježi luk. Halal meso.", img: "./assets/images/dvadesetka.webp" }
            ]}
        ],
        ostala: [
            { subcategory: "OSTALA JELA SA ROŠTILJA I BURGERI", items: [
                { name: "Punjena pljeskavica", price: "15,00 KM", desc: "Pljeskavica od mljevenog mesa punjena sirom, pečena na roštilju u lepinji. Halal meso.", img: "./assets/images/punjena-pljeskavica.webp" },
                { name: "Obična pljeskavica", price: "10,00 KM", desc: "Tradicionalna začinjena pljeskavica na roštilju u lepinji. Halal meso.", img: "./assets/images/pljeskavica.webp" },
                { name: "Sudžukice – mala porcija", price: "7,00 KM", desc: "2 začinjene sudzukice sa roštilja uz lepinju i senf. Halal meso.", img: "./assets/images/sudzukice-mala.webp" },
                { name: "Sudžukice – velika porcija", price: "9,00 KM", desc: "3 začinjene sudzukice sa roštilja uz lepinju i senf. Halal meso.", img: "./assets/images/sudzukice-velika.webp" },
                { name: "Vezir Burger", price: "8,00 KM", desc: "Hamburger/Cheeseburger sa salatom i namazima, sa prilogom pomfrija. Halal meso.", img: "./assets/images/vezir-burger.webp" }
            ]}
        ],
        piletina: [
            { subcategory: "PILEĆI SPECIJALITETI", items: [
                { name: "Pileći file – mala porcija", price: "10,00 KM", desc: "2 komada pilećeg filea sa roštilja uz lepinju i salatu. Halal piletina.", img: "./assets/images/file-mali.webp" },
                { name: "Pileći file – velika porcija", price: "12,00 KM", desc: "3 komada pilećeg filea sa roštilja uz lepinju i salatu. Halal piletina.", img: "./assets/images/file-veliki.webp" },
                { name: "Pileći ražnjići – mala porcija", price: "12,00 KM", desc: "2 pileća ražnjića sa roštilja uz lepinju i salatu. Halal piletina.", img: "./assets/images/logo.webp" },
                { name: "Pileći ražnjići – velika porcija", price: "14,00 KM", desc: "3 pileća ražnjića sa roštilja uz lepinju i salatu. Halal piletina.", img: "./assets/images/raznjici-veliki.webp" },
                { name: "Batak u lepinji", price: "10,00 KM", desc: "Sočni otkošteni pileći batak sa roštilja poslužen u lepinji. Halal piletina.", img: "./assets/images/batak.webp" },
                { name: "Pileća krilca", price: "10,00 KM", desc: "6-7 sočnih pilećih krilaca pečenih na roštilju, sa pomfritom u lepinji. Halal piletina.", img: "./assets/images/krila.webp" },
                { name: "Pileća bečka šnicla", price: "12,00 KM", desc: "Hrskava pohovana piletina sa pomfritom, sosom i salatom. Halal piletina.", img: "./assets/images/becka.webp" },
                { name: "Piletina – dnevna ponuda", price: "7,00 KM", desc: "Pileći file uz sos od šampinjona i prilog (pomfrit/riža). Halal piletina.", img: "./assets/images/dnevna.webp" }
            ]}
        ],
        mijesano: [
            { subcategory: "MIJEŠANA MESA I PLATE", items: [
                { name: "Miješano meso za 1 osobu", price: "15,00 KM", desc: "3 ćevapa, 1 ražnjić, 1 pljeskavica, 1 kobasica, pohovana piletina, file + lepinja, pomfrit i salata. Halal meso.", img: "./assets/images/mijesano1.webp" },
                { name: "Miješano meso za 2 osobe", price: "28,00 KM", desc: "6 ćevapa, 2 pileća ražnjića, 2 pljeskavice, 2 kobasice, 2 pohovane piletine, 2 pileća filea + 2 lepinje, pomfrit i salata. Halal meso.", img: "./assets/images/mijesano2.webp" },
                { name: "Miješano meso za 3 osobe", price: "38,00 KM", desc: "9 ćevapa, 3 pileća ražnjića, 3 pljeskavice, 3 kobasice, 3 pohovane piletine, 3 pileća filea + 3 lepinje, pomfrit i salata. Halal meso.", img: "./assets/images/mijesano3.webp" },
                { name: "Vezir plata", price: "65,00 KM", desc: "Bogata plata: 10 ćevapa, 4 filea, 4 kotleta, 4 kobasice, 4 pljeskavice, 4 ražnjića + 4 lepinje, pomfrit i sos. Halal meso.", img: "./assets/images/vezir-plata.webp" }
            ]}
        ],
        riba: [
            { subcategory: "RIBA I MORSKI PLODOVI", items: [
                { name: "Pastrmka s roštilja – mala porcija", price: "12,00 KM", desc: "1 komad pastrmke na roštilju uz pomfrit, sos i limun.", img: "./assets/images/pastrmka1.webp" },
                { name: "Pastrmka s roštilja – velika porcija", price: "20,00 KM", desc: "2 komad pastrmke na roštilju uz pomfrit, sos i limun.", img: "./assets/images/logo.webp" },
                { name: "Lignje s roštilja", price: "18,00 KM", desc: "Mekane lignje sa roštilja uz pomfrit i sos.", img: "./assets/images/lignje.webp" }
            ]}
        ],
        salate: [
            { subcategory: "SALATE", items: [
                { name: "Miješana salata", price: "3,00 KM", desc: "Svježi paradajz, krastavac i kupus.", img: "./assets/images/mijesana.webp" },
                { name: "Šopska salata", price: "5,00 KM", desc: "Paradajz, krastavac, paprika, luk i bijeli sir.", img: "./assets/images/sopska.webp" },
                { name: "Kupus salata", price: "3,00 KM", desc: "Svježi narezani kupus.", img: "./assets/images/kupus.webp" },
                { name: "Paradajz salata", price: "3,00 KM", desc: "Sočan narezani paradajz.", img: "./assets/images/paradajz.webp" }
            ]}
        ],
        prilozi: [
            { subcategory: "PRILOZI I DODACI", items: [
                { name: "Jogurt", price: "2,00 KM", desc: "Kremasti mliječni napitak.", img: "./assets/images/jogurt.webp"},
                { name: "Ajran", price: "2,00 KM", desc: "Hladni slankasti jogurt.", img: "./assets/images/ajran.webp"},
                { name: "Kajmak", price: "2,50 KM", desc: "Domaći gusti mliječni kajmak.", img: "./assets/images/kajmak.webp"},
                { name: "Ajvar", price: "1,00 KM", desc: "Domaći namaz od paprika.", img: "./assets/images/ajvar.webp"},
                { name: "Pomfrit", price: "3,00 KM", desc: "Hrskavi prženi krompir.", img: "./assets/images/pomfrit.webp"},
                { name: "Komad sudžukice", price: "2,00 KM", desc: "Začinjena kobasica na roštilju. Halal.", img: "./assets/images/sudzukica.webp"},
                { name: "Komad kobasice", price: "2,00 KM", desc: "Kobasica na roštilju. Halal.", img: "./assets/images/kobasica.webp"},
                { name: "Dodatna lepinja", price: "2,00 KM", desc: "Topla lepinja natopljena saftom.", img: "./assets/images/lepinja.webp"},
                { name: "Majoneza", price: "1,00 KM" },
                { name: "Kečap", price: "Gratis" },
                { name: "Senf", price: "1,00 KM" },
                { name: "Blagi sos", price: "2,00 KM" }
            ]}
        ],
        slatko: [
            { subcategory: "DESERTI", items: [
                { name: "Slatke palačinke s Nutellom", price: "7,00 KM", desc: "Mekane palačinke sa Nutellom i posute keksom.", img: "./assets/images/palacinke.webp" }
            ]}
        ]
    },
    sideDetails: {
        kajmak: { name: "Domaći Kajmak", price: "2,50 KM", desc: "Tradicionalni kremasti kajmak uz roštilj.", img: "./assets/images/kajmak.webp" },
        ajvar: { name: "Domaći Ajvar", price: "1,00 KM", desc: "Namaz od pečene crvene paprike.", img: "./assets/images/ajvar.webp" },
        lepinja: { name: "Dodatna Lepinja", price: "2,00 KM", desc: "Topla sočna lepinja sa roštilja.", img: "./assets/images/lepinja.webp" },
        jogurt: { name: "Domaći Jogurt / Ajran", price: "2,00 KM", desc: "Osvježavajući napitak uz meso.", img: "./assets/images/jogurt.webp" },
        sudzukica_komad: { name: "Komad Sudžukice", price: "2,00 KM", desc: "Začinjena kobasica na roštilju. Halal.", img: "./assets/images/sudzukica.webp" },
        kobasica_komad: { name: "Komad Kobasice", price: "2,00 KM", desc: "Roštiljska kobasica. Halal.", img: "./assets/images/kobasica.webp" },
        senf: { name: "Senf", price: "1,00 KM", desc: "Umak od gorušice.", img: "./assets/images/logo.webp" }
    }
};

export const labels = {
    galleryTitle: "Iz naše kuhinje",
    galleryAll: "Pogledaj sve",
    galleryModal: "Galerija jela",
    galleryClose: "Zatvori",
    galleryOpen: "Otvori galeriju",
    galleryZoom: "Povećaj fotografiju",
    closeSearch: "Zatvori pretragu",
    itemRemoved: "Uklonjeno: {name}",
    listCleared: "Lista je ispražnjena",
    undo: "Vrati nazad",
    listTitle: "Moja lista",
    estimate: "Procjena",
    addItem: "Dodaj na listu",
    decrease: "Smanji količinu",
    increase: "Povećaj količinu",
    removeItem: "Ukloni",
    clearList: "Isprazni listu",
    closeList: "Zatvori listu",
    status: { open: `Otvoreno do {close}`, closingSoon: "Uskoro zatvaramo · {close}", closed: `Zatvoreno · Otvara u {open}`, unavailable: "Status nije dostupan", closedDay: "Zatvoreno" },
    languageError: "Jezik se nije učitao.", retry: "Pokušaj ponovo",
    placeholder: "🔍 Pretraži jelo ili piće...", results: "Rezultati za", empty: "Nema rezultata za",
    heroSub: "Mjesto gdje tradicija susreće kvalitet", btnScroll: "Pogledaj Meni ↓", catTitle: "Meni",
    learnMore: "Saznaj više / Detalji", backBtn: "← Nazad na listu", sideRecBtn: "💡 Najčešće naručivano uz ovo",
    modalTitle: "Najčešće naručivano uz ovo", modalSub: "Kliknite na dodatak za više detalja:",
    ratingTitle: "Ostavite Vašu Ocjenu", ratingSub: "Vaše mišljenje nam je izuzetno važno!",
    overall: "Sveukupni rejting:", googleBtn: "Ostavi ocjenu na Google-u",
    aboutTitle: "O Nama", aboutText: "Restoran Vezir - Mjesto gdje tradicija susreće kvalitet. Vrhunski roštiljski i tradicionalni specijaliteti od halal mesa.",
    contactTitle: "Kontakt & Lokacija", socialTitle: "Pratite Nas",
    mKajmak: "🧀 Domaći Kajmak", mAjvar: "🌶️ Domaći Ajvar", mLepinja: "🫓 Dodatna Lepinja",
    mJogurt: "🥛 Domaći Jogurt / Ajran", mSudzukica: "🌭 Komad Sudžukice", mKobasica: "🌭 Komad Kobasice", mSenf: "🟡 Senf",
    zoomHint: "🔍 Povećaj", zoomTitle: "Klikni za povećanje"
};
