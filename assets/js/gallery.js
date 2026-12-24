import { setPhoto } from './photo.js';
import { openGallery, zoomGalleryPhoto } from './details.js';

const MIN_CARDS_PER_GROUP = 8;
const SECONDS_PER_CARD = 4;

const section = document.getElementById('gallery');
const track = section.querySelector('.gallery-track');
const strip = section.querySelector('.gallery-window');
const toggle = document.getElementById('gallery-motion');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const grid = document.querySelector('.gallery-grid');
const photos = new Map();
let names;
let labels;
let paused = false;

function updateMotion() {
    toggle.hidden = reduced.matches;
    toggle.setAttribute('aria-pressed', String(paused));
    toggle.firstElementChild.textContent = paused ? '▶' : 'Ⅱ';
    toggle.title = paused ? labels.galleryPlay : labels.galleryPause;
    toggle.setAttribute('aria-label', toggle.title);
    track.classList.toggle('paused', paused);
}

export function localizeGallery(menu, translations) {
    labels = translations;
    updateMotion();
    strip.setAttribute('aria-label', labels.galleryOpen);
    names = new Map();
    for (const groups of Object.values(menu.items)) {
        for (const group of groups) {
            for (const item of group.items) {
                if (item.img) names.set(item.img, item.name);
            }
        }
    }
    document.getElementById('gallery-title').textContent = labels.galleryTitle;
    document.getElementById('gallery-all').textContent = labels.galleryAll;
    document.getElementById('gallery-heading').textContent = labels.galleryModal;
    document.querySelectorAll('#gallery-modal .close-modal, #image-lightbox .close-modal')
        .forEach(button => button.setAttribute('aria-label', labels.galleryClose));
    if (photos.size && !grid.childElementCount) renderGallery();
    else document.querySelectorAll('.gallery-card').forEach(labelCard);
}

function labelCard(tile) {
    const photo = photos.get(tile.dataset.src);
    const alt = names.get(photo.src) || photo.alt || photo.name || labels.galleryTitle;
    tile.dir = document.documentElement.dir;
    tile.firstElementChild.alt = alt;
    if (tile.matches('button')) tile.setAttribute('aria-label', labels.galleryZoom + ' · ' + alt);
}

function card(src, interactive) {
    const tile = document.createElement(interactive ? 'button' : 'span');
    if (interactive) {
        tile.type = 'button';
        tile.setAttribute('aria-haspopup', 'dialog');
        tile.setAttribute('aria-controls', 'image-lightbox');
        tile.addEventListener('click', () => zoomGalleryPhoto(tile));
    }
    tile.className = 'gallery-card';
    tile.dataset.src = src;
    const image = document.createElement('img');
    image.width = 320;
    image.height = 240;
    image.loading = 'lazy';
    setPhoto(image, src, interactive ? '(max-width: 600px) 42vw, 220px' : 'clamp(140px, 22vw, 210px)', 600);
    tile.append(image);
    return tile;
}

function renderGallery() {
    section.hidden = !photos.size;
    grid.replaceChildren();
    track.replaceChildren();
    if (!photos.size) return;
    // Every preview opens the same gallery. Use one tab stop for the entire strip.
    const group = document.createElement('span');
    group.className = 'gallery-group';
    // At least eight 140px cards per half cover the 1000px viewport even with one photo.
    const repetitions = Math.ceil(MIN_CARDS_PER_GROUP / photos.size);
    for (let i = 0; i < repetitions; i++) {
        for (const src of photos.keys()) {
            const preview = card(src, false);
            if (i) preview.setAttribute('aria-hidden', 'true');
            group.append(preview);
            if (!i) grid.append(card(src, true));
        }
    }
    const copy = group.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    copy.inert = true;
    track.style.animationDuration = group.childElementCount * SECONDS_PER_CARD + 's';
    track.append(group, copy);
    document.querySelectorAll('.gallery-card').forEach(labelCard);
}

function removeBrokenPhoto(event) {
    const button = event.target.closest('.gallery-card');
    if (!button || !photos.delete(button.dataset.src)) return;
    const focused = grid.contains(document.activeElement) && document.activeElement.dataset.src === button.dataset.src;
    for (const tile of document.querySelectorAll('.gallery-card')) {
        if (tile.dataset.src === button.dataset.src) tile.remove();
    }
    if (focused) document.querySelector('#gallery-modal .close-modal').focus();
    section.hidden = !photos.size;
    if (!photos.size) return;
    for (const group of track.children) {
        // Refill short loops without replacing surviving cards or their listeners.
        const originals = [...group.children].slice(0, photos.size);
        while (group.childElementCount < MIN_CARDS_PER_GROUP) {
            for (const tile of originals) {
                const clone = tile.cloneNode(true);
                clone.setAttribute('aria-hidden', 'true');
                group.append(clone);
            }
        }
    }
    track.style.animationDuration = track.firstElementChild.childElementCount * SECONDS_PER_CARD + 's';
}

export async function initGallery() {
    section.addEventListener('error', removeBrokenPhoto, true);
    grid.addEventListener('error', removeBrokenPhoto, true);
    toggle.addEventListener('click', () => {
        paused = !paused;
        updateMotion();
    });
    reduced.addEventListener?.('change', updateMotion);
    for (const trigger of [strip, document.getElementById('gallery-all')]) {
        trigger.addEventListener('click', () => openGallery(trigger));
    }

    try {
        const response = await fetch('./assets/data/gallery.json');
        if (!response.ok) throw Error('HTTP ' + response.status);
        const entries = await response.json();
        if (!Array.isArray(entries)) throw Error('Expected an array');
        for (const entry of entries) {
            const src = entry?.src;
            if (typeof src !== 'string' || !/^\.\/assets\/images\/(?:gallery\/)?[^/\\?#]+\.(webp|jpe?g|png)$/i.test(src) ||
                ['alt', 'name'].some(key => entry[key] != null && typeof entry[key] !== 'string')) {
                console.warn('Invalid gallery.json entry', entry);
                continue;
            }
            photos.set(src, entry);
        }
    } catch (error) {
        console.warn('Could not load gallery.json', error);
        return;
    }
    if (labels) renderGallery();
}
