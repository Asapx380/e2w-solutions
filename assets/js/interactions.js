'use strict';

// Presentation behavior is isolated from the contact flow in main.js.
(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const easing = 'cubic-bezier(0.16, 1, 0.3, 1)';

  function animateState(element, keyframes, duration = 340) {
    if (reducedMotion.matches || typeof element.animate !== 'function') return;
    element.getAnimations().forEach((animation) => animation.cancel());
    element.animate(keyframes, { duration, easing });
  }

  // A bounded, local demonstration. No real searches, map APIs or geolocation.
  const mapExperience = document.querySelector('.maps-experience');
  const mapPanel = document.querySelector('#map-business-panel');
  const mapPin = document.querySelector('#map-business-pin');
  const mapSteps = [...document.querySelectorAll('[data-map-step]')];
  const mapStatus = document.querySelector('.map-state-copy');
  const profileContent = document.querySelector('.map-profile-content');
  const contactContent = document.querySelector('.map-contact-content');
  let mapPhase = 'search';
  const phaseDescriptions = {
    search: 'Uma busca local pode ser o início de uma nova conversa.',
    profile: 'Um perfil organizado ajuda o cliente a conhecer os serviços e encontrar informações.',
    contact: 'Da descoberta ao contato: é esse caminho que ajudamos a organizar.',
  };

  function setMapPhase(next) {
    if (next === mapPhase) return;
    mapPhase = next;
    mapExperience.dataset.mapPhase = next;
    mapSteps.forEach((button) =>
      button.setAttribute('aria-pressed', String(button.dataset.mapStep === next)),
    );
    const expanded = next !== 'search';
    mapPin.setAttribute('aria-expanded', String(expanded));
    mapPanel.hidden = !expanded;
    profileContent.hidden = next !== 'profile';
    contactContent.hidden = next !== 'contact';
    mapStatus.textContent = phaseDescriptions[next];
    if (expanded)
      animateState(
        mapPanel,
        [
          { opacity: 0.5, transform: 'translateY(12px)' },
          { opacity: 1, transform: 'translateY(0)' },
        ],
        340,
      );
    else mapPanel.getAnimations().forEach((animation) => animation.cancel());
  }
  // Replay is opt-in, finite, cancellable and stopped when offscreen or hidden.
  const replayButton = document.querySelector('.map-play');
  let replayTimer = 0;
  let replayIndex = 0;
  function stopReplay() {
    clearTimeout(replayTimer);
    replayTimer = 0;
    replayButton.setAttribute('aria-pressed', 'false');
    replayButton.textContent = 'Ver demonstração';
  }
  function advanceReplay() {
    const phases = ['search', 'profile', 'contact'];
    if (replayIndex >= phases.length) {
      stopReplay();
      return;
    }
    setMapPhase(phases[replayIndex]);
    replayIndex += 1;
    replayTimer = window.setTimeout(advanceReplay, replayIndex === 1 ? 1700 : 2700);
  }
  replayButton.addEventListener('click', () => {
    if (replayTimer) {
      stopReplay();
      return;
    }
    if (reducedMotion.matches) {
      setMapPhase('profile');
      return;
    }
    replayIndex = 0;
    replayButton.textContent = 'Pausar demonstração';
    replayButton.setAttribute('aria-pressed', 'true');
    advanceReplay();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopReplay();
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) stopReplay();
      },
      { threshold: 0 },
    ).observe(mapExperience);
  }
  // Direct interaction always takes precedence over the optional playback.
  mapExperience.addEventListener(
    'click',
    (event) => {
      if (!event.target.closest('.map-play')) stopReplay();
    },
    { capture: true },
  );

  mapSteps.forEach((button) =>
    button.addEventListener('click', () => setMapPhase(button.dataset.mapStep)),
  );
  mapPin.addEventListener('click', () => setMapPhase('profile'));
  document.querySelector('.map-next').addEventListener('click', () => {
    setMapPhase('contact');
    contactContent.querySelector('a').focus({ preventScroll: true });
  });
  mapPanel.addEventListener('focusin', stopReplay);
  document.querySelector('.map-close').addEventListener('click', () => {
    setMapPhase('search');
    mapPin.focus({ preventScroll: true });
  });
  const examples = {
    oficina: {
      business: 'Sua oficina',
      category: 'Serviços automotivos · Sua região',
      services: 'O que a sua oficina oferece.',
    },
    clinica: {
      business: 'Sua clínica',
      category: 'Serviços de saúde · Sua região',
      services: 'Os atendimentos da sua clínica.',
    },
    loja: {
      business: 'Sua loja',
      category: 'Comércio local · Sua região',
      services: 'Os produtos e serviços da sua loja.',
    },
  };
  document.querySelector('#demo-niche').addEventListener('change', (event) => {
    stopReplay();
    const example = examples[event.target.value];
    document.querySelectorAll('[data-demo-business]').forEach((label) => {
      label.textContent = example.business;
    });
    document.querySelector('#demo-category').textContent = example.category;
    document.querySelector('#demo-services').textContent = example.services;
    setMapPhase('search');
    mapStatus.textContent =
      'Exemplo atualizado: ' + example.business + '. Explore as três etapas abaixo.';
  });
  animateState(
    mapPin.querySelector('svg'),
    [{ transform: 'translateY(-10px) scale(0.96)' }, { transform: 'translateY(0) scale(1)' }],
    650,
  );

  const profileCare = {
    information: {
      title: 'O cliente precisa saber como encontrar você.',
      description:
        'Conferimos horários, telefone, links e dados da operação. Informações completas e corretas ajudam o Google e o cliente a entender seu negócio.',
      delivery: 'Na prática: revisão dos dados e dos caminhos de contato.',
    },
    services: {
      title: 'O que você oferece precisa ficar claro.',
      description:
        'Revisamos categorias, descrição e serviços aplicáveis. O perfil deve representar o que sua empresa realmente faz e como atende.',
      delivery: 'Na prática: organização da atividade e dos serviços do negócio.',
    },
    photos: {
      title: 'Mostre o que o seu negócio tem de verdade.',
      description:
        'Orientamos a escolha de fotos e organizamos o material fornecido pela empresa. Fachada, espaço, equipe, produtos e serviços entram quando fazem parte da operação real.',
      delivery: 'Na prática: orientação e organização de imagens, conforme o escopo.',
    },
    reviews: {
      title: 'Uma avaliação também pede atenção.',
      description:
        'Acompanhamos avaliações e preparamos respostas para aprovação. A conversa com o cliente é tratada com cuidado e sem avaliações inventadas.',
      delivery: 'Na prática: apoio nas respostas e no acompanhamento do perfil.',
    },
  };
  const careButtons = [...document.querySelectorAll('[data-profile-care]')];
  careButtons.forEach((button) =>
    button.addEventListener('click', () => {
      if (button.getAttribute('aria-pressed') === 'true') return;
      const care = profileCare[button.dataset.profileCare];
      careButtons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
      document.querySelector('#care-title').textContent = care.title;
      document.querySelector('#care-description').textContent = care.description;
      document.querySelector('#care-delivery').textContent = care.delivery;
      animateState(document.querySelector('.care-result'), [{ opacity: 0.5 }, { opacity: 1 }], 260);
    }),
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
    stopReplay();
    document
      .querySelectorAll(
        '.map-business-panel, .map-business-pin svg, .care-result, .service-panel, .guide-result',
      )
      .forEach((element) => {
        element.getAnimations().forEach((animation) => animation.cancel());
      });
  });
})();
