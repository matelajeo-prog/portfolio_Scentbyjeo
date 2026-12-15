
document.querySelector('#year').textContent = new Date().getFullYear();

const menuToggle = document.querySelector('#menuToggle');
const navMenu = document.querySelector('#navigation');

menuToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
});


navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
    });
});
