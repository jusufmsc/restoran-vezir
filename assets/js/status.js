const MINUTE_MS = 60_000;
const hours = {
    daily: { open: '07:00', close: '23:00' },
    // Same-day shifts, keyed by Sarajevo weekday. Use null for a closed day.
    overrides: {}, // e.g. { Sat: { open: '08:00', close: '20:00' }, Sun: null }
    closingSoonMinutes: 30,
};
const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const schedule = day => day in hours.overrides ? hours.overrides[day] : hours.daily;

let formatter;
function minutes(time) {
    const [hour, minute] = time.split(':').map(Number);
    return hour * 60 + minute;
}

function currentStatus(labels) {
    // Initialize once, after the first menu render.
    if (formatter === undefined) {
        formatter = new Intl.DateTimeFormat('en-GB', {
            timeZone: 'Europe/Sarajevo', weekday: 'short',
            hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
        });
    }
    const parts = formatter.formatToParts(new Date());
    const part = type => parts.find(p => p.type === type).value;
    const day = days.indexOf(part('weekday'));
    const now = Number(part('hour')) * 60 + Number(part('minute'));
    if (day < 0 || !Number.isFinite(now)) throw new Error('Invalid local time');
    const today = schedule(days[day]);
    if (today && now >= minutes(today.open) && now < minutes(today.close)) {
        const soon = minutes(today.close) - now <= hours.closingSoonMinutes;
        const text = soon ? labels.closingSoon : labels.open;
        return [soon ? 'closing-soon' : 'open', text.replace('{close}', today.close)];
    }
    const next = today && now < minutes(today.open) ? today : schedule(days[(day + 1) % 7]);
    return ['closed', next ? labels.closed.replace('{open}', next.open) : labels.closedDay];
}

export function updateOpenStatus(labels) {
    let status;
    try {
        status = formatter === null ? null : currentStatus(labels);
    } catch {
        formatter = null;
    }
    const [state, text] = status || ['', labels.unavailable];
    const badge = document.getElementById('open-status');
    for (const name of ['open', 'closing-soon', 'closed']) {
        badge.classList.toggle(name, state === name);
    }
    document.getElementById('status-text').textContent = text;
}

export function startOpenStatus(getLabels) {
    let timer;
    function refresh() {
        clearTimeout(timer);
        updateOpenStatus(getLabels());
        timer = setTimeout(refresh, MINUTE_MS - Date.now() % MINUTE_MS);
    }
    document.addEventListener('visibilitychange', () => {
        if (!document.hidden) refresh();
    });
    refresh();
}
