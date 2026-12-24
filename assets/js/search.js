import { products } from './data/catalog.js';

const synonyms = {
    govedja: ['goveda supa', 'goveđa juha', 'beef soup'],
    'coca-cola': ['coke', 'cocacola'],
    'coca-cola-zero': ['coke zero', 'cocacola zero'],
    pomfrit: ['pommes frites', 'chips', 'prženi krompir'],
    'palacinke-nutella': ['palačinke', 'crepes'],
    ajran: ['ayran', 'slani jogurt'],
    sudzukica: ['sudžuk', 'sujuk'],
    'vezir-burger': ['hamburger', 'cheeseburger'],
};

export function normalizeSearch(value = '') {
    return value.toLowerCase().normalize('NFKD')
        .replace(/[\p{M}\u0640]+/gu, '')
        .replace(/đ/g, 'dj').replace(/ı/g, 'i')
        .replace(/ى/g, 'ي').replace(/ة/g, 'ه')
        .replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

export function createSearchIndex() {
    const indexed = new Set();
    // Spaces mark word boundaries. A newline prevents a match across unrelated fields.
    const pack = fields => ' ' + fields.join(' \n ') + ' ';
    const records = new Map(products.map(({ id }) => [
        id, pack((synonyms[id] || []).map(normalizeSearch)),
    ]));
    const groups = new Map();

    function addLanguage({ code, menu }) {
        if (indexed.has(code)) return;
        for (const [category, sections] of Object.entries(menu.items)) {
            const title = normalizeSearch(menu.categories[category]);
            for (const section of sections) {
                const subtitle = normalizeSearch(section.subcategory);
                for (const item of section.items) {
                    const fields = [normalizeSearch(item.name), normalizeSearch(item.desc), title, subtitle];
                    records.set(item.id, records.get(item.id) + '\n' + pack(fields));
                    for (const heading of [title, subtitle]) {
                        if (!groups.has(heading)) groups.set(heading, new Set());
                        groups.get(heading).add(item.id);
                    }
                }
            }
        }
        indexed.add(code);
    }

    // null means browse the complete menu, including its accordions.
    function find(query) {
        const term = normalizeSearch(query);
        if (!term) return null;
        if (groups.has(term)) return [...groups.get(term)];

        // Prefer whole words (e.g. Schweppes over the prefix of Shopska in Arabic).
        const whole = [];
        const prefixes = [];
        const partial = [];
        const prefix = ' ' + term;
        for (const [id, text] of records) {
            if (!text.includes(term)) continue;
            partial.push(id);
            if (!text.includes(prefix)) continue;
            prefixes.push(id);
            if (text.includes(prefix + ' ')) whole.push(id);
        }
        // A short query may be a standalone article in another language.
        if (term.length >= 3 && whole.length) return whole;
        return prefixes.length ? prefixes : partial;
    }

    return { addLanguage, find };
}
