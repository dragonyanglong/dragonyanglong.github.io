const groupHeader = document.querySelector('.group-header');
const menuToggle = groupHeader.querySelector('.group-menu-toggle');

menuToggle.hidden = false;

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
});

groupHeader.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true' && menuToggle.offsetWidth) {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.focus();
  }
});
