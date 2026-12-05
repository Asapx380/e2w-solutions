export function init() {
  const menuToggle = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('#navegacao');

  function closeMenu() {
    navigation.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }

  menuToggle.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') === 'true';
    navigation.classList.toggle('is-open', !open);
    menuToggle.setAttribute('aria-expanded', String(!open));
  });
  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menuToggle.focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (!event.target.closest('.header')) closeMenu();
  });
  window.matchMedia('(min-width: 801px)').addEventListener('change', (event) => {
    if (event.matches) closeMenu();
  });

  document.querySelector('#year').textContent = String(new Date().getFullYear());

  document.documentElement.classList.add('navigation-ready');
}
