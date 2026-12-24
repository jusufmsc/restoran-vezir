import { categories, products } from './catalog.js';
import * as bs from '../languages/bs.js';

export function buildMenu(translations = bs) {
    const menu = { categories: {}, items: {}, byId: new Map() };
    const groups = new Map();
    for (const [category, keys] of Object.entries(categories)) {
        menu.categories[category] = translations.categories?.[category] || bs.categories[category];
        menu.items[category] = keys.map(key => {
            const subcategory = translations.subcategories?.[key] || bs.subcategories[key];
            const group = { subcategoryKey: key, subcategory, items: [] };
            groups.set(key, group);
            return group;
        });
    }
    for (const product of products) {
        const text = translations.items?.[product.id];
        const fallback = bs.items[product.id];
        const item = {
            ...product,
            name: text?.name || fallback.name,
            desc: text?.desc || fallback.desc,
        };
        menu.byId.set(item.id, item);
        groups.get(item.subcategoryKey).items.push(item);
    }
    return menu;
}
