// Declaration order controls navigation, subcategories and item order.
const grillSides = ['kajmak', 'ajvar', 'lepinja', 'jogurt', 'ajran', 'sudzukica', 'kobasica', 'senf'];

function group(category, subcategoryKey, items, sideIds = []) {
    return items.map(item => ({
        ...item, category, subcategoryKey, sideIds, isFree: item.priceFeninga === 0,
    }));
}

export const products = [
    ...group('pica', 'gazirana', [
        { id: 'coca-cola', priceFeninga: 300, img: null },
        { id: 'coca-cola-zero', priceFeninga: 300, img: null },
        { id: 'cockta', priceFeninga: 300, img: null },
        { id: 'cockta-zero', priceFeninga: 300, img: null },
        { id: 'cola-za-van', priceFeninga: 250, img: null },
        { id: 'fanta', priceFeninga: 300, img: null },
        { id: 'sprite', priceFeninga: 300, img: null },
        { id: 'energetsko-pice', priceFeninga: 400, img: null },
        { id: 'hidra', priceFeninga: 300, img: null },
        { id: 'exotic-kruska', priceFeninga: 300, img: null },
        { id: 'schweppes-tangerina', priceFeninga: 300, img: null },
        { id: 'schweppes-bitter-lemon', priceFeninga: 300, img: null },
        { id: 'schweppes-tonic', priceFeninga: 300, img: null },
    ]),
    ...group('pica', 'sokovi', [
        { id: 'limunada', priceFeninga: 300, img: null },
        { id: 'cedevita', priceFeninga: 200, img: null },
        { id: 'sok-narandza', priceFeninga: 300, img: null },
        { id: 'sok-jabuka', priceFeninga: 300, img: null },
        { id: 'sok-borovnica', priceFeninga: 300, img: null },
        { id: 'sok-breskva', priceFeninga: 300, img: null },
        { id: 'sok-jagoda', priceFeninga: 300, img: null },
        { id: 'ledeni-caj-breskva', priceFeninga: 300, img: null },
        { id: 'ledeni-caj-brusnica', priceFeninga: 300, img: null },
    ]),
    ...group('pica', 'topli', [
        { id: 'kafa', priceFeninga: 200, img: null },
        { id: 'turska-kafa', priceFeninga: 300, img: null },
        { id: 'nescafe-3u1', priceFeninga: 250, img: null },
        { id: 'nescafe-vanilija', priceFeninga: 250, img: null },
        { id: 'nescafe-irish', priceFeninga: 250, img: null },
        { id: 'nescafe-cokolada', priceFeninga: 250, img: null },
        { id: 'ledena-kafa', priceFeninga: 400, img: null },
        { id: 'topla-cokolada', priceFeninga: 300, img: null },
        { id: 'caj', priceFeninga: 200, img: null },
    ]),
    ...group('pica', 'voda', [
        { id: 'mineralna-330ml', priceFeninga: 200, img: null },
        { id: 'mineralna-1l', priceFeninga: 500, img: null },
        { id: 'prirodna-330ml', priceFeninga: 200, img: null },
        { id: 'voda-limun-limeta', priceFeninga: 200, img: null },
    ]),
    ...group('supe', 'supe', [
        { id: 'begova', priceFeninga: 300, img: './assets/images/begova.webp' },
        { id: 'trahana', priceFeninga: 400, img: './assets/images/trahana.webp' },
        { id: 'govedja', priceFeninga: 400, img: './assets/images/govedja.webp' },
    ]),
    ...group('cevapi', 'cevapi', [
        { id: 'cevapi-5-half', priceFeninga: 600, img: './assets/images/petica-pola.webp' },
        { id: 'cevapi-5-whole', priceFeninga: 700, img: './assets/images/petica-cijela.webp' },
        { id: 'cevapi-10-half', priceFeninga: 1000, img: './assets/images/desetka-pola.webp' },
        { id: 'cevapi-10-whole', priceFeninga: 1200, img: './assets/images/desetka-cijela.webp' },
        { id: 'cevapi-15-whole', priceFeninga: 1500, img: './assets/images/petnaeska.webp' },
        { id: 'cevapi-20-whole', priceFeninga: 2000, img: './assets/images/dvadesetka.webp' },
    ], grillSides),
    ...group('ostala', 'ostala', [
        { id: 'punjena-pljeskavica', priceFeninga: 1500, img: './assets/images/punjena-pljeskavica.webp' },
        { id: 'pljeskavica', priceFeninga: 1000, img: './assets/images/pljeskavica.webp' },
        { id: 'sudzukice-mala', priceFeninga: 700, img: './assets/images/sudzukice-mala.webp' },
        { id: 'sudzukice-velika', priceFeninga: 900, img: './assets/images/sudzukice-velika.webp' },
        { id: 'vezir-burger', priceFeninga: 800, img: './assets/images/vezir-burger.webp' },
    ], grillSides),
    ...group('piletina', 'piletina', [
        { id: 'file-mali', priceFeninga: 1000, img: './assets/images/file-mali.webp' },
        { id: 'file-veliki', priceFeninga: 1200, img: './assets/images/file-veliki.webp' },
        { id: 'raznjici-mali', priceFeninga: 1200, img: null },
        { id: 'raznjici-veliki', priceFeninga: 1400, img: './assets/images/raznjici-veliki.webp' },
        { id: 'batak', priceFeninga: 1000, img: './assets/images/batak.webp' },
        { id: 'krila', priceFeninga: 1000, img: './assets/images/krila.webp' },
        { id: 'becka', priceFeninga: 1200, img: './assets/images/becka.webp' },
        { id: 'piletina-dnevna', priceFeninga: 700, img: './assets/images/dnevna.webp' },
    ], grillSides),
    ...group('mijesano', 'mijesano', [
        { id: 'mijesano-1', priceFeninga: 1500, img: './assets/images/mijesano1.webp' },
        { id: 'mijesano-2', priceFeninga: 2800, img: './assets/images/mijesano2.webp' },
        { id: 'mijesano-3', priceFeninga: 3800, img: './assets/images/mijesano3.webp' },
        { id: 'vezir-plata', priceFeninga: 6500, img: './assets/images/vezir-plata.webp' },
    ], grillSides),
    ...group('riba', 'riba', [
        { id: 'pastrmka-mala', priceFeninga: 1200, img: './assets/images/pastrmka1.webp' },
        { id: 'pastrmka-velika', priceFeninga: 2000, img: null },
        { id: 'lignje', priceFeninga: 1800, img: './assets/images/lignje.webp' },
    ]),
    ...group('salate', 'salate', [
        { id: 'mijesana', priceFeninga: 300, img: './assets/images/mijesana.webp' },
        { id: 'sopska', priceFeninga: 500, img: './assets/images/sopska.webp' },
        { id: 'kupus', priceFeninga: 300, img: './assets/images/kupus.webp' },
        { id: 'paradajz', priceFeninga: 300, img: './assets/images/paradajz.webp' },
    ]),
    ...group('prilozi', 'prilozi', [
        { id: 'jogurt', priceFeninga: 200, img: './assets/images/jogurt.webp' },
        { id: 'ajran', priceFeninga: 200, img: './assets/images/ajran.webp' },
        { id: 'kajmak', priceFeninga: 250, img: './assets/images/kajmak.webp' },
        { id: 'ajvar', priceFeninga: 100, img: './assets/images/ajvar.webp' },
        { id: 'pomfrit', priceFeninga: 300, img: './assets/images/pomfrit.webp' },
        { id: 'sudzukica', priceFeninga: 200, img: './assets/images/sudzukica.webp' },
        { id: 'kobasica', priceFeninga: 200, img: './assets/images/kobasica.webp' },
        { id: 'lepinja', priceFeninga: 200, img: './assets/images/lepinja.webp' },
        { id: 'majoneza', priceFeninga: 100, img: null },
        { id: 'kecap', priceFeninga: 0, img: null },
        { id: 'senf', priceFeninga: 100, img: null },
        { id: 'blagi-sos', priceFeninga: 200, img: null },
    ]),
    ...group('slatko', 'slatko', [
        { id: 'palacinke-nutella', priceFeninga: 700, img: './assets/images/palacinke.webp' },
    ]),
];

// Each category maps to its ordered subcategory keys.
export const categories = {};
for (const { category, subcategoryKey } of products) {
    const keys = categories[category] ??= [];
    if (!keys.includes(subcategoryKey)) keys.push(subcategoryKey);
}
