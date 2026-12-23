import { loadLanguage, preferredLanguage, rememberLanguage } from './languages/index.js';
import { localize } from './localize.js';
import { renderMenu } from './menu.js';
import { showDetail, bindModals, resetDetails } from './details.js';
import { updateOpenStatus } from './status.js';

const search = document.getElementById('menu-search');
const clear = document.getElementById('clear-search');
let category = 'pica';
let language;
let request = 0;
let searchTimer;

const topBar = document.querySelector('.top-bar');
const categories = document.querySelector('.categories-nav');

function updateStickyHeights() {
    const topHeight = topBar.getBoundingClientRect().height;
    const navHeight = categories.getBoundingClientRect().height;
    const style = document.documentElement.style;
    style.setProperty('--top-bar-h', topHeight + 'px');
    style.setProperty('--categories-h', navHeight + 'px');
}

updateStickyHeights();
if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(updateStickyHeights);
    observer.observe(topBar, { box: 'border-box' });
    observer.observe(categories, { box: 'border-box' });
} else {
    window.addEventListener('load', updateStickyHeights);
    window.addEventListener('resize', updateStickyHeights);
}

function render() {
    clearTimeout(searchTimer);
    if (!language) return;
    resetDetails();
    clear.style.display = search.value ? 'block' : 'none';
    return renderMenu(language, category, search.value, (item, key) => {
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

document.querySelectorAll('.cat-btn').forEach(button => {
    button.addEventListener('click', () => {
        category = button.id.slice(4);
        document.querySelector('.cat-btn.active')?.classList.remove('active');
        button.classList.add('active');
        search.value = '';
        render();
        window.gtag?.('event', 'klik_kategorija', { kategorija: category, jezik: document.documentElement.lang });
        if (window.innerWidth <= 768) {
            const nav = categories.getBoundingClientRect();
            const active = button.getBoundingClientRect();
            categories.scrollBy({
                left: active.left + active.width / 2 - nav.left - nav.width / 2,
                behavior: 'smooth',
            });
            document.getElementById('active-category-name').scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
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
