import { setPhoto } from './photo.js';
import { images } from './data/images.js';
import { positionAnnouncements } from './announce.js';
import { setPrice } from './currency.js';
import { createAddButton, initList } from './estimate.js';
import { positionUndo } from './estimate/undo.js';
import { cancelFlights } from './estimate/fly.js';

const modal = document.getElementById('recommendation-modal');
const lightbox = document.getElementById('image-lightbox');
const listDialog = document.getElementById('list-modal');
const listBar = document.getElementById('list-bar');
const gallery = document.getElementById('gallery-modal');
const triggers = new Map();

function openDialog(dialog, trigger) {
    if (dialog.open) return;
    triggers.set(dialog, trigger);
    dialog.showModal();
    dialog.querySelector('.close-modal').focus({ preventScroll: true });
}

function closeDialog(dialog) {
    const trigger = triggers.get(dialog);
    triggers.delete(dialog);
    dialog.close();
    if (trigger?.isConnected) trigger.focus({ preventScroll: true });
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
        button.addEventListener('click', () => showDetail(sideId, true));
        const icon = element('span', 'side-icon', sideIcons[sideId]);
        icon.setAttribute('aria-hidden', 'true');
        const price = element('bdi', 'side-price');
        setPrice(price, side.priceFeninga);
        button.append(icon, element('span', '', side.name), price);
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

function showOverlay(overlay, trigger) {
    const galleryZoom = overlay === 'gallery-zoom';
    const zooming = overlay === 'zoom' || galleryZoom;
    const galleryOpen = overlay === 'gallery' || galleryZoom;
    const next = new Set();
    if (galleryOpen) next.add(gallery);
    if (zooming) next.add(lightbox);
    if (overlay === 'sides') next.add(modal);
    if (overlay === 'list') next.add(listDialog);
    if (next.has(listDialog) !== listDialog.open) cancelFlights();
    // Close the top dialog first, so a gallery photo returns focus to its grid cell.
    for (const dialog of [...scrollLocks].reverse()) {
        if (!next.has(dialog)) closeDialog(dialog);
    }
    syncScrollLocks(next);

    if (next.has(listDialog)) openDialog(listDialog, listBar);
    positionUndo();
    if (next.has(modal)) {
        renderRecommendations(current.itemId);
        modal.querySelector('.modal-card').scrollTop = 0;
        openDialog(modal, document.querySelector('.side-rec-btn'));
    }
    positionAnnouncements(modal.open ? modal : listDialog);
    if (galleryOpen) openDialog(gallery, trigger || document.getElementById('gallery-all'));
    if (zooming) {
        const source = galleryZoom
            ? Array.from(gallery.querySelectorAll('.gallery-card')).find(card => card.dataset.src === current.src)
            : document.querySelector('button.detail-image-box');
        const photo = source?.querySelector('img');
        if (!photo) return requestBack();
        const zoom = document.getElementById('lightbox-img');
        const src = source.dataset.src;
        const info = images[src];
        if (info) {
            zoom.width = info.width;
            zoom.height = info.height;
        } else {
            zoom.removeAttribute('width');
            zoom.removeAttribute('height');
        }
        setPhoto(zoom, src, '90vw');
        zoom.alt = photo.alt;
        openDialog(lightbox, source);
    }
}

function requestBack() {
    if (!current || backPending) return;
    backPending = true;
    history.back();
}

function openOverlay(view, trigger) {
    if (backPending || current?.view === view) return;
    // Overlay entries retain only the identifiers needed to restore their background.
    current = { ...current, view };
    if (view === 'gallery-zoom') current.src = trigger.dataset.src;
    history.pushState(current, '');
    showOverlay(view, trigger);
}

export function openGallery(trigger) {
    openOverlay('gallery', trigger);
}

export function zoomGalleryPhoto(button) {
    openOverlay('gallery-zoom', button);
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
    renderDetail(current.itemId, false);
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
    listBar.addEventListener('click', () => openOverlay('list'));
    for (const dialog of [modal, lightbox, gallery, listDialog]) {
        dialog.addEventListener('cancel', event => {
            event.preventDefault();
            requestBack();
        });
        dialog.addEventListener('click', event => {
            if (event.target.closest('.close-modal') || dialog === lightbox) return requestBack();
            if (event.target !== dialog) return;
            // The three full-screen dialogs surround a card. The list is the card.
            if (dialog === listDialog) {
                const box = dialog.getBoundingClientRect();
                if (event.clientX >= box.left && event.clientX <= box.right &&
                    event.clientY >= box.top && event.clientY <= box.bottom) return;
            }
            requestBack();
        });
    }
    lightbox.addEventListener('keydown', event => {
        // The close button is the only tab stop in the lightbox.
        if (event.key === 'Tab') event.preventDefault();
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
            else {
                returnToList();
                const row = document.getElementById('dish-' + previous.itemId);
                // Let history restore the scroll offset before revealing the rebuilt row.
                requestAnimationFrame(() => {
                    if (row?.isConnected && !current) {
                        row.focus({ preventScroll: true });
                        row.scrollIntoView({ block: 'nearest', behavior: 'instant' });
                    }
                });
            }
        }
        const hadOverlay = scrollLocks.size > 0;
        showOverlay(current?.view);
        if (hadOverlay && !scrollLocks.size && previous?.itemId === current?.itemId) {
            // Fragment history can reset both scroll and focus after popstate.
            const destination = current;
            const position = savedScroll;
            const returnTarget = document.activeElement;
            requestAnimationFrame(() => {
                if (current !== destination || scrollLocks.size) return;
                if (document.activeElement === document.body && returnTarget?.isConnected) {
                    returnTarget.focus({ preventScroll: true });
                }
                window.scrollTo(position);
            });
        }
    }
    window.addEventListener('popstate', event => restore(event.state));
    if (history.state?.view) restore(history.state);
}

function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
}

function detailPhoto(item, labels) {
    const image = document.createElement('img');
    image.decoding = 'async';
    image.width = 180;
    image.height = 140;
    function logo() {
        image.removeAttribute('srcset');
        image.removeAttribute('sizes');
        const box = element('div', 'detail-image-box');
        image.alt = labels.logoAlt;
        image.src = './assets/images/logo.webp';
        box.append(image);
        return box;
    }
    if (!item.img) return logo();

    const button = element('button', 'detail-image-box');
    button.type = 'button';
    button.setAttribute('aria-label', labels.zoomTitle.replace('{name}', item.name));
    button.setAttribute('aria-haspopup', 'dialog');
    button.setAttribute('aria-controls', lightbox.id);
    button.addEventListener('click', () => openOverlay('zoom'));
    image.alt = item.name;
    image.addEventListener('error', () => button.replaceWith(logo()), { once: true });
    button.dataset.src = item.img;
    setPhoto(image, item.img, '(max-width: 768px) 90vw, 180px');
    button.append(image, element('span', 'zoom-hint', labels.zoomHint));
    return button;
}

function renderDetail(id, entering = true) {
    const { menu, labels: t } = getLanguage();
    const item = menu.byId.get(id);
    const container = document.getElementById('items-container');
    const heading = document.getElementById('active-category-name');
    heading.hidden = false;
    heading.textContent = menu.categories[item.category];
    const backButton = element('button', 'back-btn', t.backBtn);
    backButton.addEventListener('click', requestBack);

    const view = element('div', 'detail-view');
    const info = element('div', 'detail-info');
    const title = element('h3', '', item.name);
    title.tabIndex = -1;
    const price = element('div', 'detail-price');
    setPrice(price, item.priceFeninga);
    info.append(
        title,
        price,
        element('p', 'detail-desc', item.desc)
    );

    info.append(createAddButton(item, { detail: true }));

    if (item.sideIds.length) {
        const sideButton = element('button', 'side-rec-btn', t.sideRecBtn);
        sideButton.type = 'button';
        sideButton.setAttribute('aria-haspopup', 'dialog');
        sideButton.setAttribute('aria-controls', modal.id);
        sideButton.addEventListener('click', () => openOverlay('sides'));
        info.append(sideButton);
    }

    view.append(info, detailPhoto(item, t));
    container.replaceChildren(backButton, view);
    if (!entering) return;
    title.focus({ preventScroll: true });
    document.querySelector('.menu-display').scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
        block: 'start',
    });
}
