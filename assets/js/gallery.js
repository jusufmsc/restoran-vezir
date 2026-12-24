import { openGallery, zoomGalleryPhoto } from './details.js';

const MIN_CARDS_PER_GROUP = 8;
const SECONDS_PER_CARD = 4;

const section = document.getElementById('gallery');
const track = section.querySelector('.gallery-track');
const grid = document.querySelector('.gallery-grid');
const photos = new Map();
let names;
let labels;

export function localizeGallery(menu, translations) {
    labels = translations;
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

function labelCard(button) {
    const photo = photos.get(button.dataset.src);
    const alt = names.get(photo.src) || photo.alt || photo.name || labels.galleryTitle;
    // Only the moving strip uses physical LTR coordinates.
    button.dir = document.documentElement.dir;
    button.firstElementChild.alt = alt;
    const action = button.closest('.gallery-grid') ? labels.galleryZoom : labels.galleryOpen;
    button.setAttribute('aria-label', action + ' · ' + alt);
}

function card(src, duplicate = false) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'gallery-card';
    button.dataset.src = src;
    if (duplicate) {
        button.setAttribute('aria-hidden', 'true');
        button.tabIndex = -1;
    }
    const image = document.createElement('img');
    image.width = 320;
    image.height = 240;
    image.loading = 'lazy';
    image.decoding = 'async';
    image.src = src;
    button.append(image);
    return button;
}

function renderGallery() {
    section.hidden = !photos.size;
    grid.replaceChildren();
    track.replaceChildren();
    if (!photos.size) return;
    const group = document.createElement('div');
    group.className = 'gallery-group';
    // At least eight 140px cards per half cover the 1000px viewport even with one photo.
    const repetitions = Math.ceil(MIN_CARDS_PER_GROUP / photos.size);
    for (let i = 0; i < repetitions; i++) {
        for (const src of photos.keys()) {
            group.append(card(src, i > 0));
            if (!i) grid.append(card(src));
        }
    }
    const copy = group.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    copy.querySelectorAll('button').forEach(button => {
        button.tabIndex = -1;
        button.setAttribute('aria-hidden', 'true');
    });
    track.style.animationDuration = group.childElementCount * SECONDS_PER_CARD + 's';
    track.append(group, copy);
    document.querySelectorAll('.gallery-card').forEach(labelCard);
}

function removeBrokenPhoto(event) {
    const button = event.target.closest('.gallery-card');
    if (button && photos.delete(button.dataset.src)) renderGallery();
}

export async function initGallery() {
    section.addEventListener('error', removeBrokenPhoto, true);
    grid.addEventListener('error', removeBrokenPhoto, true);
    section.addEventListener('click', event => {
        if (event.target.closest('button')) openGallery();
    });
    grid.addEventListener('click', event => {
        const button = event.target.closest('.gallery-card');
        if (button) zoomGalleryPhoto(button);
    });

    try {
        const response = await fetch('./assets/data/gallery.json');
        if (!response.ok) return;
        const entries = await response.json();
        if (!Array.isArray(entries)) return;
        for (const entry of entries) {
            const src = entry?.src;
            if (typeof src !== 'string' || !/^\.\/assets\/images\/(?:gallery\/)?[^/\\?#]+\.(webp|jpe?g|png)$/i.test(src)) continue;
            photos.set(src, entry);
        }
    } catch {
        // The menu remains usable when the optional manifest is offline or invalid.
        return;
    }
    if (labels) renderGallery();
}
