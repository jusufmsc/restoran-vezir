import test from 'node:test';
import assert from 'node:assert/strict';
import { createEstimate, validateSavedItems } from '../assets/js/estimate/state.js';
import { loadEstimate, saveEstimate } from '../assets/js/estimate/storage.js';
import { products } from '../assets/js/data/catalog.js';

test('add, set and remove update count and integer totals, including free ketchup', () => {
    const list = createEstimate();
    list.add('kecap');
    assert.equal(list.count, 1);
    assert.equal(list.totalFeninga, 0);
    list.add('kajmak');
    list.set('kajmak', 3);
    assert.equal(list.count, 4);
    assert.equal(list.totalFeninga, 750);
    assert.equal(list.add('unknown'), false);
    assert.equal(list.set('kajmak', -1), false);
    assert.equal(list.set('kajmak', 1.5), false);
    list.remove('kajmak');
    assert.equal(list.count, 1);
    assert.equal(list.totalFeninga, 0);
    list.undo();
    assert.equal(list.totalFeninga, 750);
});

test('a second clear cannot replace the snapshot, and undo keeps later additions', () => {
    const list = createEstimate({ jogurt: 2, kecap: 1 });
    assert.equal(list.clear(), true);
    assert.equal(list.clear(), false);
    list.add('ajran');
    list.add('jogurt');
    assert.equal(list.undo(), true);
    assert.equal(list.undo(), false);
    assert.deepEqual([...list.entries()], [['jogurt', 3], ['kecap', 1], ['ajran', 1]]);
    assert.equal(list.count, 5);
    assert.equal(list.totalFeninga, 800);
});

test('undo restores the removed row in order without reverting other edits', () => {
    const list = createEstimate({ ajran: 2, kajmak: 1, jogurt: 1 });
    list.set('kajmak', 0);
    list.set('ajran', 1);
    list.add('kecap');
    list.undo();
    assert.deepEqual([...list.entries()], [['ajran', 1], ['kajmak', 1], ['jogurt', 1], ['kecap', 1]]);
    assert.equal(list.totalFeninga, 650);
    list.clear();
    list.discardUndo();
    assert.equal(list.undo(), false);
    assert.equal(list.size, 0);
});

test('invalid stored items are dropped, without coercion or overflow', () => {
    const saved = { unknown: 1, kajmak: -1, jogurt: '3', ajran: 1.5, senf: 0,
        lepinja: true, pomfrit: Number.MAX_SAFE_INTEGER, kecap: 2 };
    assert.deepEqual([...validateSavedItems(saved)], [['kecap', 2]]);
    for (const value of [null, [], 'text', 1]) assert.equal(createEstimate(value).size, 0);
});

test('session storage round-trip, malformed JSON, quota and blocked reads', t => {
    const original = Object.getOwnPropertyDescriptor(globalThis, 'sessionStorage');
    t.after(() => {
        if (original) Object.defineProperty(globalThis, 'sessionStorage', original);
        else delete globalThis.sessionStorage;
    });
    let data = '{invalid';
    const storage = {
        getItem: () => data,
        setItem: (_, value) => { data = value; },
    };
    Object.defineProperty(globalThis, 'sessionStorage', { configurable: true, value: storage });
    assert.equal(loadEstimate().size, 0);
    const list = createEstimate();
    for (const product of products) list.add(product.id);
    saveEstimate(list);
    assert.deepEqual(JSON.parse(data), Object.fromEntries(list.entries()));
    const restored = loadEstimate();
    assert.equal(restored.count, 81);
    assert.equal(restored.totalFeninga, 55500);
    storage.setItem = () => { throw new Error('quota'); };
    saveEstimate(restored);
    Object.defineProperty(globalThis, 'sessionStorage', {
        configurable: true,
        get() { throw new Error('blocked'); },
    });
    assert.equal(loadEstimate().size, 0);
    saveEstimate(restored);
    assert.equal(restored.count, 81);
});
