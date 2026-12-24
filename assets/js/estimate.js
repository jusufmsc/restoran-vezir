import { announce } from './announce.js';
import { setPrice } from './currency.js';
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
let numbers;
let closeList;

export function initList(onEmpty) {
    closeList = onEmpty;
    initUndoLayout();
}

export function localizeList(code, menu, translations) {
    catalog = menu.byId;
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
    setPrice(barTotal, estimate.totalFeninga);
    setPrice(listTotal, estimate.totalFeninga);
    bar.hidden = clearButton.disabled = !estimate.size;
    displayCount();
    positionUndo();
}

function announceChange(action, id) {
    const message = id ? action.replace('{name}', catalog.get(id).name) : action;
    const total = labels.listCount.replace('{count}', numbers.format(estimate.count));
    const report = () => {
        const amount = estimate.size ? '. ' + labels.estimate + ': ' + listTotal.textContent : '';
        announce(message + '. ' + total + amount);
    };
    // The last removal closes the modal. Wait until the live region is back in the page.
    if (!estimate.size && dialog.open) dialog.addEventListener('close', report, { once: true });
    else report();
}

function addToList(id, button) {
    if (!estimate.add(id)) return;
    updateRow(id);
    saveEstimate(estimate);
    updateTotals();
    announceChange(labels.itemAdded, id);
    flyToBasket(id, button, dialog.open ? dialog : document.body,
        DEFER_BADGE_UNTIL_LAND ? displayCount : null);
    if (DEFER_BADGE_UNTIL_LAND) displayCount();
}

function closeEmptyList(event) {
    if (estimate.size || !dialog.open) return;
    // The list opener disappears when empty. Keyboard users can undo immediately.
    if (event.detail === 0) {
        dialog.addEventListener('close', () => undoAction.focus({ preventScroll: true }), { once: true });
    }
    closeList();
}

function decrease(id, event, removeAll = false) {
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
    announceChange(remove ? labels.itemRemoved : labels.quantityDecreased, id);
    if (remove) offerUndo();
    closeEmptyList(event);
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
        control('−', labels.decrease + ' · ' + name, event => decrease(id, event)),
        quantity,
        squeezeButton(control('+', labels.increase + ' · ' + name, event => addToList(id, event.currentTarget)))
    );
    const remove = control(labels.removeItem, labels.removeItem + ' · ' + name, event => decrease(id, event, true));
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
    setPrice(row.subtotal, catalog.get(id).priceFeninga * qty);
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

clearButton.addEventListener('click', event => {
    if (!estimate.size || clearButton.disabled) return;
    clearButton.disabled = true;
    cancelFlights();
    estimate.clear();
    saveEstimate(estimate);
    rows.clear();
    lines.replaceChildren();
    updateTotals();
    offerUndo();
    announceChange(labels.listCleared);
    closeEmptyList(event);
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
    announceChange(labels.listRestored);
    (dialog.open ? closeButton : bar).focus({ preventScroll: true });
});
