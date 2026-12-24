import test from 'node:test';
import assert from 'node:assert/strict';
import { createSearchIndex, normalizeSearch } from '../assets/js/search.js';
import { loadLanguage } from '../assets/js/languages/index.js';
import { products } from '../assets/js/data/catalog.js';

const languages = await Promise.all(['bs', 'en', 'tr', 'ar'].map(loadLanguage));
const index = createSearchIndex();
for (const language of languages) index.addLanguage(language);

test('Latin, Turkish and Arabic spelling variants normalize consistently', () => {
    assert.equal(normalizeSearch('ČĆŠŽĐ ÇĞıİÖŞÜ'), 'ccszdj cgiiosu');
    assert.equal(normalizeSearch('أ إ آ ا ى ي ة ه'), 'ا ا ا ا ي ي ه ه');
    assert.equal(normalizeSearch(' شـــوِبْس '), 'شوبس');
    assert.equal(normalizeSearch('  Coca---Cola  '), 'coca cola');
    assert.equal(index.find('  '), null);
    assert.deepEqual(index.find('x'.repeat(80)), []);
});

test('synonyms, punctuation and translated headings return catalog IDs', () => {
    for (const query of ['goveda', 'goveđa', 'govedja', 'beef soup']) {
        assert.deepEqual(index.find(query), ['govedja']);
    }
    for (const query of ['coca cola', 'Coca-Cola', 'coke', 'coca   cola']) {
        assert.deepEqual(index.find(query), ['coca-cola', 'coca-cola-zero']);
    }
    const hot = products.filter(p => p.subcategoryKey === 'topli').map(p => p.id);
    for (const query of ['topli napitci', 'hot beverages', 'sicak icecekler', 'مشروبات ساخنة']) {
        assert.deepEqual(index.find(query), hot);
    }
    assert.deepEqual(index.find('ايفار'), ['ajvar']);
    assert.deepEqual(index.find('شوبس'), ['schweppes-tangerina', 'schweppes-bitter-lemon', 'schweppes-tonic']);
    assert.ok(index.find('tavuk sis').includes('raznjici-mali'));
    assert.ok(index.find('bamije').includes('begova'));
});

test('the same cevapi query resolves six translated portions across BS, EN, TR and AR', () => {
    const incremental = createSearchIndex();
    const expected = products.filter(p => p.category === 'cevapi').map(p => p.id);
    assert.equal(expected.length, 6);
    const names = [];
    for (const language of languages) {
        incremental.addLanguage(language);
        const ids = incremental.find('cevapi');
        assert.deepEqual(ids, expected);
        assert.deepEqual(index.find('cevapi'), expected);
        names.push(language.menu.byId.get(ids[0]).name);
    }
    assert.equal(new Set(names).size, 4);
});
