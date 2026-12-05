import { animateState } from './motion.js?v=9664bac4a4dd';

export function init() {
  const search = document.querySelector('#faq-search');
  const questions = [...document.querySelectorAll('#faq-answers details')];
  const normalize = (text) =>
    text
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
  search.addEventListener('input', () => {
    const query = normalize(search.value.trim());
    let count = 0;
    questions.forEach((item) => {
      const show = normalize(item.textContent).includes(query);
      item.hidden = !show;
      if (show) count += 1;
    });
    document.querySelector('#faq-status').textContent = query
      ? `${count} ${count === 1 ? 'dúvida encontrada' : 'dúvidas encontradas'}. ${count ? '' : 'Tente outra palavra ou fale com a equipe.'}`
      : '';
  });
  questions.forEach((item) =>
    item.addEventListener('toggle', () => {
      if (item.open) animateState(item.querySelector('p'), [{ opacity: 0 }, { opacity: 1 }], 220);
    }),
  );
  search.closest('.faq-search').classList.add('is-ready');
}
