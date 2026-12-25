import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { products } from '../assets/js/data/catalog.js';

// Check the confirmed serving details directly in each translation, before fallback.
const facts = {
    bs: {
        supplier: 'Meso nabavljamo od dobavljača s halal certifikatom.',
        charcoal: /na (?:uglju|ćumuru)/iu, soaked: /natopljen\S* lepinj/iu, wings: '6–7',
        veal: '4 teleća kotleta', mince: 'mljevenog mesa', cheese: 'sirom', mild: 'blagi umak',
        grill: n => [n * 3 + ' ćevapa', ...(n === 1
            ? ['1 pljeskavicu', '1 kobasicu', '1 pileći file', '1 pileći ražnjić']
            : [n + ' pljeskavice', n + ' kobasice', n + ' pileća filea', n + ' pileća ražnjića'])],
        sides: n => n === 1 ? ['1 pohovani pileći file', '1 natopljenu lepinju']
            : [n + ' pohovana pileća filea', n + ' natopljene lepinje'],
        skewers: ['2 pileća ražnjića', '3 pileća ražnjića'], bread: 'lepinju', garnish: 'malo salate za dekoraciju',
        daily: ['sosom od šampinjona', 'birate rižu ili pomfrit'],
        salad: ['malo crvenog luka', 'bijeli sir'], trout: ['1 komad', '2 komada'],
        fries: 'pomfrit', sauce: 'sos za ribu s bijelim lukom', lemon: 'limun',
        cedevita: 'Osvježavajuće instant vitaminsko piće — limun i narandža.',
        sudzukica: 'Tradicionalna bosanska kobasica s roštilja.', kobasica: 'Klasična kobasica s roštilja.',
        sausages: ['2 tradicionalne bosanske sudžukice', '3 tradicionalne bosanske sudžukice'],
        mustard: 'senf', tea: ['brusnica', 'breskva'],
    },
    en: {
        supplier: 'Meat sourced from a halal-certified supplier.',
        charcoal: /charcoal/i, soaked: /soaked flatbreads? \(lepinja\)/i, wings: '6–7',
        veal: '4 veal cutlets', mince: 'minced meat', cheese: 'cheese', mild: 'mild sauce',
        grill: n => [n * 3 + ' cevapi', n + ' pljeskavica ' + (n === 1 ? 'patty' : 'patties'),
            ...['sausage', 'chicken fillet', 'chicken skewer'].map(item => n + ' ' + item + (n === 1 ? '' : 's'))],
        sides: n => [n + (n === 1 ? ' breaded chicken fillet' : ' breaded chicken fillets'),
            n + (n === 1 ? ' soaked flatbread' : ' soaked flatbreads')],
        skewers: ['2 chicken skewers', '3 chicken skewers'], bread: 'lepinja', garnish: 'light salad garnish',
        daily: ['mushroom sauce', 'your choice of rice or fries'],
        salad: ['a little red onion', 'white cheese'], trout: ['1 piece', '2 pieces'],
        fries: 'fries', sauce: 'garlic sauce for fish', lemon: 'lemon',
        cedevita: 'Refreshing instant vitamin drink — lemon and orange.',
        sudzukica: 'A traditional Bosnian-style grilled sausage.', kobasica: 'A classic grilled sausage.',
        sausages: ['2 traditional Bosnian-style sausages', '3 traditional Bosnian-style sausages'],
        mustard: 'mustard', tea: ['Cranberry', 'Peach'],
    },
    tr: {
        supplier: 'Etlerimizi helal sertifikalı bir tedarikçiden temin ediyoruz.',
        charcoal: /kömür/iu, soaked: /[ıI]slatılmış (?:yarım |tam |sıcak )?lepinja/iu, wings: '6–7',
        veal: '4 dana pirzola', mince: 'kıymadan', cheese: 'peynir', mild: 'acısız sos',
        grill: n => [n * 3 + ' köfte', n + ' pljeskavica', n + ' sosis', n + ' tavuk fileto', n + ' tavuk şiş'],
        sides: n => [n + ' pane tavuk fileto', n + ' ıslatılmış lepinja'],
        skewers: ['2 adet', '3 adet'], bread: 'lepinja', garnish: 'garnitür olarak az miktarda salata',
        daily: ['mantarı soslu', 'tercihinize göre pilav veya patates kızartması'],
        salad: ['az miktarda kırmızı soğan', 'beyaz peynir'], trout: ['1 parça', '2 parça'],
        fries: 'patates kızartması', sauce: 'balık için sarımsaklı sos', lemon: 'limon',
        cedevita: 'Limon ve portakallı ferahlatıcı instant vitamin içeceği.',
        sudzukica: 'Boşnak usulü ızgara sucuk.', kobasica: 'Klasik ızgara sosis.',
        sausages: ['2 adet Boşnak usulü sucuk', '3 adet Boşnak usulü sucuk'],
        mustard: 'hardal', tea: ['Turna Yemişli', 'Şeftalili'],
    },
    ar: {
        supplier: 'اللحوم من مورّد حاصل على شهادة حلال.',
        charcoal: /الفحم/u, soaked: /خبز ليبينيا (?:ال)?منقوع/u, wings: '6 إلى 7',
        veal: '4 قطع كستلاتة عجل', mince: 'اللحم المفروم', cheese: 'بالجبن', mild: 'صلصة خفيفة',
        // Arabic expresses single and dual portions through the nouns themselves.
        grill: n => [
            ['3 قطع كباب', 'قرص بليسكافيتسا واحد', 'قطعة نقانق واحدة', 'قطعة فيليه دجاج واحدة', 'سيخ دجاج واحد'],
            ['6 قطع كباب', 'قرصان من البليسكافيتسا', 'قطعتان من النقانق', 'قطعتان من فيليه الدجاج', 'سيخان من الدجاج'],
            ['9 قطع كباب', '3 أقراص بليسكافيتسا', '3 قطع من النقانق', '3 قطع من فيليه الدجاج', '3 أسياخ دجاج'],
        ][n - 1],
        sides: n => [
            ['قطعة فيليه دجاج واحدة مقلية بالبقسماط', 'رغيف واحد'],
            ['قطعتان من فيليه الدجاج المقلي بالبقسماط', 'رغيفان'],
            ['3 قطع من فيليه الدجاج المقلي بالبقسماط', '3 أرغفة'],
        ][n - 1],
        skewers: ['سيخان', 'ثلاثة أسياخ'], bread: 'خبز ليبينيا', garnish: 'قليل من السلطة للتزيين',
        daily: ['صلصة فطر الشامبينيون', 'الأرز أو البطاطس المقلية حسب اختيارك'],
        salad: ['قليل من البصل الأحمر', 'جبن أبيض'], trout: ['قطعة واحدة', 'قطعتان'],
        fries: 'البطاطس المقلية', sauce: 'صلصة الثوم الخاصة بالسمك', lemon: 'الليمون',
        cedevita: 'مشروب فيتامينات فوري منعش — ليمون وبرتقال.',
        sudzukica: 'سجق بوسني تقليدي مشوي.', kobasica: 'نقانق كلاسيكية مشوية.',
        sausages: ['قطعتان من السجق البوسني التقليدي', 'ثلاث قطع من السجق البوسني التقليدي'],
        mustard: 'الخردل', tea: ['التوت البري', 'الخوخ'],
    },
};

const charcoalItems = new Set([
    ...products.filter(p => p.category === 'cevapi' || p.category === 'mijesano').map(p => p.id),
    'pljeskavica', 'punjena-pljeskavica', 'sudzukice-mala', 'sudzukice-velika',
    'file-mali', 'file-veliki', 'raznjici-mali', 'raznjici-veliki', 'batak', 'krila',
]);

function checkSupplierClaims(source, supplier) {
    assert.equal(source.split(supplier).length - 1, 1, 'expected one supplier statement');
    // Only the approved supplier statement may refer to certification.
    assert.doesNotMatch(source.replaceAll(supplier, ''), /h[ae]lal|حلال/iu);
}

for (const [code, f] of Object.entries(facts)) {
    const file = new URL('../assets/js/languages/' + code + '.js', import.meta.url);
    const { items, labels } = await import(file);

    test('confirmed portions, accompaniments and iced teas in ' + code, () => {
        function check(id, ...terms) {
            for (const term of terms) assert.ok(items[id].desc.includes(term), id + ' missing ' + term);
        }
        check('piletina-dnevna', ...f.daily);
        check('sopska', ...f.salad);
        assert.doesNotMatch(items.sopska.desc, /feta|فيتا/iu);
        check('lignje', f.fries, f.sauce);
        for (const i of [0, 1]) {
            check(i ? 'raznjici-veliki' : 'raznjici-mali', f.skewers[i], f.bread, f.garnish);
            check(i ? 'sudzukice-velika' : 'sudzukice-mala', f.sausages[i], f.bread, f.mustard);
            check(i ? 'pastrmka-velika' : 'pastrmka-mala', f.trout[i], f.fries, f.sauce, f.lemon);
            const tea = i ? 'ledeni-caj-breskva' : 'ledeni-caj-brusnica';
            assert.ok(products.some(item => item.id === tea));
            assert.ok(items[tea].name.includes(f.tea[i]));
        }
    });

    test('mixed grill portions and separate breaded fillets in ' + code, () => {
        for (const n of [1, 2, 3]) {
            const id = 'mijesano-' + n;
            const [grill, sides] = items[id].desc.split('. ');
            assert.match(grill, f.charcoal, id);
            assert.doesNotMatch(sides, f.charcoal, id);
            for (const term of f.grill(n)) assert.ok(grill.includes(term), id + ' missing ' + term);
            for (const term of [...f.sides(n), f.fries, f.mild, f.garnish]) {
                assert.ok(sides.includes(term), id + ' missing ' + term);
            }
        }
        if (code === 'en') assert.doesNotMatch(JSON.stringify(items), /breaded\s+chickens\b/i);
    });

    test('charcoal grill, soaked lepinja, wings, cutlets and pljeskavica in ' + code, () => {
        for (const { id } of products) {
            const text = items[id].desc || '';
            assert.equal(f.charcoal.test(text), charcoalItems.has(id), id + ' charcoal');
            if (charcoalItems.has(id) || id === 'lepinja') assert.match(text, f.soaked, id + ' lepinja');
        }
        assert.ok(items['vezir-plata'].desc.includes(f.veal));
        for (const term of [f.wings, f.bread, f.fries]) assert.ok(items.krila.desc.includes(term), 'krila missing ' + term);
        for (const id of ['pljeskavica', 'punjena-pljeskavica']) {
            const { name, desc } = items[id];
            assert.ok(desc.toLocaleLowerCase(code).includes(f.mince), id);
            assert.equal(desc.includes(f.cheese), id === 'punjena-pljeskavica', id);
            if (code === 'tr') assert.doesNotMatch(name + ' ' + desc, /kaşar|dana|sığır|kuzu|karışık/iu);
        }
    });

    test('Cedevita offers only lemon and orange in ' + code, () => {
        assert.equal(items.cedevita.name, code === 'ar' ? 'سيديفيتا' : 'Cedevita');
        assert.equal(items.cedevita.desc, f.cedevita);
    });

    test('Bosnian-style sudžukica and classic kobasica in ' + code, () => {
        assert.equal(items.sudzukica.desc, f.sudzukica);
        assert.equal(items.kobasica.desc, f.kobasica);
        for (const id of ['sudzukica', 'kobasica', 'sudzukice-mala', 'sudzukice-velika']) {
            const { name, desc } = items[id];
            assert.doesNotMatch(name + ' ' + desc, /začinjen|ljut|spic(?:ed|y)|\bhot\b|paprika|baharatlı|acılı|متبّ?ل|حار/iu, id);
        }
    });

    test('supplier statement appears only in the footer in ' + code, () => {
        checkSupplierClaims(readFileSync(file, 'utf8'), f.supplier);
        checkSupplierClaims(labels.aboutText, f.supplier);
        assert.doesNotMatch(JSON.stringify(items), /h[ae]lal|حلال/iu);
        if (code === 'bs') {
            const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
            checkSupplierClaims(html, f.supplier);
            assert.ok(html.includes('<p id="about-text">' + labels.aboutText + '</p>'));
        }
    });
}

test('static rating, proportional star fill, disclaimer and Google Maps destination', () => {
    const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
    const css = readFileSync(new URL('../assets/css/style.css', import.meta.url), 'utf8');
    const section = html.match(/<section class="rating-section">([\s\S]*?)<\/section>/)[1];
    assert.match(section, /class="rating-fill"[^>]*>★★★★★<\/span>\s*<strong>4\.3\s*\/\s*5<\/strong>/);
    assert.match(css, /\.rating-fill\s*\{[^}]*linear-gradient\([^;]*86%[^;]*86%\)/);
    assert.match(section, /id="rating-note"/);
    const maps = section.match(/<a href="([^"]+)"[^>]+id="btn-google"/)[1];
    assert.equal(maps, 'https://www.google.com/maps/place/%C4%86evabd%C5%BEinica+Vezir/@44.8205925,15.8636139,16z/data=!4m8!3m7!1s0x476141838ee9f437:0xccebc1381cb7003b!8m2!3d44.8195497!4d15.863024!9m1!1b1!16s%2Fg%2F11q_2xkb_2?entry=ttu&g_ep=EgoyMDI2MTAxMy4wIKXMDSoASAFQAw%3D%3D');
});
