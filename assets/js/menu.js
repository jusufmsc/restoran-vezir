import { categories } from './data/catalog.js';
import { formatPrice } from './data/price.js';
import { createAddButton } from './estimate.js';

const title = document.getElementById('active-category-name');
const list = document.getElementById('items-container');

// Seed defaults once so an explicitly closed first group stays closed.
const openGroups = new Set(Object.values(categories).map(keys => keys[0]));

function normalize(value = '') {
    return value.toLowerCase().normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'dj').replace(/ı/g, 'i');
}

function appendItem(parent, item, { code, labels }, open, categoryName) {
    const row = document.createElement(item.desc ? 'button' : 'div');
    row.className = 'menu-item';
    row.innerHTML = '<span class="item-left"><span class="item-name"></span></span><span class="price"></span>';
    const left = row.firstElementChild;
    left.querySelector('.item-name').textContent = item.name;
    row.querySelector('.price').textContent = formatPrice(item.priceFeninga, code, labels);
    if (item.img) {
        const photo = document.createElement('img');
        photo.className = 'item-thumbnail';
        photo.alt = '';
        photo.loading = 'lazy';
        photo.addEventListener('error', () => photo.remove(), { once: true });
        photo.src = item.img;
        row.prepend(photo);
    }
    if (categoryName) {
        const small = document.createElement('small');
        small.textContent = categoryName;
        left.prepend(small);
    }
    if (item.desc) {
        row.type = 'button';
        row.addEventListener('click', open);
        const hint = document.createElement('span');
        hint.className = 'learn-more-link';
        hint.textContent = labels.learnMore;
        left.append(hint);
    }
    const line = document.createElement('div');
    line.className = 'menu-line';
    line.append(row);
    line.append(createAddButton(item));
    parent.append(line);
}

function appendAccordion(section, name, key) {
    const button = document.createElement('button');
    button.className = 'accordion-btn';
    button.innerHTML = '<span></span><span>▼</span>';
    button.firstElementChild.textContent = name;
    const content = document.createElement('div');
    content.className = 'accordion-content';
    function setExpanded(value) {
        content.hidden = !value;
        button.lastElementChild.textContent = value ? '▲' : '▼';
        button.setAttribute('aria-expanded', String(value));
    }
    setExpanded(openGroups.has(key));
    button.addEventListener('click', () => {
        if (content.hidden) openGroups.add(key);
        else openGroups.delete(key);
        setExpanded(content.hidden);
    });
    section.append(button, content);
    return content;
}

export function renderMenu(language, category, query, open) {
    const { menu, labels } = language;
    const term = normalize(query.trim());
    let count = 0;
    title.hidden = !term;
    title.textContent = term ? labels.results + ': "' + query + '"' : menu.categories[category];
    list.textContent = '';
    for (const key of Object.keys(menu.items)) {
        const section = term ? list : document.createElement('section');
        if (!term) {
            section.className = 'menu-category';
            section.dataset.category = key;
            const heading = document.createElement('h3');
            heading.className = 'active-category-title';
            heading.textContent = menu.categories[key];
            section.append(heading);
            list.append(section);
        }
        const groups = menu.items[key];
        // Portion names like "Petica" rely on the category name "Ćevapi".
        const categoryMatch = term && normalize(menu.categories[key]) === term;
        for (const group of groups) {
            const parent = !term && groups.length > 1 ? appendAccordion(section, group.subcategory, group.subcategoryKey) : section;
            for (const item of group.items) {
                if (term && !categoryMatch && !normalize(item.name).includes(term) && !normalize(item.desc).includes(term)) continue;
                count++;
                appendItem(parent, item, language, () => open(item), term && menu.categories[key]);
            }
        }
    }
    if (!list.childElementCount) {
        const message = document.createElement('p');
        message.className = 'no-results';
        message.textContent = term ? labels.empty + ' "' + query + '".' : '...';
        list.append(message);
    }
    return count;
}
