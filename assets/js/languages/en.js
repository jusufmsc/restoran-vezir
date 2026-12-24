export const menu = {
    categories: {
        pica: "Drinks",
        supe: "Soups",
        cevapi: "Cevapi",
        ostala: "Other Dishes",
        piletina: "Chicken Specialties",
        mijesano: "Platters & Mixed Meat",
        riba: "Fish & Seafood",
        salate: "Salads",
        prilozi: "Sides & Sauces",
        slatko: "Desserts"
    },
    items: {
        pica: [
            {
                subcategory: "CARBONATED DRINKS",
                items: [
                    { name: "Coca-Cola", price: "3,00 KM" },
                    { name: "Coca-Cola Zero", price: "3,00 KM" },
                    { name: "Cockta", price: "3,00 KM" },
                    { name: "Cockta Zero", price: "3,00 KM" },
                    { name: "Cola To-Go", price: "2,50 KM" },
                    { name: "Fanta", price: "3,00 KM" },
                    { name: "Sprite", price: "3,00 KM" },
                    { name: "Energy Drink", price: "4,00 KM" },
                    { name: "Hidra Iso-Drink", price: "3,00 KM" },
                    { name: "Exotic Pear", price: "3,00 KM" },
                    { name: "Schweppes Tangerine", price: "3,00 KM" },
                    { name: "Schweppes Bitter Lemon", price: "3,00 KM" },
                    { name: "Schweppes Tonic Water", price: "3,00 KM" }
                ]
            },
            {
                subcategory: "JUICES & ICED TEAS",
                items: [
                    { name: "Lemonade", price: "3,00 KM" },
                    { name: "Cedevita", price: "2,00 KM" },
                    { name: "Orange Juice", price: "3,00 KM" },
                    { name: "Apple Juice", price: "3,00 KM" },
                    { name: "Blueberry Juice", price: "3,00 KM" },
                    { name: "Peach Juice", price: "3,00 KM" },
                    { name: "Strawberry Juice", price: "3,00 KM" },
                    { name: "Peach Iced Tea", price: "3,00 KM" },
                    { name: "Cranberry Iced Tea", price: "3,00 KM" }
                ]
            },
            {
                subcategory: "HOT BEVERAGES",
                items: [
                    { name: "Coffee", price: "2,00 KM" },
                    { name: "Turkish Coffee", price: "3,00 KM" },
                    { name: "Nescafe 3in1", price: "2,50 KM" },
                    { name: "Nescafe Vanilla", price: "2,50 KM" },
                    { name: "Nescafe Irish", price: "2,50 KM" },
                    { name: "Nescafe Chocolate", price: "2,50 KM" },
                    { name: "Iced Coffee", price: "4,00 KM" },
                    { name: "Hot Chocolate", price: "3,00 KM" },
                    { name: "Tea", price: "2,00 KM" }
                ]
            },
            {
                subcategory: "WATER",
                items: [
                    { name: "Sparkling Water 0.33l", price: "2,00 KM" },
                    { name: "Sparkling Water 1l", price: "5,00 KM" },
                    { name: "Still Water 0.33l", price: "2,00 KM" },
                    { name: "Lemon & Lime Water", price: "2,00 KM" }
                ]
            }
        ],
        supe: [
            { subcategory: "TRADITIONAL SOUPS", items: [
                { name: "Bey's Soup (Begova Čorba)", price: "3,00 KM", desc: "Traditional Bosnian thick chicken soup with okra and vegetables. Rich and creamy. Halal.", img: "./assets/images/begova.webp" },
                { name: "Trahana Soup", price: "4,00 KM", desc: "Fermented dough soup with tomatoes, traditional sour taste.", img: "./assets/images/trahana.webp" },
                { name: "Beef Noodle Soup", price: "4,00 KM", desc: "Warm beef broth served with noodles. Halal.", img: "./assets/images/govedja.webp" }
            ]}
        ],
        cevapi: [
            { subcategory: "CEVAPI", items: [
                { name: "5 Cevapi in Half Flatbread", price: "6,00 KM", desc: "5 grilled cevapi in half flatbread with fresh onions. 100% Halal.", img: "./assets/images/petica-pola.webp" },
                { name: "5 Cevapi in Whole Flatbread", price: "7,00 KM", desc: "5 grilled cevapi in whole flatbread with onions. 100% Halal.", img: "./assets/images/petica-cijela.webp" },
                { name: "10 Cevapi in Half Flatbread", price: "10,00 KM", desc: "10 grilled cevapi in half flatbread with onions. 100% Halal.", img: "./assets/images/desetka-pola.webp" },
                { name: "10 Cevapi in Whole Flatbread", price: "12,00 KM", desc: "10 grilled cevapi in whole flatbread with onions. 100% Halal.", img: "./assets/images/desetka-cijela.webp" },
                { name: "15 Cevapi in Whole Flatbread", price: "15,00 KM", desc: "15 grilled cevapi served in whole flatbread. 100% Halal.", img: "./assets/images/petnaeska.webp" },
                { name: "20 Cevapi in Whole Flatbread", price: "20,00 KM", desc: "20 grilled cevapi served in whole flatbread. 100% Halal.", img: "./assets/images/dvadesetka.webp" }
            ]}
        ],
        ostala: [
            { subcategory: "OTHER DISHES & BURGERS", items: [
                { name: "Stuffed Pljeskavica Patty", price: "15,00 KM", desc: "Grilled minced meat patty stuffed with cheese, served in flatbread. 100% Halal.", img: "./assets/images/punjena-pljeskavica.webp" },
                { name: "Classic Pljeskavica Patty", price: "10,00 KM", desc: "Traditional spiced grilled meat patty served in flatbread. 100% Halal.", img: "./assets/images/pljeskavica.webp" },
                { name: "Sudžukice Sausages – Small Portion", price: "7,00 KM", desc: "2 spiced grilled beef sausages served with flatbread and mustard. 100% Halal.", img: "./assets/images/sudzukice-mala.webp" },
                { name: "Sudžukice Sausages – Large Portion", price: "9,00 KM", desc: "3 spiced grilled beef sausages served with flatbread and mustard. 100% Halal.", img: "./assets/images/sudzukice-velika.webp" },
                { name: "Vezir Burger", price: "8,00 KM", desc: "Hamburger/Cheeseburger with salad and spreads, served with french fries. Halal.", img: "./assets/images/vezir-burger.webp" }
            ]}
        ],
        piletina: [
            { subcategory: "CHICKEN SPECIALTIES", items: [
                { name: "Chicken Fillet – Small Portion", price: "10,00 KM", desc: "2 pieces of grilled chicken fillet with flatbread and salad. 100% Halal.", img: "./assets/images/file-mali.webp" },
                { name: "Chicken Fillet – Large Portion", price: "12,00 KM", desc: "3 pieces of grilled chicken fillet with flatbread and salad. 100% Halal.", img: "./assets/images/file-veliki.webp" },
                { name: "Chicken Skewers – Small Portion", price: "12,00 KM", desc: "2 grilled chicken skewers with flatbread and salad. 100% Halal.", img: "./assets/images/logo.webp" },
                { name: "Chicken Skewers – Large Portion", price: "14,00 KM", desc: "3 grilled chicken skewers with flatbread and salad. 100% Halal.", img: "./assets/images/raznjici-veliki.webp" },
                { name: "Chicken Drumstick in Flatbread", price: "10,00 KM", desc: "Juicy boneless grilled chicken drumstick served in flatbread. 100% Halal.", img: "./assets/images/batak.webp" },
                { name: "Chicken Wings", price: "10,00 KM", desc: "6 to 7 juicy grilled chicken wings with fries in flatbread. 100% Halal.", img: "./assets/images/krila.webp" },
                { name: "Chicken Viennese Schnitzel", price: "12,00 KM", desc: "Crispy breaded chicken fillet with fries, sauce and salad. 100% Halal.", img: "./assets/images/becka.webp" },
                { name: "Chicken – Daily Special", price: "7,00 KM", desc: "Grilled chicken fillet with mushroom sauce and side dish (fries/rice). 100% Halal.", img: "./assets/images/dnevna.webp" }
            ]}
        ],
        mijesano: [
            { subcategory: "PLATTERS & MIXED MEAT", items: [
                { name: "Mixed Meat Platter for 1 Person", price: "15,00 KM", desc: "3 cevapi, 1 skewer, 1 patty, 1 sausage, breaded chicken, fillet + flatbread, fries and salad. 100% Halal.", img: "./assets/images/mijesano1.webp" },
                { name: "Mixed Meat Platter for 2 Persons", price: "28,00 KM", desc: "6 cevapi, 2 chicken skewers, 2 patties, 2 sausages, 2 breaded chickens, 2 chicken fillets + 2 flatbreads, fries and salad. 100% Halal.", img: "./assets/images/mijesano2.webp" },
                { name: "Mixed Meat Platter for 3 Persons", price: "38,00 KM", desc: "9 cevapi, 3 chicken skewers, 3 patties, 3 sausages, 3 breaded chickens, 3 chicken fillets + 3 flatbreads, fries and salad. 100% Halal.", img: "./assets/images/mijesano3.webp" },
                { name: "Vezir Grand Platter", price: "65,00 KM", desc: "Grand platter: 10 cevapi, 4 fillets, 4 veal chops, 4 sausages, 4 patties, 4 skewers + 4 flatbreads, fries and sauce. 100% Halal.", img: "./assets/images/vezir-plata.webp" }
            ]}
        ],
        riba: [
            { subcategory: "FISH & SEAFOOD", items: [
                { name: "Grilled Trout – Small Portion", price: "12,00 KM", desc: "1 fresh grilled trout served with fries, fish sauce and lemon.", img: "./assets/images/pastrmka1.webp" },
                { name: "Grilled Trout – Large Portion", price: "20,00 KM", desc: "2 pieces of fresh grilled trout served with fries, sauce and lemon.", img: "./assets/images/logo.webp" },
                { name: "Grilled Calamari (Squid)", price: "18,00 KM", desc: "Tender grilled squid served with french fries.", img: "./assets/images/lignje.webp" }
            ]}
        ],
        salate: [
            { subcategory: "SALADS", items: [
                { name: "Mixed Fresh Salad", price: "3,00 KM", desc: "Fresh tomatoes, cucumbers and cabbage.", img: "./assets/images/mijesana.webp" },
                { name: "Shopska Salad", price: "5,00 KM", desc: "Tomatoes, cucumbers, peppers, onions with grated white cheese.", img: "./assets/images/sopska.webp" },
                { name: "Cabbage Salad", price: "3,00 KM", desc: "Fresh crispy cabbage salad.", img: "./assets/images/kupus.webp" },
                { name: "Tomato Salad", price: "3,00 KM", desc: "Freshly sliced tomatoes.", img: "./assets/images/paradajz.webp" }
            ]}
        ],
        prilozi: [
            { subcategory: "SIDES & SAUCES", items: [
                { name: "Yogurt Drink", price: "2,00 KM", desc: "Refreshing dairy drink.", img: "./assets/images/jogurt.webp" },
                { name: "Ayran", price: "2,00 KM", desc: "Salted chilled yogurt drink.", img: "./assets/images/ajran.webp" },
                { name: "Homemade Kajmak Spread", price: "2,50 KM", desc: "Rich traditional dairy cream.", img: "./assets/images/kajmak.webp" },
                { name: "Homemade Ajvar Relish", price: "1,00 KM", desc: "Roasted pepper spread.", img: "./assets/images/ajvar.webp" },
                { name: "French Fries", price: "3,00 KM", desc: "Crispy golden potato fries.", img: "./assets/images/pomfrit.webp" },
                { name: "One Piece of Sausage", price: "2,00 KM", desc: "Grilled sausage. 100% Halal.", img: "./assets/images/sudzukica.webp" },
                { name: "One Piece of Grilled Sausage", price: "2,00 KM", desc: "Grilled sausage. 100% Halal.", img: "./assets/images/kobasica.webp" },
                { name: "Extra Flatbread", price: "2,00 KM", desc: "Fresh warm flatbread dipped in grill juice.", img: "./assets/images/lepinja.webp" },
                { name: "Mayonnaise", price: "1,00 KM" },
                { name: "Ketchup", price: "Free" },
                { name: "Mustard", price: "1,00 KM" },
                { name: "Mild Sauce", price: "2,00 KM" }
            ]}
        ],
        slatko: [
            { subcategory: "DESSERTS", items: [
                { name: "Nutella Sweet Pancakes", price: "7,00 KM", desc: "Soft pancakes filled with Nutella and biscuit crumbs.", img: "./assets/images/palacinke.webp" }
            ]}
        ]
    },
    sideDetails: {
        kajmak: { name: "Homemade Kajmak", price: "2,50 KM", desc: "Rich and creamy traditional cream spread.", img: "./assets/images/kajmak.webp" },
        ajvar: { name: "Homemade Ajvar", price: "1,00 KM", desc: "Roasted red pepper relish.", img: "./assets/images/ajvar.webp" },
        lepinja: { name: "Extra Flatbread", price: "2,00 KM", desc: "Fresh flatbread dipped in grill sauce.", img: "./assets/images/lepinja.webp" },
        jogurt: { name: "Yogurt / Ayran", price: "2,00 KM", desc: "Refreshing dairy drink.", img: "./assets/images/jogurt.webp" },
        sudzukica_komad: { name: "One Sausage Piece", price: "2,00 KM", desc: "Spicy grilled sausage. Halal.", img: "./assets/images/sudzukica.webp" },
        kobasica_komad: { name: "One Grilled Sausage Piece", price: "2,00 KM", desc: "Grilled sausage. Halal.", img: "./assets/images/kobasica.webp" },
        senf: { name: "Mustard", price: "1,00 KM", desc: "Classic mustard sauce.", img: "./assets/images/logo.webp" }
    }
};

export const labels = {
    galleryTitle: "From our kitchen",
    galleryAll: "View all",
    galleryModal: "Food gallery",
    galleryClose: "Close",
    galleryOpen: "Open gallery",
    galleryZoom: "Enlarge photo",
    closeSearch: "Close search",
    itemRemoved: "Removed {name}",
    listCleared: "List cleared",
    undo: "Undo",
    listTitle: "My list",
    estimate: "Estimate",
    addItem: "Add to list",
    decrease: "Decrease quantity",
    increase: "Increase quantity",
    removeItem: "Remove",
    clearList: "Clear list",
    closeList: "Close list",
    status: { open: `Open until {close}`, closingSoon: "Closing soon · {close}", closed: `Closed · Opens at {open}`, unavailable: "Status unavailable", closedDay: "Closed" },
    languageError: "Could not load the language.", retry: "Retry",
    placeholder: "🔍 Search food or drinks...", results: "Results for", empty: "No results for",
    heroSub: "Where tradition meets quality", btnScroll: "View Menu ↓", catTitle: "Menu",
    learnMore: "Learn more / Details", backBtn: "← Back to list", sideRecBtn: "💡 Frequently ordered with this",
    modalTitle: "Frequently ordered with this", modalSub: "Click on a side dish for more details:",
    ratingTitle: "Leave Your Review", ratingSub: "Your opinion matters to us!",
    overall: "Overall rating:", googleBtn: "Leave a review on Google",
    aboutTitle: "About Us", aboutText: "Restaurant Vezir - Where tradition meets quality. Premium grilled specialties made from 100% Halal meat.",
    contactTitle: "Contact & Location", socialTitle: "Follow Us",
    mKajmak: "🧀 Homemade Kajmak", mAjvar: "🌶️ Homemade Ajvar", mLepinja: "🫓 Extra Flatbread",
    mJogurt: "🥛 Homemade Yogurt / Ayran", mSudzukica: "🌭 Sausage Piece", mKobasica: "🌭 Grilled Sausage Piece", mSenf: "🟡 Mustard",
    zoomHint: "🔍 Enlarge", zoomTitle: "Click to enlarge"
};
