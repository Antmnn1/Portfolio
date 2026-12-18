const savedTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-bs-theme', savedTheme);

function updateIcon(theme) {
    const icon = document.querySelector('.dark-light-mode i');
    if (!icon) return;
    icon.classList.toggle('bi-moon', theme === 'light');
    icon.classList.toggle('bi-sun', theme === 'dark');
}

function updateFace(theme) {
    const face = document.getElementById('volto');
    if (!face) return;
    face.src = theme === 'dark' ? face.dataset.dark : face.dataset.light;
}

function darkLightMode() {
    const html = document.documentElement;
    const newTheme = html.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark';

    html.setAttribute('data-bs-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateIcon(newTheme);
    updateFace(newTheme);
}

document.addEventListener('DOMContentLoaded', () => {
    updateIcon(savedTheme);
    updateFace(savedTheme);
});