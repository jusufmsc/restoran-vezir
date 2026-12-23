const bar = document.getElementById('list-bar');
const dialog = document.getElementById('list-modal');
const lines = document.getElementById('list-lines');
const quantities = new Map();
const catalog = new Map();
const itemKeys = new WeakMap();
let labels;
let money;
let numbers;

// Store integer hundredths of a mark, without rounding through floating point.
export function parsePrice(price) {
    const match = /^(\d+)(?:[.,](\d{1,2}))?\s*(?:KM|BAM)?$/i.exec(String(price).trim());
    if (!match) return null;
    const cents = Number(match[1] + (match[2] || '').padEnd(2, '0'));
    return Number.isSafeInteger(cents) ? cents : null;
}

export function localizeList(code, menu, translations) {
    labels = translations;
    money = new Intl.NumberFormat(code, { style: 'currency', currency: 'BAM' });
    numbers = new Intl.NumberFormat(code);
    catalog.clear();
    // All four menus share category, group and item order. Search never changes these keys.
    for (const [category, groups] of Object.entries(menu.items)) {
        groups.forEach((group, groupIndex) => {
            group.items.forEach((item, index) => {
                const cents = parsePrice(item.price);
                if (cents === null) return;
                const key = [category, groupIndex, index].join(':');
                itemKeys.set(item, key);
                catalog.set(key, { name: item.name, cents });
            });
        });
    }
    lines.replaceChildren();
    for (const key of quantities.keys()) {
        if (catalog.has(key)) appendLine(key);
        else quantities.delete(key);
    }
    updateTotals();
}

function control(symbol, label, action) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = symbol;
    button.setAttribute('aria-label', label);
    button.addEventListener('click', action);
    return button;
}

export function createAddButton(item) {
    const key = itemKeys.get(item);
    if (!key) return null;
    const button = control('+', labels.addItem + ' · ' + item.name, event => {
        event.stopPropagation();
        changeQuantity(key, 1);
    });
    button.className = 'add-item';
    button.addEventListener('keydown', event => event.stopPropagation());
    return button;
}

function changeQuantity(key, delta) {
    const quantity = (quantities.get(key) || 0) + delta;
    if (quantity <= 0) {
        quantities.delete(key);
        const line = document.getElementById('line-' + key);
        if (line.contains(document.activeElement)) document.getElementById('list-close').focus();
        line.remove();
    } else {
        if (!quantities.has(key)) appendLine(key);
        quantities.set(key, quantity);
    }
    updateTotals();
}

function appendLine(key) {
    const { name } = catalog.get(key);
    const line = document.createElement('div');
    line.id = 'line-' + key;
    line.className = 'list-line';
    const title = document.createElement('strong');
    title.textContent = name;
    const subtotal = document.createElement('bdi');
    const controls = document.createElement('div');
    controls.className = 'list-controls';
    controls.append(
        control('−', labels.decrease + ' · ' + name, () => changeQuantity(key, -1)),
        document.createElement('bdi'),
        control('+', labels.increase + ' · ' + name, () => changeQuantity(key, 1))
    );
    const remove = control(labels.removeItem, labels.removeItem + ' · ' + name,
        () => changeQuantity(key, -quantities.get(key)));
    line.append(title, subtotal, controls, remove);
    lines.append(line);
}

function updateTotals() {
    let count = 0;
    let total = 0;
    for (const [key, quantity] of quantities) {
        const subtotal = catalog.get(key).cents * quantity;
        count += quantity;
        total += subtotal;
        const line = document.getElementById('line-' + key);
        line.querySelector('bdi').textContent = money.format(subtotal / 100);
        line.querySelector('.list-controls bdi').textContent = numbers.format(quantity);
    }
    const formatted = money.format(total / 100);
    document.getElementById('list-total').textContent = formatted;
    document.getElementById('bar-total').textContent = formatted;
    document.getElementById('list-count').textContent = '(' + numbers.format(count) + ')';
    bar.hidden = count === 0;
    if (!count && dialog.open) history.back();
}

document.getElementById('list-clear').addEventListener('click', () => {
    quantities.clear();
    lines.replaceChildren();
    updateTotals();
});
