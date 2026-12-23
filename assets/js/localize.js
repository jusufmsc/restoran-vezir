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

    const modalContentBtns = document.querySelectorAll('.side-options button');
    if (modalContentBtns.length === 7) {
        modalContentBtns[0].innerText = t.mKajmak;
        modalContentBtns[1].innerText = t.mAjvar;
        modalContentBtns[2].innerText = t.mLepinja;
        modalContentBtns[3].innerText = t.mJogurt;
        modalContentBtns[4].innerText = t.mSudzukica;
        modalContentBtns[5].innerText = t.mKobasica;
        modalContentBtns[6].innerText = t.mSenf;
    }
}
