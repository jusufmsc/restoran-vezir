export function updateOpenStatus(labels) {
    const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/Sarajevo', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
    }).formatToParts(new Date());
    const hour = Number(parts.find(part => part.type === 'hour').value);
    const minute = Number(parts.find(part => part.type === 'minute').value);
    const isOpen = hour >= 7 && hour < 23;
    const closingSoon = hour === 22 && minute >= 30;
    const badge = document.getElementById('open-status');
    badge.classList.toggle('open', isOpen && !closingSoon);
    badge.classList.toggle('closing-soon', closingSoon);
    badge.classList.toggle('closed', !isOpen);
    const openLabel = closingSoon ? labels.closingSoon || labels.open : labels.open;
    document.getElementById('status-text').textContent = isOpen ? openLabel : labels.closed;
}
