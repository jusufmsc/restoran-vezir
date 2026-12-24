import { localizeCurrency } from './currency.js';
import { localizeGallery } from './gallery.js';
import { localizeList } from './estimate.js';

export function localize({ code, menu, labels: t }) {
    document.documentElement.lang = code;
    document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr';
    document.title = t.pageTitle;
    document.querySelector('meta[name="description"]').content = t.metaDescription;
    document.querySelector('meta[property="og:description"]').content = t.metaDescription;
    document.querySelector('meta[property="og:title"]').content = t.pageTitle;
    document.getElementById('rating-note').textContent = t.ratingNote;
    document.getElementById('address-country').textContent = t.country;
    document.querySelector('#recommendation-modal .close-modal').setAttribute('aria-label', t.galleryClose);
    document.getElementById('list-label').textContent = t.listTitle;
    document.getElementById('list-title').textContent = t.listTitle;
    document.getElementById('list-close').setAttribute('aria-label', t.closeList);
    document.getElementById('list-clear').textContent = t.clearList;
    document.querySelectorAll('.estimate-label').forEach(label => {
        label.textContent = t.estimate;
    });
    document.getElementById('list-reminder').textContent = t.estimateReminder;
    localizeCurrency(code, t);
    localizeList(code, menu, t);
    localizeGallery(menu, t);
    const search = document.getElementById('menu-search');
    document.getElementById('search-toggle').setAttribute('aria-label', search.disabled ? t.openSearch : t.closeSearch);
    search.placeholder = t.placeholder.replace(/^🔍\s*/, '');
    search.setAttribute('aria-label', search.placeholder);
    document.getElementById('clear-search').setAttribute('aria-label', t.closeSearch);
    document.querySelectorAll('[data-lang]').forEach(btn => {
        const selected = btn.dataset.lang === code;
        btn.classList.toggle('active', selected);
        btn.setAttribute('aria-pressed', String(selected));
    });

    document.getElementById('hero-subtitle').innerText = t.heroSub;
    document.getElementById('btn-scroll').innerText = t.btnScroll;
    document.getElementById('cat-title').innerText = t.catTitle;

    Object.keys(menu.categories).forEach(k => {
        const btn = document.getElementById(`btn-${k}`);
        if (btn) btn.innerText = menu.categories[k] || k;
    });

    document.getElementById('modal-title').innerText = t.modalTitle;
    document.getElementById('modal-sub').innerText = t.modalSub;
    document.getElementById('rating-title').innerText = t.ratingTitle;
    document.getElementById('rating-sub').innerText = t.ratingSub;
    document.getElementById('lbl-overall').innerText = t.overall;
    document.getElementById('btn-google').innerText = t.googleBtn;
    document.getElementById('about-title').innerText = t.aboutTitle;
    document.getElementById('about-text').innerText = t.aboutText;
    document.getElementById('contact-title').innerText = t.contactTitle;
    document.getElementById('social-title').innerText = t.socialTitle;
}
