import { animateState, reducedMotion } from './motion.js?v=fa8d9104817b';
export function init() {
  const header = document.querySelector('.header');
  let scrollFrame = 0;
  function updateHeader() {
    header.classList.toggle('is-scrolled', window.scrollY > 24);
    const distance = document.documentElement.scrollHeight - innerHeight;
    document.querySelector('.reading-progress').style.transform =
      `scaleX(${distance > 0 ? Math.min(1, Math.max(0, scrollY / distance)) : 0})`;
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
  window.addEventListener('resize', updateHeader);

  if ('IntersectionObserver' in window) {
    const reveals = new IntersectionObserver(
      (entries, observer) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animateState(
            entry.target,
            [
              {
                opacity: 0.35,
                transform:
                  'translateY(' +
                  getComputedStyle(document.documentElement)
                    .getPropertyValue('--reveal-distance')
                    .trim() +
                  ')',
              },
              { opacity: 1, transform: 'translateY(0)' },
            ],
            420,
            entry.target.matches('.segment, .steps li')
              ? Math.min([...entry.target.parentElement.children].indexOf(entry.target), 2) * 60
              : 0,
          );
          observer.unobserve(entry.target);
        }),
      { threshold: 0.12 },
    );
    document
      .querySelectorAll(
        '.segment, .section-heading, .steps li, .diagnostic-layout > div:first-child',
      )
      .forEach((el) => reveals.observe(el));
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
