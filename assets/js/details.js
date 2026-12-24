import { formatPrice } from './data/price.js';
import { createAddButton, initList } from './estimate.js';
import { positionUndo } from './estimate/undo.js';
import { cancelFlights } from './estimate/fly.js';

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
        gallery.style.display = 'flex';
        gallery.querySelector('.close-modal').focus({ preventScroll: true });
    }
    gallery.inert = zooming;
    if (!open && galleryTrigger) {
        gallery.style.display = 'none';
        for (const node of background.splice(0)) node.inert = false;
        galleryTrigger.focus({ preventScroll: true });
        galleryTrigger = zoomTrigger = null;
    } else if (open && !zooming && zoomTrigger) {
        zoomTrigger.focus({ preventScroll: true });
        zoomTrigger = null;
    }
}

let current = null;
let backPending = false;
let resetting = false;
let afterReset;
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

// Apply the entire next stack together. Zooming a gallery photo holds two locks.
let scrollLocks = new Set();
let savedScroll;

function syncScrollLocks(next) {
    const wasLocked = scrollLocks.size > 0;
    scrollLocks = next;
    const locked = scrollLocks.size > 0;
    if (locked === wasLocked) return;

    if (locked) {
        savedScroll = { left: window.scrollX, top: window.scrollY, behavior: 'instant' };
        document.addEventListener('touchmove', preventBackdropPan, { passive: false });
    } else {
        document.removeEventListener('touchmove', preventBackdropPan);
    }
    document.documentElement.classList.toggle('overlay-open', locked);
    // Stop any in-progress smooth scroll on entry and restore the same point on exit.
    window.scrollTo(savedScroll);
}

// Some touch browsers still pan the document behind a fixed backdrop.
function preventBackdropPan(event) {
    if (!scrollLocks.size || event.touches.length !== 1 || !event.cancelable) return;
    if (!event.target.closest('.modal-card, .gallery-grid')) event.preventDefault();
}

function showOverlay(overlay) {
    const galleryZoom = overlay === 'gallery-zoom';
    const zooming = overlay === 'zoom' || galleryZoom;
    const galleryOpen = overlay === 'gallery' || galleryZoom;
    const next = new Set();
    if (galleryOpen) next.add(gallery);
    if (zooming) next.add(lightbox);
    if (overlay === 'sides') next.add(modal);
    if (overlay === 'list') next.add(listDialog);
    syncScrollLocks(next);

    if ((overlay === 'list') !== listDialog.open) cancelFlights();
    if (overlay === 'list' && !listDialog.open) listDialog.showModal();
    if (overlay !== 'list' && listDialog.open) listDialog.close();
    positionUndo();
    if (overlay === 'sides') renderRecommendations(current.itemId);
    modal.style.display = overlay === 'sides' ? 'flex' : 'none';
    if (overlay === 'sides') {
        modal.querySelector('.modal-card').scrollTop = 0;
        modal.querySelector('.close-modal').focus({ preventScroll: true });
    }
    toggleGallery(galleryOpen, galleryZoom);
    lightbox.style.display = zooming ? 'flex' : 'none';
    if (zooming) {
        const zoom = document.getElementById('lightbox-img');
        const photo = galleryZoom
            ? Array.from(gallery.querySelectorAll('.gallery-card')).find(card => card.dataset.src === current.src)?.firstElementChild
            : document.querySelector('.detail-image-box img');
        if (!photo) {
            requestBack();
            return;
        }
        zoom.src = photo.src;
        zoom.alt = photo.alt;
        lightbox.querySelector('.close-modal').focus({ preventScroll: true });
    }
}

function requestBack() {
    if (!current || backPending) return;
    backPending = true;
    history.back();
}

function openOverlay(view, src) {
    if (backPending || current?.view === view) return;
    // Overlay entries retain only the identifiers needed to restore their background.
    current = { ...current, view };
    if (src) current.src = src;
    history.pushState(current, '');
    showOverlay(view);
}

export function openGallery() {
    openOverlay('gallery');
}

export function zoomGalleryPhoto(button) {
    zoomTrigger = button;
    openOverlay('gallery-zoom', button.dataset.src);
}

export function showDetail(itemId, replace = false) {
    if (backPending) return;
    const item = getLanguage().menu.byId.get(itemId);
    if (!item) return;
    current = { view: 'detail', itemId, catKey: item.category };
    if (replace) history.replaceState(current, '');
    else history.pushState(current, '');
    showOverlay(null);
    renderDetail(itemId);
}

export function refreshDetail() {
    if (!current?.itemId || resetting) return false;
    renderDetail(current.itemId);
    showOverlay(current.view);
    return true;
}

// Search/category changes leave the entire chain, including a recommended side.
// Traverse one entry per popstate so detail records need no navigation depth.
export function resetDetails(onReturn) {
    if (!current) return false;
    resetting = true;
    afterReset = onReturn;
    showOverlay(null);
    requestBack();
    return true;
}

export function bindModals(readLanguage, returnToList) {
    getLanguage = readLanguage;
    initList(requestBack);
    gallery.addEventListener('click', event => {
        if (event.target === gallery || event.target.closest('.close-modal')) requestBack();
    });
    listBar.addEventListener('click', () => openOverlay('list'));
    document.getElementById('list-close').addEventListener('click', requestBack);
    listDialog.addEventListener('cancel', event => {
        event.preventDefault();
        requestBack();
    });
    listDialog.addEventListener('click', event => {
        if (event.target !== listDialog) return;
        const box = listDialog.getBoundingClientRect();
        if (event.clientX < box.left || event.clientX > box.right ||
            event.clientY < box.top || event.clientY > box.bottom) requestBack();
    });
    window.addEventListener('keydown', event => {
        if (event.key === 'Escape' && current && !event.repeat) {
            event.preventDefault();
            requestBack();
        }
    });
    function restore(state) {
        backPending = false;
        const previous = current;
        current = state?.view ? state : null;
        if (current?.itemId && !getLanguage().menu.byId.has(current.itemId)) current = null;
        if (resetting) {
            if (current) return requestBack();
            resetting = false;
            if (afterReset) requestAnimationFrame(afterReset);
            afterReset = null;
            return;
        }
        if (current?.view === 'list' && listBar.hidden) return requestBack();
        if (current?.itemId !== previous?.itemId) {
            if (current?.itemId) renderDetail(current.itemId);
            else returnToList();
        }
        const hadOverlay = scrollLocks.size > 0;
        showOverlay(current?.view);
        if (hadOverlay && !scrollLocks.size && previous?.itemId === current?.itemId) {
            // History can restore an older scroll offset after popstate has finished.
            const destination = current;
            const position = savedScroll;
            requestAnimationFrame(() => {
                if (current === destination && !scrollLocks.size) window.scrollTo(position);
            });
        }
    }
    window.addEventListener('popstate', event => restore(event.state));
    if (history.state?.view) restore(history.state);

    modal.addEventListener('click', event => {
        const side = event.target.closest('[data-side]');
        if (side) {
            showDetail(side.dataset.side, true);
        } else if (event.target === modal || event.target.closest('.close-modal')) {
            requestBack();
        }
    });
    lightbox.addEventListener('click', requestBack);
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
    backButton.addEventListener('click', requestBack);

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
