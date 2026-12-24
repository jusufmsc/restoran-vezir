import test from 'node:test';
import assert from 'node:assert/strict';
import { formatPrice, formatExchangeRate, preferredCurrency, rememberCurrency } from '../assets/js/data/price.js';
import { createEstimate } from '../assets/js/estimate/state.js';
import { products } from '../assets/js/data/catalog.js';
import { labels } from '../assets/js/languages/en.js';

test('1 EUR equals 193 feninga, with cent rounding on both sides of the rate', () => {
    for (const [amount, price] of [
        [1, '0.01'], [2, '0.01'], [3, '0.02'], [192, '0.99'],
        [193, '1.00'], [194, '1.01'], [386, '2.00'], [55500, '287.56'],
    ]) {
        assert.equal(formatPrice(amount, 'en', labels, 'EUR'), price + '\u00a0€');
    }
    assert.equal(formatPrice(193, 'en', labels), '1.93\u00a0KM');
    assert.equal(formatExchangeRate('bs'), '1 € = 1,93 KM');
    assert.equal(formatExchangeRate('en'), '1 € = 1.93 KM');
});

test('estimate converts the combined KM total once and preserves the original list', () => {
    const list = createEstimate({ jogurt: 1, ajran: 1, kecap: 1 });
    // Each paid item displays as €1.04. Adding those rounded lines would give €2.08.
    for (const id of ['jogurt', 'ajran']) {
        const item = products.find(p => p.id === id);
        assert.equal(formatPrice(item.priceFeninga, 'en', labels, 'EUR'), '1.04\u00a0€');
    }
    assert.equal(formatPrice(list.totalFeninga, 'en', labels, 'EUR'), '2.07\u00a0€');
    assert.equal(formatPrice(list.totalFeninga, 'en', labels, 'KM'), '4.00\u00a0KM');
    assert.equal(list.totalFeninga, 400);
    assert.equal(list.count, 3);
});

test('currency labels, free items and two decimal places work in all four languages', async () => {
    for (const lang of ['bs', 'en', 'tr', 'ar']) {
        const { labels: t } = await import('../assets/js/languages/' + lang + '.js');
        for (const key of ['currency', 'currencyKM', 'currencyEUR', 'estimateReminder', 'roundingNote']) {
            assert.ok(t[key]?.trim(), lang + '.' + key);
        }
        for (const code of ['EUR', 'KM']) assert.equal(formatPrice(0, lang, t, code), t.free);
        const numbers = new Intl.NumberFormat(lang, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        assert.equal(formatPrice(250, lang, t, 'EUR'), numbers.format(1.30) + '\u00a0€');
        assert.equal(formatPrice(250, lang, t), numbers.format(2.50) + '\u00a0KM');
    }
});

test('currency preferences persist, default to KM and tolerate blocked storage', t => {
    const original = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
    t.after(() => {
        if (original) Object.defineProperty(globalThis, 'localStorage', original);
        else delete globalThis.localStorage;
    });
    const data = new Map();
    const storage = { getItem: key => data.get(key), setItem: (key, value) => data.set(key, value) };
    Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: storage });
    assert.equal(preferredCurrency(), 'KM');
    rememberCurrency('EUR');
    assert.equal(preferredCurrency(), 'EUR');
    rememberCurrency('KM');
    assert.equal(preferredCurrency(), 'KM');
    data.set('vezir.currency', 'USD');
    assert.equal(preferredCurrency(), 'KM');

    const blocked = () => { throw Error('storage blocked'); };
    storage.setItem = storage.getItem = blocked;
    assert.equal(preferredCurrency(), 'KM');
    assert.doesNotThrow(() => rememberCurrency('EUR'));
    Object.defineProperty(globalThis, 'localStorage', { configurable: true, get: blocked });
    assert.equal(preferredCurrency(), 'KM');
    assert.doesNotThrow(() => rememberCurrency('EUR'));
});
