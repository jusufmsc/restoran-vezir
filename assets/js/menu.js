import { createAddButton } from './estimate.js';

const title = document.getElementById('active-category-name');
const list = document.getElementById('items-container');

function normalize(value = '') {
    return value.toLowerCase().normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'dj').replace(/ı/g, 'i');
}

function appendItem(parent, item, label, open, categoryName) {
    const row = document.createElement(item.desc ? 'button' : 'div');
    row.className = 'menu-item';
    row.innerHTML = '<span class="item-left"><span class="item-name"></span></span><span class="price"></span>';
    const left = row.firstElementChild;
    left.querySelector('.item-name').textContent = item.name;
    row.querySelector('.price').textContent = item.price;
    if (item.img && item.img !== './assets/images/logo.webp') {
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
        hint.textContent = label;
        left.append(hint);
    }
    const line = document.createElement('div');
    line.className = 'menu-line';
    line.append(row);
    const add = createAddButton(item);
    if (add) line.append(add);
    parent.append(line);
}

function appendAccordion(section, name, expanded) {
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
    setExpanded(expanded);
    button.addEventListener('click', () => setExpanded(content.hidden));
    section.append(button, content);
    return content;
}

export function renderMenu({ menu, labels }, category, query, open) {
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
        for (const [index, group] of groups.entries()) {
            const parent = !term && groups.length > 1 ? appendAccordion(section, group.subcategory, index === 0) : section;
            for (const item of group.items) {
                if (term && !categoryMatch && !normalize(item.name).includes(term) && !normalize(item.desc).includes(term)) continue;
                count++;
                appendItem(parent, item, labels.learnMore, () => open(item, key), term && menu.categories[key]);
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
