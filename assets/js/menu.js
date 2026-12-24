import { setPhoto } from './photo.js';
import { createSearchIndex } from './search.js';
import { categories } from './data/catalog.js';
import { formatPrice } from './data/price.js';
import { createAddButton } from './estimate.js';

const title = document.getElementById('active-category-name');
const list = document.getElementById('items-container');

// Seed defaults once so an explicitly closed first group stays closed.
const openGroups = new Set(Object.values(categories).map(keys => keys[0]));

export const searchIndex = createSearchIndex();
let lastRender;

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
        photo.width = photo.height = 56;
        setPhoto(photo, item.img, '56px', 600);
        row.prepend(photo);
    }
    if (categoryName) {
        const small = document.createElement('small');
        small.textContent = categoryName;
        left.prepend(small);
    }
    if (item.desc) {
        row.type = 'button';
        row.id = 'dish-' + item.id;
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
    button.type = 'button';
    button.id = 'accordion-' + key;
    button.innerHTML = '<span></span><span aria-hidden="true">▼</span>';
    button.firstElementChild.textContent = name;
    const content = document.createElement('div');
    content.className = 'accordion-content';
    content.id = 'panel-' + key;
    button.setAttribute('aria-controls', content.id);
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
    const ids = searchIndex.find(query);
    title.hidden = !ids;
    title.textContent = ids ? labels.results + ': "' + query + '"' : menu.categories[category];

    // Details replace the list contents, so a matching ID sequence alone isn't enough.
    const signature = ids ? ids.join(',') : null;
    const reuse = lastRender?.language === language && lastRender.signature === signature
        && lastRender.first === list.firstElementChild;
    if (!reuse) {
        list.replaceChildren();
        if (ids) {
            for (const id of ids) {
                const item = menu.byId.get(id);
                appendItem(list, item, language, () => open(item), menu.categories[item.category]);
            }
            if (!ids.length) {
                const message = document.createElement('p');
                message.className = 'no-results';
                list.append(message);
            }
        } else {
            renderCategories(language, open);
        }
        lastRender = { language, signature, first: list.firstElementChild };
    }
    if (ids?.length === 0) list.firstElementChild.textContent = labels.empty + ' "' + query + '".';
    return ids?.length ?? menu.byId.size;
}

function renderCategories(language, open) {
    const { menu } = language;
    for (const [key, groups] of Object.entries(menu.items)) {
        const section = document.createElement('section');
        section.className = 'menu-category';
        section.dataset.category = key;
        const heading = document.createElement('h3');
        heading.className = 'active-category-title';
        heading.textContent = menu.categories[key];
        section.append(heading);
        for (const group of groups) {
            const parent = groups.length > 1
                ? appendAccordion(section, group.subcategory, group.subcategoryKey) : section;
            for (const item of group.items) appendItem(parent, item, language, () => open(item));
        }
        list.append(section);
    }
}
