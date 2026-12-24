import { formatPrice } from './data/price.js';
import { createAddButton, positionUndo } from './estimate.js';

const modal = document.getElementById('recommendation-modal');
const lightbox = document.getElementById('image-lightbox');
const listDialog = document.getElementById('list-modal');
const listBar = document.getElementById('list-bar');
const gallery = document.getElementById('gallery-modal');
let galleryTrigger;
let zoomTrigger;
const background = [];

function toggleGallery(open, zooming) {
    if (open && !galleryTrigger) {
        galleryTrigger = document.activeElement;
        for (const node of document.body.children) {
            if (node === gallery || node === lightbox || node.id === 'undo-layer' || node.inert) continue;
            node.inert = true;
            background.push(node);
        }
        document.documentElement.classList.add('gallery-open');
        gallery.style.display = 'flex';
        gallery.querySelector('.close-modal').focus({ preventScroll: true });
    }
    gallery.inert = zooming;
    if (!open && galleryTrigger) {
        gallery.style.display = 'none';
        document.documentElement.classList.remove('gallery-open');
        for (const node of background.splice(0)) node.inert = false;
        galleryTrigger.focus({ preventScroll: true });
        galleryTrigger = zoomTrigger = null;
    } else if (open && !zooming && zoomTrigger) {
        zoomTrigger.focus({ preventScroll: true });
        zoomTrigger = null;
    }
}

let current = null;
let getLanguage;

const sideIcons = {
    kajmak: '🧀', ajvar: '🌶️', lepinja: '🫓', jogurt: '🥛', ajran: '🥛',
    sudzukica: '🌭', kobasica: '🌭', senf: '🟡',
};

function renderRecommendations(id) {
    const { menu } = getLanguage();
    const options = modal.querySelector('.side-options');
    options.replaceChildren();
    for (const sideId of menu.byId.get(id).sideIds) {
        const side = menu.byId.get(sideId);
        const button = document.createElement('button');
        button.type = 'button';
        button.dataset.side = sideId;
        button.textContent = [sideIcons[sideId], side.name].filter(Boolean).join(' ');
        options.append(button);
    }
}

function showOverlay(overlay) {
    if (overlay === 'list' && !listDialog.open) listDialog.showModal();
    if (overlay !== 'list' && listDialog.open) listDialog.close();
    positionUndo();
    if (overlay === 'sides') renderRecommendations(current.id);
    modal.style.display = overlay === 'sides' ? 'flex' : 'none';
    const galleryZoom = overlay === 'gallery-zoom';
    toggleGallery(overlay === 'gallery' || galleryZoom, galleryZoom);
    const zooming = overlay === 'zoom' || galleryZoom;
    lightbox.style.display = zooming ? 'flex' : 'none';
    if (zooming) {
        const zoom = document.getElementById('lightbox-img');
        const photo = galleryZoom ? current.photo : document.querySelector('.detail-image-box img');
        zoom.src = photo.src;
        zoom.alt = photo.alt;
        if (galleryZoom) lightbox.querySelector('.close-modal').focus({ preventScroll: true });
    }
}

function openOverlay(overlay, photo) {
    current = { depth: 0, ...current, overlay, photo };
    history.pushState({ menuDetail: current }, '');
    showOverlay(overlay);
}

export function openGallery() {
    openOverlay('gallery');
}

export function zoomGalleryPhoto(button) {
    zoomTrigger = button;
    const image = button.querySelector('img');
    openOverlay('gallery-zoom', { src: image.getAttribute('src'), alt: image.alt });
}

export function showDetail(id) {
    current = { id, depth: 1 };
    history.pushState({ menuDetail: current }, '');
    renderDetail(id);
}

// A category, search or language change replaces the entire detail flow.
export function resetDetails() {
    if (!current) return;
    const depth = current.depth + (current.overlay === 'gallery-zoom' ? 2 : Number(Boolean(current.overlay)));
    current = null;
    showOverlay(null);
    history.go(-depth);
}

export function bindModals(readLanguage, returnToList) {
    getLanguage = readLanguage;
    gallery.addEventListener('click', event => {
        if (event.target === gallery || event.target.closest('.close-modal')) history.back();
    });
    listBar.addEventListener('click', () => openOverlay('list'));
    document.getElementById('list-close').addEventListener('click', () => history.back());
    listDialog.addEventListener('cancel', event => {
        event.preventDefault();
        history.back();
    });
    listDialog.addEventListener('click', event => {
        if (event.target !== listDialog) return;
        const box = listDialog.getBoundingClientRect();
        if (event.clientX < box.left || event.clientX > box.right ||
            event.clientY < box.top || event.clientY > box.bottom) history.back();
    });
    window.addEventListener('keydown', event => {
        if (event.key === 'Escape' && current && !event.repeat) {
            event.preventDefault();
            history.back();
        }
    });
    window.addEventListener('popstate', event => {
        const next = event.state?.menuDetail;
        if (!current && !next) return;
        // Forward may revisit an estimate that has since been cleared.
        if (next?.overlay === 'list' && listBar.hidden) {
            history.back();
            return;
        }
        if (next?.depth && !getLanguage().menu.byId.has(next.id)) return;
        const previous = current;
        current = next;
        if (!next) {
            showOverlay(null);
            if (previous.depth) returnToList();
            return;
        }
        if (next.depth && previous?.id !== next.id) {
            renderDetail(next.id);
        }
        showOverlay(next.overlay);
    });
    modal.addEventListener('click', event => {
        const side = event.target.closest('[data-side]');
        if (side) {
            const id = side.dataset.side;
            current = { id, depth: current.depth + 1 };
            history.replaceState({ menuDetail: current }, '');
            showOverlay(null);
            renderDetail(id);
        } else if (event.target === modal || event.target.closest('.close-modal')) {
            history.back();
        }
    });
    lightbox.addEventListener('click', () => history.back());
}

function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
}

function renderDetail(id) {
    const { code, menu, labels: t } = getLanguage();
    const item = menu.byId.get(id);
    const container = document.getElementById('items-container');
    const heading = document.getElementById('active-category-name');
    heading.hidden = false;
    heading.textContent = menu.categories[item.category];
    const backButton = element('button', 'back-btn', t.backBtn);
    backButton.addEventListener('click', () => history.back());

    const view = element('div', 'detail-view');
    const info = element('div', 'detail-info');
    info.append(
        element('h3', '', item.name),
        element('div', 'detail-price', formatPrice(item.priceFeninga, code, t)),
        element('p', 'detail-desc', item.desc)
    );

    info.append(createAddButton(item, { detail: true }));

    if (item.sideIds.length) {
        const sideButton = element('button', 'side-rec-btn', t.sideRecBtn);
        sideButton.addEventListener('click', () => openOverlay('sides'));
        info.append(sideButton);
    }

    const imageBox = element('div', 'detail-image-box');
    imageBox.title = t.zoomTitle;
    const image = document.createElement('img');
    image.alt = item.name;
    image.addEventListener('error', () => { image.src = './assets/images/logo.webp'; }, { once: true });
    image.src = item.img || './assets/images/logo.webp';
    imageBox.append(image, element('span', 'zoom-hint', t.zoomHint));
    imageBox.addEventListener('click', () => openOverlay('zoom'));

    view.append(info, imageBox);
    container.replaceChildren(backButton, view);
    document.querySelector('.menu-display').scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
        block: 'start',
    });
}
