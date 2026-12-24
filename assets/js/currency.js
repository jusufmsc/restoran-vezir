import { announce } from './announce.js';
import { formatExchangeRate, formatPrice, preferredCurrency, rememberCurrency } from './data/price.js';

const switches = document.querySelectorAll('.currency-switch');
const note = document.getElementById('exchange-note');
let currency = preferredCurrency();
let lang;
let labels;

function displayPrice(node) {
    node.textContent = formatPrice(Number(node.dataset.feninga), lang, labels, currency);
}

// Keep the original amount on the price element so switching only changes text.
// This preserves focused controls, open dialogs, search results and scroll position.
export function setPrice(node, feninga) {
    node.dataset.feninga = feninga;
    displayPrice(node);
}

function syncSwitches(animate = false) {
    for (const group of switches) {
        // Restoring a preference or changing language must not start a slide.
        group.classList.toggle('can-slide', animate);
        for (const button of group.querySelectorAll('button')) {
            button.setAttribute('aria-pressed', String(button.dataset.currency === currency));
        }
    }
    note.hidden = currency !== 'EUR';
}

function selectCurrency(next) {
    if (currency === next) return;
    currency = next;
    rememberCurrency(currency);
    syncSwitches(true);
    document.querySelectorAll('[data-feninga]').forEach(displayPrice);

    const messages = [labels.currency + ': ' + labels['currency' + currency]];
    const detail = document.querySelector('.detail-price');
    if (detail && !document.querySelector('dialog[open]')) {
        messages.push(document.querySelector('.detail-info h3').textContent + ': ' + detail.textContent);
    }
    if (!document.getElementById('list-bar').hidden) {
        messages.push(labels.estimate + ': ' + document.getElementById('bar-total').textContent);
    }
    announce(messages.join('. '));
}

for (const group of switches) {
    for (const code of ['KM', 'EUR']) {
        const button = document.createElement('button');
        button.type = 'button';
        button.dataset.currency = code;
        button.textContent = code === 'EUR' ? '€' : 'KM';
        button.addEventListener('click', () => selectCurrency(code));
        group.append(button);
    }
    const thumb = document.createElement('span');
    thumb.className = 'currency-thumb';
    thumb.setAttribute('aria-hidden', 'true');
    group.append(thumb);
}

export function localizeCurrency(code, translations) {
    lang = code;
    labels = translations;
    for (const group of switches) {
        group.setAttribute('aria-label', labels.currency);
        for (const button of group.querySelectorAll('button')) {
            button.setAttribute('aria-label', labels['currency' + button.dataset.currency]);
        }
    }
    for (const caption of document.querySelectorAll('.currency-caption')) {
        caption.textContent = labels.currency;
    }
    note.querySelector('bdi').textContent = formatExchangeRate(lang);
    note.querySelector('span').textContent = labels.roundingNote;
    syncSwitches();
}
