// Navigation dropdowns (PD3): click to open, click again to close.
const toggles = document.querySelectorAll('.dropdown-toggle');

function setOpen(toggle, open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.nextElementSibling.classList.toggle('open', open);
}

function closeAll() {
    toggles.forEach((toggle) => setOpen(toggle, false));
}

toggles.forEach((toggle) => {
    toggle.addEventListener('click', () => {
        const wasOpen = toggle.getAttribute('aria-expanded') === 'true';
        closeAll();
        setOpen(toggle, !wasOpen);
    });
});

// Close after choosing a link or clicking anywhere else
document.addEventListener('click', (event) => {
    if (!event.target.closest('.dropdown-toggle')) {
        closeAll();
    }
});

// Keyboard users can close an open menu with Escape
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        const open = document.querySelector('.dropdown-toggle[aria-expanded="true"]');
        if (open) {
            closeAll();
            open.focus();
        }
    }
});