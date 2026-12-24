import { products } from '../data/catalog.js';

const prices = new Map(products.map(item => [item.id, item.priceFeninga]));

export function validateSavedItems(saved) {
    const valid = new Map();
    if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return valid;
    let count = 0;
    let total = 0;
    for (const [id, qty] of Object.entries(saved)) {
        if (!prices.has(id) || !Number.isSafeInteger(qty) || qty <= 0) continue;
        const subtotal = prices.get(id) * qty;
        if (!Number.isSafeInteger(count + qty) || !Number.isSafeInteger(total + subtotal)) continue;
        valid.set(id, qty);
        count += qty;
        total += subtotal;
    }
    return valid;
}

export function createEstimate(saved) {
    let quantities = validateSavedItems(saved);
    let count = 0;
    let totalFeninga = 0;
    let snapshot = null;

    for (const [id, qty] of quantities) {
        count += qty;
        totalFeninga += prices.get(id) * qty;
    }

    function quantity(id) {
        return quantities.get(id) ?? 0;
    }

    function set(id, qty) {
        if (!prices.has(id) || !Number.isSafeInteger(qty) || qty < 0) return false;
        const delta = qty - quantity(id);
        const nextTotal = totalFeninga + prices.get(id) * delta;
        if (!delta || !Number.isSafeInteger(count + delta) || !Number.isSafeInteger(nextTotal)) return false;
        if (qty === 0) {
            snapshot = { id, before: new Map(quantities) };
            quantities.delete(id);
        } else {
            quantities.set(id, qty);
        }
        count += delta;
        totalFeninga = nextTotal;
        return true;
    }

    function clear() {
        if (!quantities.size) return false;
        snapshot = { id: null, before: quantities };
        quantities = new Map();
        count = totalFeninga = 0;
        return true;
    }

    function undo() {
        if (!snapshot) return false;
        // Restore only what was removed. Keep edits and additions made during Undo.
        const { id, before } = snapshot;
        const restored = new Map();
        let nextCount = count;
        let nextTotal = totalFeninga;
        for (const [key, amount] of before) {
            const removed = id === null || key === id ? amount : 0;
            restored.set(key, quantity(key) + removed);
            nextCount += removed;
            nextTotal += removed * prices.get(key);
        }
        if (!Number.isSafeInteger(nextCount) || !Number.isSafeInteger(nextTotal)) return false;
        for (const [key, qty] of quantities) {
            if (!restored.has(key)) restored.set(key, qty);
        }
        quantities = restored;
        count = nextCount;
        totalFeninga = nextTotal;
        snapshot = null;
        return true;
    }

    return {
        // undefined = no Undo, null = cleared list, string = removed item.
        get removedId() { return snapshot?.id; },
        get size() { return quantities.size; },
        get count() { return count; },
        get totalFeninga() { return totalFeninga; },
        entries: () => quantities.entries(),
        quantity,
        add: id => set(id, quantity(id) + 1),
        remove: id => set(id, 0),
        set,
        clear,
        undo,
        discardUndo() { snapshot = null; },
    };
}
