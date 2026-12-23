const modal = document.getElementById('recommendation-modal');
const lightbox = document.getElementById('image-lightbox');

export function bindModals(onSide) {
    modal.addEventListener('click', event => {
        const side = event.target.closest('[data-side]');
        if (side || event.target === modal || event.target.closest('.close-modal')) {
            modal.style.display = 'none';
        }
        if (side) onSide(side.dataset.side);
    });
    lightbox.addEventListener('click', () => { lightbox.style.display = 'none'; });
}

export function showDetail(item, catKey, t, back) {
    const container = document.getElementById('items-container');
    const showSideRecommendations = ['cevapi', 'ostala', 'piletina', 'mijesano'].includes(catKey);

    container.innerHTML = `
        <button class="back-btn">${t.backBtn}</button>
        <div class="detail-view">
            <div class="detail-info">
                <h3>${item.name}</h3>
                <div class="detail-price">${item.price}</div>
                <p class="detail-desc">${item.desc || ''}</p>
                ${showSideRecommendations ? `
                    <button class="side-rec-btn">${t.sideRecBtn}</button>
                ` : ''}
            </div>
            <div class="detail-image-box" title="${t.zoomTitle}">
                <img>
                <span class="zoom-hint">${t.zoomHint}</span>
            </div>
        </div>
    `;

    container.querySelector('.back-btn').addEventListener('click', back);
    container.querySelector('.side-rec-btn')?.addEventListener('click', () => {
        modal.style.display = 'flex';
    });
    const image = container.querySelector('img');
    image.alt = item.name;
    image.addEventListener('error', () => { image.src = './assets/images/logo.jpg'; }, { once: true });
    image.src = item.img || './assets/images/logo.jpg';
    container.querySelector('.detail-image-box').addEventListener('click', () => {
        const zoom = document.getElementById('lightbox-img');
        zoom.src = image.getAttribute('src');
        zoom.alt = item.name;
        lightbox.style.display = 'flex';
    });

    if (window.innerWidth <= 768) {
        const displaySection = document.querySelector('.menu-display');
        if (displaySection) {
            const y = displaySection.getBoundingClientRect().top + window.pageYOffset - 110;
            window.scrollTo({ top: y, behavior: 'smooth' });
        }
    }
}
