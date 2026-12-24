import { initGallery } from './gallery.js';
import { activeCategory, initCategories } from './categories.js';
import { defaultLanguage, loadLanguage, preferredLanguage, rememberLanguage } from './languages/index.js';
import { localize } from './localize.js';
import { renderMenu } from './menu.js';
import { showDetail, bindModals, resetDetails } from './details.js';
import { initUndoLayout } from './estimate.js';
import { startOpenStatus, updateOpenStatus } from './status.js';

const search = document.getElementById('menu-search');
const clear = document.getElementById('clear-search');
const toggle = document.getElementById('search-toggle');
const searchBox = toggle.closest('.search-box');
const notice = document.getElementById('language-notice');
const retry = document.getElementById('language-retry');
let language = defaultLanguage;
let request = 0;
let searchTimer;

function render() {
    clearTimeout(searchTimer);
    resetDetails();
    return renderMenu(language, activeCategory(), search.value, (item, key) => {
        window.gtag?.('event', 'detalji_jela', { naziv_jela: item.name, kategorija: key });
        showDetail(item, key, language.labels, render);
    });
}

async function changeLanguage(code, save = false) {
    const id = ++request;
    notice.hidden = true;
    notice.parentElement.style.flexWrap = '';
    const next = await loadLanguage(code);
    if (id !== request) return;
    if (!next) {
        document.getElementById('language-message').textContent = language.labels.languageError;
        retry.textContent = language.labels.retry;
        retry.onclick = () => changeLanguage(code, save);
        notice.parentElement.style.flexWrap = 'wrap';
        notice.hidden = false;
        return;
    }
    language = next;
    if (save && next.code === code) {
        rememberLanguage(code);
        window.gtag?.('event', 'promjena_jezika', { odabrani_jezik: code });
    }
    localize(language);
    render();
    updateOpenStatus(language.labels.status);
}

// Render the bundled menu without waiting for network or layout enhancements.
localize(language);
render();

document.querySelectorAll('[data-lang]').forEach(button => {
    button.addEventListener('click', () => changeLanguage(button.dataset.lang, true));
});

initCategories((category, scrollToCategory) => {
    const leavingDetail = Boolean(document.querySelector('.detail-view'));
    if (leavingDetail) {
        // Let the browser finish restoring the list's history position first.
        window.addEventListener('popstate', () => requestAnimationFrame(scrollToCategory), { once: true });
    }
    if (search.value || !document.querySelector('.menu-category')) {
        search.value = '';
        render();
    }
    if (!leavingDetail) scrollToCategory();
    window.gtag?.('event', 'klik_kategorija', { kategorija: category, jezik: document.documentElement.lang });
});

search.addEventListener('input', () => {
    const count = render();
    const term = search.value.trim();
    if (!term || count == null) return;
    searchTimer = setTimeout(() => {
        const params = { result_count: count, has_results: count > 0 };
        window.gtag?.('event', 'search', params);
        if (!count) window.gtag?.('event', 'search_no_results', params);
    }, 600);
});
function setSearchOpen(open, returnFocus = true) {
    searchBox.classList.toggle('expanded', open);
    toggle.setAttribute('aria-expanded', String(open));
    search.disabled = clear.disabled = !open;
    if (open) {
        search.focus();
    } else {
        const hadFilter = search.value.trim() !== '';
        search.value = '';
        if (hadFilter) render();
        if (returnFocus) toggle.focus({ preventScroll: true });
    }
}

toggle.addEventListener('click', () => setSearchOpen(search.disabled));
clear.addEventListener('click', () => setSearchOpen(false));
document.addEventListener('click', event => {
    if (!search.disabled && !search.value.trim() && !searchBox.contains(event.target)) {
        setSearchOpen(false, false);
    }
});
bindModals(key => language?.menu.sideDetails?.[key]);
window.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !event.defaultPrevented && !event.isComposing && !event.repeat && !search.disabled) {
        event.preventDefault();
        setSearchOpen(false);
    }
});
document.getElementById('btn-google').addEventListener('click', () => window.gtag?.('event', 'klik_google_ocjena'));
document.querySelector('.phone-link').addEventListener('click', () => window.gtag?.('event', 'klik_telefon'));

const preferred = preferredLanguage();
if (preferred !== language.code) changeLanguage(preferred);
startOpenStatus(() => language.labels.status);
initUndoLayout();
initGallery();
