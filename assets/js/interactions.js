'use strict';

// Keep every presentation visible without JavaScript. Motion enhances state changes only.
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const motionEasing = 'cubic-bezier(0.16, 1, 0.3, 1)';

function animatePresentation(element, keyframes, duration = 320) {
  if (motionPreference.matches || typeof element.animate !== 'function') return;
  element.getAnimations().forEach((animation) => animation.cancel());
  element.animate(keyframes, { duration, easing: motionEasing });
}

const previewTabs = [...document.querySelectorAll('[data-preview]')];

function selectPreview(tab, moveFocus = false) {
  const selected = tab.dataset.preview;
  if (tab.getAttribute('aria-selected') === 'true') return;
  previewTabs.forEach((item) => {
    const active = item === tab;
    item.setAttribute('aria-selected', String(active));
    item.tabIndex = active ? 0 : -1;
    document.getElementById(item.getAttribute('aria-controls')).hidden = !active;
  });
  const panel = document.getElementById(`preview-${selected}`);
  animatePresentation(panel, [
    { opacity: 0.4, transform: `translateX(${selected === 'google' ? 12 : -12}px)` },
    { opacity: 1, transform: 'translateX(0)' },
  ]);
  if (moveFocus) tab.focus();
}

previewTabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectPreview(tab));
  tab.addEventListener('keydown', (event) => {
    let next;
    if (event.key === 'ArrowRight') next = (index + 1) % previewTabs.length;
    if (event.key === 'ArrowLeft') next = (index - 1 + previewTabs.length) % previewTabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = previewTabs.length - 1;
    if (next === undefined) return;
    event.preventDefault();
    selectPreview(previewTabs[next], true);
  });
});

const projectSuggestions = {
  site: {
    title: 'Vamos apresentar a sua empresa.',
    description:
      'Um site reúne seus serviços, sua história e seus canais de contato. Definimos juntos o conteúdo e o formato.',
    service: 'Criação de site',
  },
  google: {
    title: 'Vamos começar pelas informações do perfil.',
    description:
      'Revisamos os dados, os serviços e os canais de contato. Primeiro, conferimos se a empresa atende aos critérios do Google.',
    service: 'Configuração do perfil no Google',
  },
  complete: {
    title: 'Um projeto para conectar os dois.',
    description:
      'Organizamos o perfil e criamos um site com informações consistentes. A proposta define o que entra em cada etapa.',
    service: 'Google e site juntos',
  },
};
const needButtons = [...document.querySelectorAll('[data-need]')];
const guideResult = document.querySelector('.guide-result');

needButtons.forEach((button) => {
  button.addEventListener('click', () => {
    if (button.getAttribute('aria-pressed') === 'true') return;
    const suggestion = projectSuggestions[button.dataset.need];
    needButtons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
    document.querySelector('#guide-title').textContent = suggestion.title;
    document.querySelector('#guide-description').textContent = suggestion.description;
    document.querySelector('#guide-contact').dataset.service = suggestion.service;
    animatePresentation(guideResult, [{ opacity: 0.35 }, { opacity: 1 }], 240);
  });
});

// A short entrance introduces the demonstration; no looping or scroll-blocking effects.
const showcase = document.querySelector('.preview-stage');
animatePresentation(
  showcase,
  [
    { clipPath: 'inset(0 0 12% 0 round 10px)', transform: 'translateY(14px)' },
    { clipPath: 'inset(0 round 10px)', transform: 'translateY(0)' },
  ],
  650,
);

const steps = document.querySelector('.steps');
const header = document.querySelector('.header');
const navLinks = [...document.querySelectorAll('#navegacao a:not(.button)')];

if ('IntersectionObserver' in window) {
  const processObserver = new IntersectionObserver(
    (entries, observer) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      steps.classList.add('is-visible');
      observer.disconnect();
    },
    { threshold: 0.25 },
  );
  processObserver.observe(steps);

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const link = navLinks.find((item) => item.hash === `#${entry.target.id}`);
        if (!link) return;
        if (entry.isIntersecting) {
          navLinks.forEach((item) => item.removeAttribute('aria-current'));
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    },
    { rootMargin: '-15% 0px -65% 0px', threshold: 0 },
  );
  navLinks.forEach((link) => {
    const section = document.querySelector(link.hash);
    if (section) sectionObserver.observe(section);
  });
}

let pendingScrollFrame = false;
function updateHeader() {
  header.classList.toggle('is-scrolled', window.scrollY > 24);
  pendingScrollFrame = false;
}
window.addEventListener(
  'scroll',
  () => {
    if (pendingScrollFrame) return;
    pendingScrollFrame = true;
    window.requestAnimationFrame(updateHeader);
  },
  { passive: true },
);
updateHeader();

motionPreference.addEventListener('change', () => {
  if (!motionPreference.matches) return;
  document.querySelectorAll('.preview-stage, .preview-panel, .guide-result').forEach((element) => {
    element.getAnimations().forEach((animation) => animation.cancel());
  });
});

// Keep the mobile contact shortcut out of the hero, form and footer.
const contactShortcut = document.querySelector('.mobile-contact');
if ('IntersectionObserver' in window) {
  const shortcutVisibility = new Map();
  const shortcutObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => shortcutVisibility.set(entry.target, entry.isIntersecting));
      contactShortcut.hidden = [...shortcutVisibility.values()].some(Boolean);
    },
    { threshold: 0 },
  );
  ['#inicio', '#contato', '.footer'].forEach((selector) => {
    const section = document.querySelector(selector);
    shortcutVisibility.set(section, true);
    shortcutObserver.observe(section);
  });
}
