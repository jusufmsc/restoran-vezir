import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { products } from '../assets/js/data/catalog.js';

// Check the confirmed serving details directly in each translation, before fallback.
const facts = {
    bs: {
        skewers: ['2 pileća ražnjića', '3 pileća ražnjića'], bread: 'lepinju', garnish: 'malo salate za dekoraciju',
        daily: ['sosom od šampinjona', 'birate rižu ili pomfrit'],
        salad: ['malo crvenog luka', 'bijeli sir'], trout: ['1 komad', '2 komada'],
        fries: 'pomfrit', sauce: 'sos za ribu s bijelim lukom', lemon: 'limun',
        sausages: ['2 začinjene', '3 začinjene'], mustard: 'senf', tea: ['brusnica', 'breskva'],
    },
    en: {
        skewers: ['2 grilled chicken skewers', '3 grilled chicken skewers'], bread: 'lepinja', garnish: 'light salad garnish',
        daily: ['mushroom sauce', 'your choice of rice or fries'],
        salad: ['a little red onion', 'white cheese'], trout: ['1 piece', '2 pieces'],
        fries: 'fries', sauce: 'garlic sauce for fish', lemon: 'lemon',
        sausages: ['2 spiced', '3 spiced'], mustard: 'mustard', tea: ['Cranberry', 'Peach'],
    },
    tr: {
        skewers: ['2 adet', '3 adet'], bread: 'lepinja', garnish: 'garnitür olarak az miktarda salata',
        daily: ['mantarı soslu', 'tercihinize göre pilav veya patates kızartması'],
        salad: ['az miktarda kırmızı soğan', 'beyaz peynir'], trout: ['1 parça', '2 parça'],
        fries: 'patates kızartması', sauce: 'balık için sarımsaklı sos', lemon: 'limon',
        sausages: ['2 adet', '3 adet'], mustard: 'hardal', tea: ['Turna Yemişli', 'Şeftalili'],
    },
    ar: {
        skewers: ['سيخان', 'ثلاثة أسياخ'], bread: 'خبز ليبينيا', garnish: 'قليل من السلطة للتزيين',
        daily: ['صلصة فطر الشامبينيون', 'الأرز أو البطاطس المقلية حسب اختيارك'],
        salad: ['قليل من البصل الأحمر', 'جبن أبيض'], trout: ['قطعة واحدة', 'قطعتان'],
        fries: 'البطاطس المقلية', sauce: 'صلصة الثوم الخاصة بالسمك', lemon: 'الليمون',
        sausages: ['قطعتان', 'ثلاث قطع'], mustard: 'الخردل', tea: ['التوت البري', 'الخوخ'],
    },
};

for (const [code, f] of Object.entries(facts)) {
    test('confirmed portions, accompaniments and iced teas in ' + code, async () => {
        const { items } = await import('../assets/js/languages/' + code + '.js');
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
