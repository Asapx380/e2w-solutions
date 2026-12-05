import { animateState, reducedMotion } from './motion.js';
export function init() {
  const header = document.querySelector('.header');
  let scrollFrame = 0;
  function updateHeader() {
    header.classList.toggle('is-scrolled', window.scrollY > 24);
    scrollFrame = 0;
  }
  window.addEventListener(
    'scroll',
    () => {
      if (!scrollFrame) scrollFrame = requestAnimationFrame(updateHeader);
    },
    { passive: true },
  );
  updateHeader();

  if ('IntersectionObserver' in window) {
    const processObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.65 },
    );
    document.querySelectorAll('.steps li').forEach((step) => processObserver.observe(step));

    const navLinks = [...document.querySelectorAll('#navegacao a:not(.button)')];
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const link = navLinks.find((item) => item.hash === `#${entry.target.id}`);
          if (!link) return;
          if (entry.isIntersecting) {
            navLinks.forEach((item) => item.removeAttribute('aria-current'));
            link.setAttribute('aria-current', 'location');
          } else link.removeAttribute('aria-current');
        });
      },
      { rootMargin: '-15% 0px -65% 0px', threshold: 0 },
    );
    navLinks.forEach((link) => sectionObserver.observe(document.querySelector(link.hash)));
  }


}
