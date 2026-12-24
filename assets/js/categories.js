import { categories } from './data/catalog.js';

const ACTIVATION_OFFSET_PX = 32;
const END_TOLERANCE_PX = 2;
const NAVIGATION_TIMEOUT_MS = 1200;
const SCROLL_IDLE_MS = 120;

const nav = document.querySelector('.categories-nav');
const toolbar = document.querySelector('.menu-toolbar');
const track = nav.querySelector('.category-track');
const activePill = track.querySelector('.active-pill');
const hoverPill = track.querySelector('.hover-pill');
const buttons = Object.keys(categories).map(key => {
    const button = document.createElement('button');
    button.type = 'button';
    button.id = 'btn-' + key;
    button.dataset.category = key;
    button.className = 'cat-btn';
    track.append(button);
    return button;
});
const list = document.getElementById('items-container');
const topBar = document.querySelector('.top-bar');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
let active = buttons[0];
active.classList.add('active');
let hovered;
let observer;
let sections = [];
let resumeTimer;
let activationLine;

export function activeCategory() {
    return active.dataset.category;
}

function place(pill, button) {
    // Both rectangles move with the scroller, so scrollLeft cancels out even in RTL.
    const bounds = track.getBoundingClientRect();
    const tab = button.getBoundingClientRect();
    const x = document.documentElement.dir === 'rtl' ? tab.right - bounds.right : tab.left - bounds.left;
    pill.style.width = tab.width + 'px';
    pill.style.transform = 'translate3d(' + x + 'px, 0, 0)';
}

function centerActive() {
    const bounds = nav.getBoundingClientRect();
    const tab = active.getBoundingClientRect();
    nav.scrollBy?.({
        left: tab.left + tab.width / 2 - bounds.left - bounds.width / 2,
        behavior: reduced.matches ? 'instant' : 'smooth',
    });
}

function activate(button) {
    active.classList.remove('active');
    active.removeAttribute('aria-current');
    active = button;
    active.classList.add('active');
    active.setAttribute('aria-current', 'location');
    place(activePill, active);
    centerActive();
}

function syncSection() {
    if (resumeTimer || !sections.length) return;
    const atEnd = window.scrollY + innerHeight >= document.documentElement.scrollHeight - END_TOLERANCE_PX;
    let section = sections[0];
    for (const candidate of sections) {
        if (!atEnd && candidate.getBoundingClientRect().top > activationLine) break;
        section = candidate;
    }
    const button = document.getElementById('btn-' + section.dataset.category);
    if (button !== active) activate(button);
}

function observeSections() {
    if (typeof IntersectionObserver !== 'function') return;
    observer?.disconnect();
    sections = [...list.querySelectorAll('.menu-category')];
    if (!sections.length) return;
    const offset = topBar.offsetHeight + toolbar.offsetHeight;
    activationLine = Math.min(innerHeight - 2, offset + ACTIVATION_OFFSET_PX);
    // A thin band below the sticky bars catches crossings in either direction.
    const bottom = innerHeight - activationLine - 1;
    observer = new IntersectionObserver(syncSection, {
        rootMargin: '-' + activationLine + 'px 0px -' + bottom + 'px 0px',
    });
    sections.forEach(section => observer.observe(section));
    syncSection();
}

function refreshLayout() {
    const style = document.documentElement.style;
    style.setProperty('--top-bar-h', topBar.getBoundingClientRect().height + 'px');
    style.setProperty('--categories-h', toolbar.getBoundingClientRect().height + 'px');
    place(activePill, active);
    if (hovered) place(hoverPill, hovered);
    centerActive();
    observeSections();
}

function resumeSpy() {
    clearTimeout(resumeTimer);
    resumeTimer = null;
    syncSection();
}

export function initCategories(onSelect) {
    active.setAttribute('aria-current', 'location');
    for (const button of buttons) {
        button.addEventListener('pointerenter', event => {
            if (!finePointer.matches || event.pointerType === 'touch') return;
            hovered = button;
            place(hoverPill, button);
            hoverPill.classList.add('visible');
        });
        button.addEventListener('click', () => {
            clearTimeout(resumeTimer);
            resumeTimer = setTimeout(resumeSpy, NAVIGATION_TIMEOUT_MS);
            activate(button);
            function scrollToCategory() {
                if (active !== button) return;
                const section = list.querySelector('[data-category="' + activeCategory() + '"]');
                section?.scrollIntoView({ block: 'start', behavior: reduced.matches ? 'instant' : 'smooth' });
            }
            onSelect(activeCategory(), scrollToCategory);
        });
    }
    nav.addEventListener('pointerleave', () => {
        hovered = null;
        hoverPill.classList.remove('visible');
    });
    window.addEventListener('scroll', () => {
        if (resumeTimer) {
            clearTimeout(resumeTimer);
            resumeTimer = setTimeout(resumeSpy, SCROLL_IDLE_MS);
        } else if (window.scrollY + innerHeight >= document.documentElement.scrollHeight - END_TOLERANCE_PX ||
                   active === buttons[buttons.length - 1]) {
            syncSection();
        }
    }, { passive: true });

    if (typeof MutationObserver === 'function') {
        new MutationObserver(observeSections).observe(list, { childList: true });
        new MutationObserver(refreshLayout).observe(track, { childList: true, characterData: true, subtree: true });
    }
    if (typeof ResizeObserver === 'function') {
        const resize = new ResizeObserver(refreshLayout);
        for (const element of [topBar, toolbar, track, ...buttons]) resize.observe(element, { box: 'border-box' });
    }
    // The scroller changes width during expansion. Recenter once it settles.
    toolbar.addEventListener('transitionend', event => {
        if (event.target.classList.contains('search-box') && /^(inline-size|width)$/.test(event.propertyName)) {
            centerActive();
        }
    });
    window.addEventListener('resize', refreshLayout);
    document.fonts?.ready.then(refreshLayout);
    refreshLayout();
}
