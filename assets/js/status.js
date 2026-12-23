export function updateOpenStatus(labels) {
    const hour = Number(new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/Sarajevo', hour: '2-digit', hourCycle: 'h23'
    }).format(new Date()));
    const isOpen = hour >= 7 && hour < 23;
    const badge = document.getElementById('open-status');
    badge.classList.toggle('open', isOpen);
    badge.classList.toggle('closed', !isOpen);
    document.getElementById('status-text').textContent = isOpen ? labels.open : labels.closed;
}
