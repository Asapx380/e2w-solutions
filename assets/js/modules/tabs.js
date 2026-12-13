import { animateState } from './motion.js?v=fa8d9104817b';
export function init() {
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

  document.querySelector('.profile-workbench').classList.add('care-ready');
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

  serviceTabs.forEach((tab) => {
    const selected = tab.getAttribute('aria-selected') === 'true';
    document.getElementById(tab.getAttribute('aria-controls')).hidden = !selected;
  });
  document.querySelector('.service-stage').classList.add('tabs-ready');
  document.querySelector('.service-selector').classList.add('is-ready');
  document.querySelectorAll('.device-switch').forEach((el) => el.classList.add('controls-ready'));
  const deviceButtons = [...document.querySelectorAll('[data-device]')];
  deviceButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const mobile = button.dataset.device === 'mobile';
      deviceButtons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
      const demo = document.querySelector('#responsive-demo');
      const oldRect = demo.getBoundingClientRect();
      demo.classList.toggle('is-mobile', mobile);
      const newRect = demo.getBoundingClientRect();
      animateState(
        demo,
        [
          {
            transform: `translateX(${oldRect.left - newRect.left}px) scaleX(${oldRect.width / newRect.width})`,
          },
          { transform: 'translateX(0) scaleX(1)' },
        ],
        420,
      );
    });
  });
}
