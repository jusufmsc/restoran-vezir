const status = document.getElementById('announcements');

// Native modal dialogs make all nodes outside the dialog inert.
export function positionAnnouncements(listDialog) {
    const host = listDialog.open ? listDialog : document.body;
    if (status.parentElement !== host) {
        status.textContent = '';
        host.append(status);
    }
}

export function announce(message) {
    // Loading another search dictionary may produce the same result count.
    if (status.textContent !== message) status.textContent = message;
}
