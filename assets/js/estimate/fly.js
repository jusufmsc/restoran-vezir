const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
const icon = document.getElementById('basket-icon');
const badge = document.getElementById('list-count');
const flights = new Set();
const FLIGHT_DURATION_MS = 400;
const CLEANUP_GRACE_MS = 200;
const MIN_LIFT_PX = 40;
const MAX_LIFT_PX = 120;
const LIFT_RATIO = 0.22;

export function inFlightCount() {
    return flights.size;
}

function pop() {
    if (motion.matches) return;
    for (const target of [icon, badge]) {
        target.getAnimations?.().forEach(animation => animation.cancel());
        target.animate?.([
            { transform: 'scale(1)' },
            { transform: 'scale(1.26)', offset: 0.35 },
            { transform: 'scale(1)' },
        ], { duration: 240, easing: 'ease-out' });
    }
}

function center(element) {
    const rect = element.getBoundingClientRect();
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
}

function arc(start, end) {
    const lift = Math.min(MAX_LIFT_PX, Math.max(MIN_LIFT_PX, Math.hypot(end.x - start.x, end.y - start.y) * LIFT_RATIO));
    return Array.from({ length: 17 }, (_, i) => {
        const t = i / 16;
        const x = start.x + (end.x - start.x) * t;
        const y = start.y + (end.y - start.y) * t - 4 * lift * t * (1 - t);
        return { transform: `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${1 - 0.55 * t})` };
    });
}

export function flyToBasket(id, button, host, onEnd) {
    if (motion.matches || !button.animate) return;
    const dot = document.createElement('span');
    dot.className = 'basket-dot';
    dot.setAttribute('aria-hidden', 'true');
    const frames = arc(center(button), center(icon));
    host.append(dot);

    function finish(landed) {
        if (!flights.delete(flight)) return;
        clearTimeout(flight.timer);
        dot.remove();
        onEnd?.();
        if (landed) pop();
    }

    const flight = {
        id,
        cancel() {
            finish(false);
            flight.animation?.cancel();
        },
    };
    flights.add(flight);
    try {
        flight.animation = dot.animate(frames, { duration: FLIGHT_DURATION_MS, easing: 'cubic-bezier(.3,0,.5,1)' });
        flight.animation.onfinish = () => finish(true);
        flight.animation.oncancel = () => finish(false);
        flight.timer = setTimeout(flight.cancel, FLIGHT_DURATION_MS + CLEANUP_GRACE_MS);
    } catch {
        flight.cancel();
    }
}

export function cancelFlights(id, amount = Infinity) {
    for (const flight of flights) {
        if (id !== undefined && flight.id !== id) continue;
        flight.cancel();
        if (--amount === 0) break;
    }
}

motion.addEventListener?.('change', () => {
    if (!motion.matches) return;
    cancelFlights();
    for (const target of [icon, badge, ...document.querySelectorAll('.squeeze')]) {
        target.getAnimations?.().forEach(animation => animation.cancel());
    }
});
window.addEventListener('pagehide', () => cancelFlights());

export function squeezeButton(button) {
    button.classList.add('squeeze');
    let animation;
    function squeeze() {
        if (motion.matches) return;
        animation?.cancel();
        animation = button.animate?.([
            { transform: 'scale(1)', easing: 'ease-out' },
            { transform: 'scale(0.86)', offset: 80 / 340, easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)' },
            { transform: 'scale(1)' },
        ], 340);
    }
    button.addEventListener('pointerdown', event => {
        if (event.button === 0) squeeze();
    });
    button.addEventListener('click', event => {
        if (event.detail === 0) squeeze();
    });
    return button;
}
