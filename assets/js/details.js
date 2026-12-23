import { createAddButton, estimateKey, positionUndo } from './estimate.js';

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
let labels;
let returnToList;

function showOverlay(overlay) {
    if (overlay === 'list' && !listDialog.open) listDialog.showModal();
    if (overlay !== 'list' && listDialog.open) listDialog.close();
    positionUndo();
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

export function showDetail(item, catKey, translations, back) {
    labels = translations;
    returnToList = back;
    current = { item, catKey, key: estimateKey(item), depth: 1 };
    history.pushState({ menuDetail: current }, '');
    renderDetail(item, catKey, labels);
}

// A category, search or language change replaces the entire detail flow.
export function resetDetails() {
    if (!current) return;
    const depth = current.depth + (current.overlay === 'gallery-zoom' ? 2 : Number(Boolean(current.overlay)));
    current = null;
    showOverlay(null);
    history.go(-depth);
}

export function bindModals(getSide) {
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
        if (next?.depth && !labels) return;
        const previous = current;
        current = next;
        if (!next) {
            showOverlay(null);
            if (previous.depth) returnToList?.();
            return;
        }
        if (next.depth && previous?.depth !== next.depth) {
            renderDetail(next.item, next.catKey, labels);
        }
        showOverlay(next.overlay);
    });
    modal.addEventListener('click', event => {
        const side = event.target.closest('[data-side]');
        if (side) {
            const item = getSide(side.dataset.side);
            if (!item) return;
            current = { item, catKey: null, key: estimateKey(item), depth: current.depth + 1 };
            history.replaceState({ menuDetail: current }, '');
            showOverlay(null);
            renderDetail(item, null, labels);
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

function renderDetail(item, catKey, t) {
    const container = document.getElementById('items-container');
    const heading = document.getElementById('active-category-name');
    heading.hidden = false;
    if (catKey) heading.textContent = document.getElementById('btn-' + catKey).textContent;
    const backButton = element('button', 'back-btn', t.backBtn);
    backButton.addEventListener('click', () => history.back());

    const view = element('div', 'detail-view');
    const info = element('div', 'detail-info');
    info.append(
        element('h3', '', item.name),
        element('div', 'detail-price', item.price),
        element('p', 'detail-desc', item.desc)
    );

    const add = createAddButton(item, { detail: true, key: current.key });
    if (add) info.append(add);

    if (['cevapi', 'ostala', 'piletina', 'mijesano'].includes(catKey)) {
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
