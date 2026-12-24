import { formatPrice } from './data/price.js';
import { loadEstimate, saveEstimate } from './estimate/storage.js';
import { cancelFlights, flyToBasket, inFlightCount, squeezeButton } from './estimate/fly.js';
import { dismissUndo, initUndoLayout, positionUndo, showUndo } from './estimate/undo.js';

export const DEFER_BADGE_UNTIL_LAND = false;

const estimate = loadEstimate();
const rows = new Map();
const bar = document.getElementById('list-bar');
const badge = document.getElementById('list-count');
const barTotal = document.getElementById('bar-total');
const dialog = document.getElementById('list-modal');
const listTotal = document.getElementById('list-total');
const lines = document.getElementById('list-lines');
const closeButton = document.getElementById('list-close');
const clearButton = document.getElementById('list-clear');
const undoAction = document.getElementById('undo-action');
const undoMessage = document.getElementById('undo-message');
let catalog;
let labels;
let lang;
let numbers;
let closeList;

export function initList(onEmpty) {
    closeList = onEmpty;
    initUndoLayout();
}

export function localizeList(code, menu, translations) {
    catalog = menu.byId;
    lang = code;
    labels = translations;
    numbers = new Intl.NumberFormat(code);
    refreshUndoText();
    rebuildLines();
    updateTotals();
}

function displayCount() {
    const pending = DEFER_BADGE_UNTIL_LAND ? inFlightCount() : 0;
    badge.textContent = '(' + numbers.format(estimate.count - pending) + ')';
}

function updateTotals() {
    const formatted = formatPrice(estimate.totalFeninga, lang, labels);
    barTotal.textContent = listTotal.textContent = formatted;
    bar.hidden = clearButton.disabled = !estimate.size;
    displayCount();
    positionUndo();
}

function addToList(id, button) {
    if (!estimate.add(id)) return;
    updateRow(id);
    saveEstimate(estimate);
    updateTotals();
    flyToBasket(id, button, dialog.open ? dialog : document.body,
        DEFER_BADGE_UNTIL_LAND ? displayCount : null);
    if (DEFER_BADGE_UNTIL_LAND) displayCount();
}

function decrease(id, removeAll = false) {
    const qty = estimate.quantity(id);
    if (!qty) return;
    const remove = removeAll || qty === 1;
    cancelFlights(id, remove ? qty : 1);
    if (remove) {
        estimate.remove(id);
        const { line } = rows.get(id);
        if (line.contains(document.activeElement)) closeButton.focus();
        line.remove();
        rows.delete(id);
    } else {
        estimate.set(id, qty - 1);
        updateRow(id);
    }
    saveEstimate(estimate);
    updateTotals();
    if (remove) offerUndo();
    if (!estimate.size && dialog.open) closeList();
}

function control(symbol, label, action) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = symbol;
    button.setAttribute('aria-label', label);
    button.addEventListener('click', action);
    return button;
}

export function createAddButton(item, { detail = false } = {}) {
    const label = labels.addItem;
    const button = control(detail ? label : '+', label + ' · ' + item.name, event => {
        event.stopPropagation();
        addToList(item.id, event.currentTarget);
    });
    button.className = detail ? 'detail-add' : 'add-item';
    button.addEventListener('keydown', event => event.stopPropagation());
    return squeezeButton(button);
}

function appendLine(id) {
    const { name } = catalog.get(id);
    const line = document.createElement('div');
    line.id = 'line-' + id;
    line.className = 'list-line';
    const title = document.createElement('strong');
    title.textContent = name;
    const subtotal = document.createElement('bdi');
    const quantity = document.createElement('bdi');
    const controls = document.createElement('div');
    controls.className = 'list-controls';
    controls.append(
        control('−', labels.decrease + ' · ' + name, () => decrease(id)),
        quantity,
        squeezeButton(control('+', labels.increase + ' · ' + name, event => addToList(id, event.currentTarget)))
    );
    const remove = control(labels.removeItem, labels.removeItem + ' · ' + name, () => decrease(id, true));
    line.append(title, subtotal, controls, remove);
    lines.append(line);
    const row = { line, quantity, subtotal };
    rows.set(id, row);
    return row;
}

function updateRow(id) {
    const row = rows.get(id) ?? appendLine(id);
    const qty = estimate.quantity(id);
    row.quantity.textContent = numbers.format(qty);
    row.subtotal.textContent = formatPrice(catalog.get(id).priceFeninga * qty, lang, labels);
}

function rebuildLines() {
    rows.clear();
    lines.replaceChildren();
    for (const [id] of estimate.entries()) updateRow(id);
}

function refreshUndoText() {
    const { removedId } = estimate;
    if (removedId === undefined) return;
    undoMessage.textContent = removedId
        ? labels.itemRemoved.replace('{name}', catalog.get(removedId).name)
        : labels.listCleared;
    undoAction.textContent = labels.undo;
}

function offerUndo() {
    showUndo(estimate.discardUndo);
    refreshUndoText();
    positionUndo();
}

clearButton.addEventListener('click', () => {
    if (!estimate.size || clearButton.disabled) return;
    clearButton.disabled = true;
    cancelFlights();
    estimate.clear();
    saveEstimate(estimate);
    rows.clear();
    lines.replaceChildren();
    updateTotals();
    offerUndo();
    if (dialog.open) closeList();
});

undoAction.addEventListener('click', () => {
    const { removedId } = estimate;
    if (!estimate.undo()) return;
    dismissUndo();
    saveEstimate(estimate);
    if (removedId === null) {
        rebuildLines();
    } else {
        updateRow(removedId);
        // A restored row may have been added again during the Undo window.
        const index = Array.from(estimate.entries()).findIndex(([id]) => id === removedId);
        const row = rows.get(removedId).line;
        if (lines.children[index] !== row) lines.insertBefore(row, lines.children[index]);
    }
    updateTotals();
    if (dialog.open) closeButton.focus();
});
