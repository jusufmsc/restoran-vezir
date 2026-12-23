export function localize({ code, menu, labels: t }) {
    document.documentElement.lang = code;
    document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr';
    document.getElementById('menu-search').placeholder = t.placeholder;
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === code);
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

    const sideLabels = {
        kajmak: t.mKajmak,
        ajvar: t.mAjvar,
        lepinja: t.mLepinja,
        jogurt: t.mJogurt,
        sudzukica_komad: t.mSudzukica,
        kobasica_komad: t.mKobasica,
        senf: t.mSenf,
    };
    document.querySelectorAll('.side-options [data-side]').forEach(button => {
        const label = sideLabels[button.dataset.side];
        if (label) button.textContent = label;
    });
}
