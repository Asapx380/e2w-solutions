import { contact } from './config.js?v=337f8734c0bd';
import { animateState } from './motion.js?v=fa8d9104817b';

export function init() {
  const form = document.querySelector('#diagnostic-form');
  const result = document.querySelector('#diagnostic-result');
  const topics = ['horários', 'categoria', 'descrição', 'serviços', 'fotos', 'site ou contato'];
  const suggestions = [
    'Confira os horários regulares e as datas especiais.',
    'Revise se a categoria representa a atividade principal.',
    'Explique o que sua empresa faz em uma descrição clara.',
    'Cadastre os serviços que sua empresa realmente oferece.',
    'Escolha fotos recentes e reais do seu negócio.',
    'Teste o site e os links usados para entrar em contato.',
  ];
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const missing = topics.map((_, i) => i).filter((i) => data.get(`q${i}`) !== 'yes');
    const title =
      missing.length === 0 ? 'Base completa' : missing.length <= 2 ? 'Bom começo' : 'Vale ajustar';
    const heading = document.createElement('h3');
    heading.textContent = title;
    const text = document.createElement('p');
    text.textContent = missing.length
      ? 'Comece por estes cuidados:'
      : 'Os seis cuidados foram marcados como completos. Mantenha uma rotina de revisão.';
    const list = document.createElement('ul');
    missing.forEach((i) => {
      const item = document.createElement('li');
      item.textContent = suggestions[i];
      list.append(item);
    });
    const note = document.createElement('p');
    note.className = 'scope-note';
    note.textContent =
      'Resultado baseado apenas nas suas respostas. Não avalia posição, alcance ou desempenho nas buscas.';
    const link = document.createElement('a');
    link.className = 'quiet-link';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    const summary = topics
      .map((topic, i) => `${topic}: ${data.get(`q${i}`) === 'yes' ? 'sim' : 'não / não sei'}`)
      .join('\n');
    link.href = `https://wa.me/${contact.phone}?text=${encodeURIComponent(`Olá, E2W! Fiz a autoavaliação do perfil: ${title}.\n${summary}\nPodemos conversar sobre os próximos cuidados?`)}`;
    link.textContent = 'Conversar com esse resumo no WhatsApp';
    result.replaceChildren(heading, text, list, note, link);
    result.hidden = false;
    animateState(result, [{ opacity: 0.4 }, { opacity: 1 }]);
  });
  const progress = form.querySelector('[role="progressbar"]');
  form.addEventListener('change', () => {
    const answered = topics.filter((_, i) =>
      form.querySelector(`input[name="q${i}"]:checked`),
    ).length;
    progress.setAttribute('aria-valuenow', String(answered));
    progress.firstElementChild.style.transform = `scaleX(${answered / 6})`;
    document.querySelector('#diagnostic-progress-label').textContent = `${answered} de 6 respostas`;
    result.hidden = true;
    result.replaceChildren();
  });
  form.classList.add('is-ready');
}
