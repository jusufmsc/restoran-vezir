import { announce } from './announce.js';
import { initGallery } from './gallery.js';
import { activeCategory, initCategories } from './categories.js';
import { defaultLanguage, loadLanguage, preferredLanguage, rememberLanguage } from './languages/index.js';
import { localize } from './localize.js';
import { renderMenu, searchIndex } from './menu.js';
import { showDetail, bindModals, resetDetails, refreshDetail } from './details.js';
import { startOpenStatus, updateOpenStatus } from './status.js';
import { setUndoObscured } from './estimate/undo.js';

const SEARCH_DEBOUNCE_MS = 120;
const ANALYTICS_DELAY_MS = 600;
const KEYBOARD_SHRINK_PX = 120;
const search = document.getElementById('menu-search');
const clear = document.getElementById('clear-search');
const toggle = document.getElementById('search-toggle');
const searchBox = toggle.closest('.search-box');
const notice = document.getElementById('language-notice');
const retry = document.getElementById('language-retry');
let language = defaultLanguage;
let request = 0;
let searchTimer;
let analyticsTimer;
let composing = false;

function cancelSearch() {
    clearTimeout(searchTimer);
    clearTimeout(analyticsTimer);
    searchTimer = null;
}

function render() {
    cancelSearch();
    const count = renderMenu(language, activeCategory(), search.value, item => {
        cancelSearch();
        window.gtag?.('event', 'detalji_jela', { naziv_jela: item.name, kategorija: item.category });
        showDetail(item.id);
    });
    const query = search.value.trim();
    if (query) {
        const { labels, code } = language;
        announce(count
            ? labels.searchCount.replace('{count}', count.toLocaleString(code)).replace('{query}', () => query)
            : labels.empty + ' “' + query + '”');
    }
    return count;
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
    searchIndex.addLanguage(next);
    language = next;
    if (save && next.code === code) {
        rememberLanguage(code);
        window.gtag?.('event', 'promjena_jezika', { odabrani_jezik: code });
    }
    announce('');
    localize(language);
    cancelSearch();
    if (!refreshDetail()) render();
    updateOpenStatus(language.labels.status);
}

// Render the bundled menu without waiting for network or layout enhancements.
searchIndex.addLanguage(language);
localize(language);
render();

document.querySelectorAll('[data-lang]').forEach(button => {
    button.addEventListener('click', () => changeLanguage(button.dataset.lang, true));
});

initCategories((category, scrollToCategory) => {
    const leavingDetail = resetDetails(scrollToCategory);
    if (search.value || !document.querySelector('.menu-category')) {
        search.value = '';
        render();
    }
    if (!leavingDetail) scrollToCategory();
    window.gtag?.('event', 'klik_kategorija', { kategorija: category, jezik: document.documentElement.lang });
});

function applySearch() {
    resetDetails();
    const count = render();
    if (!search.value.trim()) announce('');
    // A deep scroll position can otherwise leave the first matches above the viewport.
    document.querySelector('.menu-display').scrollIntoView({ block: 'start', behavior: 'instant' });
    if (!search.value.trim()) return;
    analyticsTimer = setTimeout(() => {
        const params = { result_count: count, has_results: count > 0 };
        window.gtag?.('event', 'search', params);
        if (!count) window.gtag?.('event', 'search_no_results', params);
    }, ANALYTICS_DELAY_MS);
}

function scheduleSearch() {
    cancelSearch();
    if (composing) return;
    if (!search.value.trim()) applySearch();
    else searchTimer = setTimeout(applySearch, SEARCH_DEBOUNCE_MS);
}

search.addEventListener('input', scheduleSearch);
search.addEventListener('compositionstart', () => {
    composing = true;
    cancelSearch();
});
search.addEventListener('compositionend', () => {
    composing = false;
    if (!search.disabled) scheduleSearch();
});

function setSearchOpen(open, returnFocus = true) {
    searchBox.classList.toggle('expanded', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? language.labels.closeSearch : language.labels.openSearch);
    search.disabled = clear.disabled = !open;
    if (open) {
        search.focus({ preventScroll: true });
    } else {
        const hadFilter = search.value.trim() !== '';
        search.value = '';
        composing = false;
        cancelSearch();
        if (hadFilter) applySearch();
        syncKeyboard();
        if (returnFocus) toggle.focus({ preventScroll: true });
    }
}

const viewport = window.visualViewport;
let initialHeight = 0;

function syncKeyboard() {
    const focused = !search.disabled && document.activeElement === search;
    const height = viewport?.height ?? window.innerHeight;
    const shrink = Math.max(initialHeight, window.innerHeight) - height;
    const obscured = focused && shrink >= KEYBOARD_SHRINK_PX;
    document.documentElement.classList.toggle('search-keyboard', obscured);
    setUndoObscured(obscured);
}

search.addEventListener('focus', () => {
    initialHeight = viewport?.height ?? window.innerHeight;
    syncKeyboard();
});
search.addEventListener('blur', syncKeyboard);
viewport?.addEventListener('resize', syncKeyboard);
viewport?.addEventListener('scroll', syncKeyboard);
if (!viewport) window.addEventListener('resize', syncKeyboard);

toggle.addEventListener('click', () => setSearchOpen(search.disabled));
clear.addEventListener('click', () => setSearchOpen(false));
document.addEventListener('click', event => {
    if (!search.disabled && !search.value.trim() && !searchBox.contains(event.target)) {
        setSearchOpen(false, false);
    }
});
bindModals(() => language, render);
function escapeSearch(event) {
    if (event.key === 'Escape' && !event.defaultPrevented && !event.isComposing && !event.repeat && !search.disabled) {
        event.preventDefault();
        event.stopPropagation();
        setSearchOpen(false);
    }
}
searchBox.addEventListener('keydown', escapeSearch);
window.addEventListener('keydown', escapeSearch);
document.getElementById('btn-google').addEventListener('click', () => window.gtag?.('event', 'klik_google_ocjena'));
document.querySelector('.phone-link').addEventListener('click', () => window.gtag?.('event', 'klik_telefon'));

const preferred = preferredLanguage();
if (preferred !== language.code) changeLanguage(preferred);
// Build the multilingual index after first render. A failed translation can be retried.
for (const button of document.querySelectorAll('[data-lang]')) {
    if (button.dataset.lang === defaultLanguage.code) continue;
    loadLanguage(button.dataset.lang).then(loaded => {
        if (!loaded) return;
        searchIndex.addLanguage(loaded);
        if (search.value.trim() && !composing && searchTimer == null && !document.querySelector('.detail-view')) {
            render();
        }
    });
}
startOpenStatus(() => language.labels.status);
initGallery();
