const bar = document.getElementById('list-bar');
const dialog = document.getElementById('list-modal');
const lines = document.getElementById('list-lines');
const quantities = new Map();
const catalog = new Map();
const itemKeys = new WeakMap();
// Recommendation keys refer to the same portions as the first prilozi group.
const sideIndexes = {
    jogurt: 0, kajmak: 2, ajvar: 3, sudzukica_komad: 5,
    kobasica_komad: 6, lepinja: 7, senf: 10,
};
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
    for (const [side, index] of Object.entries(sideIndexes)) {
        const item = menu.sideDetails?.[side];
        const key = 'prilozi:0:' + index;
        if (item && catalog.get(key)?.cents === parsePrice(item.price)) itemKeys.set(item, key);
    }
    refreshUndoText();
    rebuildLines();
}

function rebuildLines() {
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

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const badge = document.getElementById('list-count');
const basketIcon = document.getElementById('basket-icon');
const flights = new Set();
let trueCount = 0;
let frame;

function displayCount(pop = false) {
    badge.textContent = '(' + numbers.format(trueCount - flights.size) + ')';
    if (!pop) return;
    for (const target of [basketIcon, badge]) {
        target.getAnimations().forEach(animation => animation.cancel());
        if (reducedMotion.matches) {
            target.animate([{ opacity: 0.65 }, { opacity: 1 }], 140);
        } else {
            target.animate([
                { transform: 'scale(1)', easing: 'ease-out' },
                { transform: 'scale(1.28)', offset: 0.35, easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)' },
                { transform: 'scale(1)' },
            ], 280);
        }
    }
}

function center(element) {
    const rect = element.getBoundingClientRect();
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
}

function removeFlight(flight) {
    flight.dot.remove();
    flights.delete(flight);
}

function animateFlights(now) {
    frame = null;
    if (!flights.size) return;
    // Track the sticky target through scrolling, resizing and direction changes.
    const end = center(badge);
    const host = dialog.open ? dialog : document.body;
    for (const flight of flights) {
        const { dot, start, started, lift } = flight;
        const progress = Math.max(0, (now - started) / 600);
        if (progress >= 1 || reducedMotion.matches) {
            removeFlight(flight);
            displayCount(true);
            continue;
        }
        if (dot.parentNode !== host) host.append(dot);
        const t = progress * progress * (3 - 2 * progress);
        const x = start.x + (end.x - start.x) * t;
        const y = start.y + (end.y - start.y) * t - 4 * lift * t * (1 - t);
        dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${1 - 0.55 * t})`;
    }
    if (flights.size) frame = requestAnimationFrame(animateFlights);
}

function addToList(key, button) {
    if (reducedMotion.matches) {
        changeQuantity(key, 1);
        displayCount(true);
        return;
    }
    const start = center(button);
    const dot = document.createElement('span');
    dot.className = 'basket-dot';
    dot.setAttribute('aria-hidden', 'true');
    dot.style.transform = `translate3d(${start.x}px, ${start.y}px, 0) translate(-50%, -50%)`;
    (dialog.open ? dialog : document.body).append(dot);
    const flight = { key, dot, start, started: performance.now() };
    // Reserve one badge increment before updating totals and revealing the bar.
    flights.add(flight);
    changeQuantity(key, 1);
    const end = center(badge);
    flight.lift = Math.min(120, Math.max(40, Math.hypot(end.x - start.x, end.y - start.y) * 0.22));
    if (frame == null) frame = requestAnimationFrame(animateFlights);
}

function squeezeButton(button) {
    button.classList.add('squeeze');
    let animation;
    function squeeze() {
        animation?.cancel();
        if (reducedMotion.matches) {
            animation = button.animate([{ opacity: 0.75 }, { opacity: 1 }], 120);
            return;
        }
        animation = button.animate([
            { transform: 'scale(1)', easing: 'ease-out' },
            { transform: 'scale(0.86)', offset: 80 / 340, easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)' },
            { transform: 'scale(1)' },
        ], 340);
    }
    button.addEventListener('pointerdown', event => {
        if (event.button === 0) squeeze();
    });
    // Keyboard and assistive clicks have no preceding pointer press.
    button.addEventListener('click', event => {
        if (event.detail === 0) squeeze();
    });
    return button;
}

// History restores cloned item objects, so keep the key alongside the detail state.
export function estimateKey(item) {
    return itemKeys.get(item);
}

export function createAddButton(item, { detail = false, key = estimateKey(item) } = {}) {
    if (!catalog.has(key) || parsePrice(item.price) === null) return null;
    const label = labels.addItem || 'Add to list';
    const button = control(detail ? label : '+', label + ' · ' + item.name, event => {
        event.stopPropagation();
        addToList(key, event.currentTarget);
    });
    button.className = detail ? 'detail-add' : 'add-item';
    button.addEventListener('keydown', event => event.stopPropagation());
    return squeezeButton(button);
}

function changeQuantity(key, delta) {
    const quantity = (quantities.get(key) || 0) + delta;
    // A removal can supersede additions still on their way to the badge.
    if (delta < 0) {
        for (const flight of flights) {
            if (flight.key !== key) continue;
            removeFlight(flight);
            if (quantity > 0) break;
        }
    }
    if (quantity <= 0) {
        rememberRemoval(key);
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
        squeezeButton(control('+', labels.increase + ' · ' + name, event => addToList(key, event.currentTarget)))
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
    trueCount = count;
    displayCount();
    bar.hidden = count === 0;
    positionUndo();
    if (!count && dialog.open) history.back();
}

document.getElementById('list-clear').addEventListener('click', () => {
    rememberRemoval();
    flights.forEach(removeFlight);
    quantities.clear();
    lines.replaceChildren();
    updateTotals();
});

const undoLayer = document.getElementById('undo-layer');
const undoAction = document.getElementById('undo-action');
const undoDuration = 5000;
let pending;

function refreshUndoText() {
    if (!pending) return;
    const name = catalog.get(pending.key)?.name;
    document.getElementById('undo-message').textContent = name
        ? (labels.itemRemoved || 'Removed {name}').replace('{name}', name)
        : labels.listCleared || 'List cleared';
    undoAction.textContent = labels.undo || 'Undo';
}

function dismissUndo() {
    if (!pending) return;
    clearTimeout(pending.timer);
    pending = null;
    undoLayer.hidden = true;
    dialog.style.removeProperty('--undo-space');
}

function rememberRemoval(key) {
    dismissUndo();
    pending = {
        key,
        before: new Map(quantities),
        started: performance.now(),
        timer: setTimeout(dismissUndo, undoDuration),
    };
    undoLayer.style.setProperty('--undo-duration', undoDuration + 'ms');
    undoLayer.style.setProperty('--undo-delay', '0ms');
    // Flush the hidden state so consecutive removals restart the animation.
    void undoLayer.offsetWidth;
    undoLayer.hidden = false;
    refreshUndoText();
}

undoAction.addEventListener('click', () => {
    if (!pending) return;
    const { key, before } = pending;
    dismissUndo();
    // Preserve the original order and any additions made during the undo window.
    const updated = new Map(quantities);
    quantities.clear();
    for (const [id, amount] of before) {
        const removed = !key || id === key ? amount : 0;
        quantities.set(id, removed + (updated.get(id) || 0));
        updated.delete(id);
    }
    for (const [id, amount] of updated) quantities.set(id, amount);
    rebuildLines();
    if (dialog.open) document.getElementById('list-close').focus();
});

// A native modal makes elements outside it inert, even with a higher z-index.
export function positionUndo() {
    if (!pending) return;
    const host = dialog.open ? dialog : document.body;
    if (undoLayer.parentElement !== host) {
        undoLayer.style.setProperty('--undo-delay', (pending.started - performance.now()) + 'ms');
        host.append(undoLayer);
    }
    let bottom = bar.offsetHeight;
    if (!dialog.open) {
        const links = Array.from(document.querySelectorAll('.site-footer a'),
            link => link.getBoundingClientRect()).sort((a, b) => b.bottom - a.bottom);
        for (const rect of links) {
            if (rect.top < innerHeight && rect.bottom > innerHeight - bottom - undoLayer.offsetHeight - 20) {
                bottom = Math.max(bottom, innerHeight - rect.top);
            }
        }
    }
    undoLayer.style.setProperty('--undo-bottom', bottom + 'px');
    dialog.style.setProperty('--undo-space', (bar.offsetHeight + undoLayer.offsetHeight + 24) + 'px');
}

export function initUndoLayout() {
    window.addEventListener('resize', positionUndo);
    window.addEventListener('scroll', positionUndo, { passive: true });
    if (typeof ResizeObserver === 'function') {
        const observer = new ResizeObserver(positionUndo);
        observer.observe(bar);
        observer.observe(undoLayer);
    }
}
