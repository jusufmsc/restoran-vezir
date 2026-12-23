const title = document.getElementById('active-category-name');
const list = document.getElementById('items-container');

function appendItem(parent, item, label, open, categoryName) {
    const row = document.createElement('div');
    row.className = 'menu-item';
    row.innerHTML = '<div class="item-left"><h4></h4></div><span class="price"></span>';
    const left = row.firstElementChild;
    left.querySelector('h4').textContent = item.name;
    row.querySelector('.price').textContent = item.price;
    if (categoryName) {
        const small = document.createElement('small');
        small.textContent = categoryName;
        left.prepend(small);
    }
    if (item.desc) {
        const button = document.createElement('button');
        button.className = 'learn-more-link';
        button.textContent = label;
        button.addEventListener('click', open);
        left.append(button);
    }
    parent.append(row);
}

function appendAccordion(name) {
    const button = document.createElement('button');
    button.className = 'accordion-btn';
    button.innerHTML = '<span></span><span>▼</span>';
    button.firstElementChild.textContent = name;
    const content = document.createElement('div');
    content.className = 'accordion-content';
    content.style.display = 'none';
    button.setAttribute('aria-expanded', 'false');
    button.addEventListener('click', () => {
        const expand = content.style.display === 'none';
        content.style.display = expand ? 'block' : 'none';
        button.lastElementChild.textContent = expand ? '▲' : '▼';
        button.setAttribute('aria-expanded', String(expand));
    });
    list.append(button, content);
    return content;
}

export function renderMenu({ menu, labels }, category, query, open) {
    const term = query.trim().toLowerCase();
    title.textContent = term ? labels.results + ': "' + query + '"' : menu.categories[category];
    list.textContent = '';
    const keys = term ? Object.keys(menu.items) : [category];
    for (const key of keys) {
        const groups = menu.items[key];
        for (const group of groups) {
            const parent = !term && groups.length > 1 ? appendAccordion(group.subcategory) : list;
            for (const item of group.items) {
                if (term && ![item.name, item.desc].some(value => value?.toLowerCase().includes(term))) continue;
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
}
