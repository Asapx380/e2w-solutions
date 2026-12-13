import { contact } from './config.js?v=337f8734c0bd';
import { animateState } from './motion.js?v=fa8d9104817b';
export function init() {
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
      document.querySelector('#guide-whatsapp').href =
        `https://wa.me/${contact.phone}?text=${encodeURIComponent('Olá, E2W! Quero conversar sobre ' + suggestion.service + '.')}`;
      animateState(
        document.querySelector('.guide-result'),
        [{ opacity: 0.4 }, { opacity: 1 }],
        240,
      );
    });
  });
  document.querySelector('.guide-choices').classList.add('is-ready');
}
