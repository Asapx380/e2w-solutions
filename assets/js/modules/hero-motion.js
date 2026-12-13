import { reducedMotion, animateState } from './motion.js?v=fa8d9104817b';
export function init() {
  const hero = document.querySelector('.hero');
  const layer = hero.querySelector('.hero-atmosphere');
  const button = hero.querySelector('.scene-toggle');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  let visible = true,
    paused = false,
    frame = 0;
  const update = () => {
    const running = visible && !paused && !document.hidden && !reducedMotion.matches;
    hero.classList.toggle('scene-running', running);
    button.hidden = reducedMotion.matches;
    button.textContent = paused ? 'Retomar movimento do fundo' : 'Pausar movimento do fundo';
    button.setAttribute('aria-pressed', String(paused));
    if (!running) {
      cancelAnimationFrame(frame);
      layer.style.transform = '';
    }
  };
  button.addEventListener('click', () => {
    paused = !paused;
    update();
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  }).observe(hero);
  document.addEventListener('visibilitychange', update);
  reducedMotion.addEventListener('change', update);
  hero.addEventListener('pointermove', (event) => {
    if (!fine.matches || !hero.classList.contains('scene-running')) return;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const rect = hero.getBoundingClientRect();
      const x = Math.max(-8, Math.min(8, ((event.clientX - rect.left) / rect.width - 0.5) * 16));
      const y = Math.max(-8, Math.min(8, ((event.clientY - rect.top) / rect.height - 0.5) * 16));
      layer.style.transform = `translate(${x}px, ${y}px)`;
    });
  });
  hero.addEventListener('pointerleave', () => {
    cancelAnimationFrame(frame);
    layer.style.transform = '';
  });
  const heading = hero.querySelector('h1');
  animateState(
    heading,
    [
      { opacity: 0.65, transform: 'translateY(16px)' },
      { opacity: 1, transform: 'translateY(0)' },
    ],
    650,
  );
  for (const [selector, delay] of [
    ['.lead', 80],
    ['.hero-actions', 140],
  ]) {
    setTimeout(
      () =>
        animateState(
          hero.querySelector(selector),
          [
            { opacity: 0.65, transform: 'translateY(12px)' },
            { opacity: 1, transform: 'translateY(0)' },
          ],
          500,
        ),
      delay,
    );
  }
  update();
}
