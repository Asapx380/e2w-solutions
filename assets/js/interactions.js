'use strict';

// Presentation behavior is isolated from the contact flow in main.js.
(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const easing = 'cubic-bezier(0.16, 1, 0.3, 1)';

  function animateState(element, keyframes, duration = 340) {
    if (reducedMotion.matches || typeof element.animate !== 'function') return;
    element.getAnimations().forEach((animation) => animation.cancel());
    element.animate(keyframes, { duration, easing });
  }

  // A physical business card: bounded tilt on desktop, explicit flip on every device.
  const card = document.querySelector('#business-card');
  const flipButton = document.querySelector('#flip-card');
  const cardFront = card.querySelector('.card-front');
  const cardBack = card.querySelector('.card-back');
  let flipped = false;
  let tiltFrame = 0;

  flipButton.addEventListener('click', () => {
    flipped = !flipped;
    card.classList.toggle('is-flipped', flipped);
    flipButton.setAttribute('aria-pressed', String(flipped));
    flipButton.querySelector('span').textContent = flipped ? 'Ver a frente' : 'Virar cartão';
    cardFront.setAttribute('aria-hidden', String(flipped));
    cardBack.setAttribute('aria-hidden', String(!flipped));
    cardFront.inert = flipped;
    cardBack.inert = !flipped;
  });

  const cardPlatform = document.querySelector('.card-platform');
  cardPlatform.addEventListener('pointermove', (event) => {
    if (reducedMotion.matches || !finePointer.matches || event.pointerType !== 'mouse') return;
    if (tiltFrame) cancelAnimationFrame(tiltFrame);
    const bounds = cardPlatform.getBoundingClientRect();
    const x = Math.max(-0.5, Math.min(0.5, (event.clientX - bounds.left) / bounds.width - 0.5));
    const y = Math.max(-0.5, Math.min(0.5, (event.clientY - bounds.top) / bounds.height - 0.5));
    tiltFrame = requestAnimationFrame(() => {
      card.getAnimations().forEach((animation) => animation.cancel());
      card.classList.add('is-tracking');
      card.style.setProperty('--tilt-x', `${9 - y * 8}deg`);
      card.style.setProperty('--tilt-y', `${-14 + x * 10}deg`);
      card.style.setProperty('--shine', `${35 + x * 45}%`);
      tiltFrame = 0;
    });
  });

  function resetTilt() {
    if (tiltFrame) cancelAnimationFrame(tiltFrame);
    tiltFrame = 0;
    card.classList.remove('is-tracking');
    card.style.removeProperty('--tilt-x');
    card.style.removeProperty('--tilt-y');
    card.style.removeProperty('--shine');
  }
  cardPlatform.addEventListener('pointerleave', resetTilt);
  cardPlatform.addEventListener('pointercancel', resetTilt);

  animateState(
    card,
    [
      { transform: 'rotateX(17deg) rotateY(-23deg) rotateZ(-8deg) translateY(20px)' },
      { transform: 'rotateX(9deg) rotateY(-14deg) rotateZ(-5deg) translateY(0)' },
    ],
    850,
  );

  // Services use the ARIA tabs pattern, including roving keyboard focus.
  const serviceTabs = [...document.querySelectorAll('[data-service-tab]')];
  function selectServiceTab(tab, focus = false) {
    if (tab.getAttribute('aria-selected') !== 'true') {
      serviceTabs.forEach((item) => {
        const selected = item === tab;
        item.setAttribute('aria-selected', String(selected));
        item.tabIndex = selected ? 0 : -1;
        document.getElementById(item.getAttribute('aria-controls')).hidden = !selected;
      });
      const panel = document.getElementById(tab.getAttribute('aria-controls'));
      animateState(panel, [
        { opacity: 0.4, transform: 'translateY(8px)' },
        { opacity: 1, transform: 'translateY(0)' },
      ]);
    }
    if (focus) tab.focus({ preventScroll: true });
  }
  serviceTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectServiceTab(tab));
    tab.addEventListener('keydown', (event) => {
      let next;
      if (['ArrowDown', 'ArrowRight'].includes(event.key)) next = (index + 1) % serviceTabs.length;
      if (['ArrowUp', 'ArrowLeft'].includes(event.key))
        next = (index - 1 + serviceTabs.length) % serviceTabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = serviceTabs.length - 1;
      if (next === undefined) return;
      event.preventDefault();
      selectServiceTab(serviceTabs[next], true);
    });
  });

  const deviceButtons = [...document.querySelectorAll('[data-device]')];
  deviceButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const mobile = button.dataset.device === 'mobile';
      deviceButtons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
      document.querySelector('#responsive-demo').classList.toggle('is-mobile', mobile);
    });
  });

  const suggestions = {
    site: {
      title: 'Vamos apresentar a sua empresa.',
      description:
        'Um site reúne seus serviços, sua história e seus canais de contato. Definimos juntos o conteúdo e o formato.',
      service: 'Criação de site',
    },
    google: {
      title: 'Vamos começar pelo seu perfil.',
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
  needButtons.forEach((button) => {
    button.addEventListener('click', () => {
      if (button.getAttribute('aria-pressed') === 'true') return;
      const suggestion = suggestions[button.dataset.need];
      needButtons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
      document.querySelector('#guide-title').textContent = suggestion.title;
      document.querySelector('#guide-description').textContent = suggestion.description;
      document.querySelector('#guide-contact').dataset.service = suggestion.service;
      animateState(
        document.querySelector('.guide-result'),
        [{ opacity: 0.4 }, { opacity: 1 }],
        240,
      );
    });
  });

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

  reducedMotion.addEventListener('change', () => {
    if (!reducedMotion.matches) return;
    resetTilt();
    document
      .querySelectorAll('.business-card, .service-panel, .guide-result')
      .forEach((element) => {
        element.getAnimations().forEach((animation) => animation.cancel());
      });
  });
})();
