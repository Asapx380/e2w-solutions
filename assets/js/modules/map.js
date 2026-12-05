import { animateState, reducedMotion } from './motion.js?v=fa8d9104817b';
export function init() {
  // A bounded, local demonstration. No real searches, map APIs or geolocation.
  const mapExperience = document.querySelector('.maps-experience');
  const mapPanel = document.querySelector('#map-business-panel');
  const mapPin = document.querySelector('#map-business-pin');
  const mapSteps = [...document.querySelectorAll('[data-map-step]')];
  const mapStatus = document.querySelector('.map-state-copy');
  const profileContent = document.querySelector('.map-profile-content');
  const contactContent = document.querySelector('.map-contact-content');
  let mapPhase = '';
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
  let autoPlayed = false;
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
        else if (
          !autoPlayed &&
          !reducedMotion.matches &&
          !mapExperience.contains(document.activeElement)
        ) {
          autoPlayed = true;
          animateState(
            mapPin.querySelector('svg'),
            [
              { transform: 'translateY(-16px)', opacity: 0 },
              { transform: 'translateY(0)', opacity: 1 },
            ],
            650,
          );
          replayIndex = 0;
          replayButton.textContent = 'Pausar demonstração';
          replayButton.setAttribute('aria-pressed', 'true');
          advanceReplay();
        }
      },
      { threshold: 0 },
    ).observe(mapExperience);
  }
  mapExperience.addEventListener('focusin', (event) => {
    autoPlayed = true;
    if (!event.target.closest('.map-play')) stopReplay();
  });
  // Direct interaction always takes precedence over the optional playback.
  mapExperience.addEventListener(
    'click',
    (event) => {
      if (!event.target.closest('.map-play')) {
        autoPlayed = true;
        stopReplay();
      }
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
    restaurante: {
      business: 'Seu restaurante',
      category: 'Alimentação · Sua região',
      services: 'Cardápio, pedidos e reservas.',
    },
    servico: {
      business: 'Seu serviço',
      category: 'Serviços locais · Sua região',
      services: 'Sua atividade e área de atendimento.',
    },
    autonomo: {
      business: 'Seu trabalho',
      category: 'Profissional autônomo · Sua região',
      services: 'Sua especialidade e como contratar.',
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
      mapPin.setAttribute('aria-label', example.business + ': abrir perfil demonstrativo');
    });
    document.querySelector('#demo-category').textContent = example.category;
    document.querySelector('#demo-services').textContent = example.services;
    setMapPhase('search');
    mapStatus.textContent =
      'Exemplo atualizado: ' + example.business + '. Explore as três etapas abaixo.';
  });
  document.querySelectorAll('[data-niche]').forEach((link) =>
    link.addEventListener('click', () => {
      const select = document.querySelector('#demo-niche');
      select.value = link.dataset.niche;
      select.dispatchEvent(new Event('change', { bubbles: true }));
    }),
  );
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) stopReplay();
  });
  setMapPhase('search');
  mapExperience.classList.add('map-ready');
}
