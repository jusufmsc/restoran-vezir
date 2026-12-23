import { activeCategory, initCategories } from './categories.js';
import { loadLanguage, preferredLanguage, rememberLanguage } from './languages/index.js';
import { localize } from './localize.js';
import { renderMenu } from './menu.js';
import { showDetail, bindModals, resetDetails } from './details.js';
import { updateOpenStatus } from './status.js';

const search = document.getElementById('menu-search');
const clear = document.getElementById('clear-search');
let language;
let request = 0;
let searchTimer;

function render() {
    clearTimeout(searchTimer);
    if (!language) return;
    resetDetails();
    clear.style.display = search.value ? 'block' : 'none';
    return renderMenu(language, activeCategory(), search.value, (item, key) => {
        window.gtag?.('event', 'detalji_jela', { naziv_jela: item.name, kategorija: key });
        showDetail(item, key, language.labels, render);
    });
}

async function changeLanguage(code, save = false) {
    const id = ++request;
    const next = await loadLanguage(code);
    if (id !== request) return;
    language = next;
    if (save && next.code === code) {
        rememberLanguage(code);
        window.gtag?.('event', 'promjena_jezika', { odabrani_jezik: code });
    }
    localize(language);
    updateOpenStatus(language.labels.status);
    render();
}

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
        const params = { search_term: term, result_count: count };
        window.gtag?.('event', 'search', params);
        if (!count) window.gtag?.('event', 'search_no_results', params);
    }, 600);
});
clear.addEventListener('click', () => {
    search.value = '';
    render();
    search.focus();
});
bindModals(key => language?.menu.sideDetails?.[key]);
document.getElementById('btn-google').addEventListener('click', () => window.gtag?.('event', 'klik_google_ocjena'));
document.querySelector('.phone-link').addEventListener('click', () => window.gtag?.('event', 'klik_telefon'));

changeLanguage(preferredLanguage());
setInterval(() => {
    if (language) updateOpenStatus(language.labels.status);
}, 60000);
