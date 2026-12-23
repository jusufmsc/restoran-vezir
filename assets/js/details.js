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

function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
}

export function showDetail(item, catKey, t, back) {
    const container = document.getElementById('items-container');
    const backButton = element('button', 'back-btn', t.backBtn);
    backButton.addEventListener('click', back);

    const view = element('div', 'detail-view');
    const info = element('div', 'detail-info');
    info.append(
        element('h3', '', item.name),
        element('div', 'detail-price', item.price),
        element('p', 'detail-desc', item.desc)
    );

    if (['cevapi', 'ostala', 'piletina', 'mijesano'].includes(catKey)) {
        const sideButton = element('button', 'side-rec-btn', t.sideRecBtn);
        sideButton.addEventListener('click', () => {
            modal.style.display = 'flex';
        });
        info.append(sideButton);
    }

    const imageBox = element('div', 'detail-image-box');
    imageBox.title = t.zoomTitle;
    const image = document.createElement('img');
    image.alt = item.name;
    image.addEventListener('error', () => { image.src = './assets/images/logo.jpg'; }, { once: true });
    image.src = item.img || './assets/images/logo.jpg';
    imageBox.append(image, element('span', 'zoom-hint', t.zoomHint));
    imageBox.addEventListener('click', () => {
        const zoom = document.getElementById('lightbox-img');
        zoom.src = image.getAttribute('src');
        zoom.alt = item.name;
        lightbox.style.display = 'flex';
    });

    view.append(info, imageBox);
    container.replaceChildren(backButton, view);
    if (window.innerWidth <= 768) {
        document.querySelector('.menu-display').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}
