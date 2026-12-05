import { animateState, reducedMotion } from './motion.js?v=9664bac4a4dd';

export function init() {
  const host = document.querySelector('#profile-comparison');
  const slider = host.querySelector('input');
  const before = host.querySelector('.comparison-before');
  const after = host.querySelector('.comparison-after');
  const mask = document.createElement('div');
  mask.className = 'comparison-mask';
  after.before(mask);
  mask.append(after);
  const update = () => {
    const ratio = Number(slider.value) / 100;
    mask.style.transform = `translateX(${(1 - ratio) * 100}%)`;
    after.style.transform = `translateX(${-(1 - ratio) * 100}%)`;
    host.style.setProperty('--compare-position', `${slider.value}%`);
    slider.setAttribute(
      'aria-valuetext',
      ratio < 0.35
        ? 'Destaque para o antes: informações incompletas'
        : ratio > 0.65
          ? 'Destaque para o depois: informações organizadas'
          : 'Antes e depois igualmente visíveis',
    );
  };
  // Two transform layers reveal the profile without animating layout or clip-path.
  slider.addEventListener('input', update);
  reducedMotion.addEventListener('change', update);
  host.querySelector('.comparison-control').classList.add('is-ready');
  host.classList.add('comparison-ready');
  update();
  animateState(host, [{ opacity: 0.8 }, { opacity: 1 }]);
}
