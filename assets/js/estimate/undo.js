const UNDO_DURATION_MS = 8000;
const undoLayer = document.getElementById('undo-layer');
const toast = undoLayer.querySelector('.undo-toast');
const progress = toast.querySelector('.undo-progress');
const dialog = document.getElementById('list-modal');
const bar = document.getElementById('list-bar');
let timer = null;
let remaining = 0;
let started;
let hovered = false;
let focused = false;
let obscured = false;
let expire;

function timeLeft() {
    return timer === null ? remaining : Math.max(0, remaining - (performance.now() - started));
}

function syncCountdown() {
    if (undoLayer.hidden) return;
    const paused = hovered || focused || obscured;
    progress.style.animationPlayState = paused ? 'paused' : 'running';
    if (paused && timer !== null) {
        remaining = timeLeft();
        clearTimeout(timer);
        timer = null;
    } else if (!paused && timer === null) {
        started = performance.now();
        timer = setTimeout(() => {
            dismissUndo();
            expire();
        }, remaining);
    }
}

toast.addEventListener('pointerenter', event => {
    hovered = event.pointerType !== 'touch';
    syncCountdown();
});
toast.addEventListener('pointerleave', () => {
    hovered = false;
    syncCountdown();
});
toast.addEventListener('focusin', () => {
    focused = true;
    syncCountdown();
});
toast.addEventListener('focusout', event => {
    focused = toast.contains(event.relatedTarget);
    syncCountdown();
});

export function setUndoObscured(value) {
    if (obscured === value) return;
    obscured = value;
    syncCountdown();
}

export function dismissUndo() {
    clearTimeout(timer);
    timer = null;
    undoLayer.hidden = true;
    dialog.style.removeProperty('--undo-space');
}

export function showUndo(onExpire) {
    dismissUndo();
    expire = onExpire;
    remaining = UNDO_DURATION_MS;
    undoLayer.style.setProperty('--undo-duration', remaining + 'ms');
    undoLayer.style.setProperty('--undo-delay', '0ms');
    // Reset the progress animation even for consecutive removals.
    void undoLayer.offsetWidth;
    undoLayer.hidden = false;
    hovered = false;
    focused = toast.contains(document.activeElement);
    syncCountdown();
}

// A native modal makes elements outside it inert, even with a higher z-index.
export function positionUndo() {
    if (undoLayer.hidden) return;
    const host = dialog.open ? dialog : document.body;
    if (undoLayer.parentElement !== host) {
        undoLayer.style.setProperty('--undo-delay', (timeLeft() - UNDO_DURATION_MS) + 'ms');
        host.append(undoLayer);
        hovered = false;
        focused = toast.contains(document.activeElement);
        syncCountdown();
    }
    let bottom = bar.offsetHeight;
    if (!dialog.open) {
        const links = Array.from(document.querySelectorAll('.site-footer a'),
            link => link.getBoundingClientRect()).sort((a, b) => b.bottom - a.bottom);
        for (const rect of links) {
            if (rect.top < innerHeight && rect.bottom > innerHeight - bottom - undoLayer.offsetHeight - 20) {
                bottom = Math.max(bottom, innerHeight - rect.top);
            }
        }
    }
    undoLayer.style.setProperty('--undo-bottom', bottom + 'px');
    dialog.style.setProperty('--undo-space', (bar.offsetHeight + undoLayer.offsetHeight + 24) + 'px');
}

export function initUndoLayout() {
    window.addEventListener('resize', positionUndo);
    window.addEventListener('scroll', positionUndo, { passive: true });
    if (typeof ResizeObserver === 'function') {
        const observer = new ResizeObserver(positionUndo);
        observer.observe(bar);
        observer.observe(undoLayer);
    }
}
