export const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
export function animateState(element, frames, duration) {
  if (!element || reducedMotion.matches || !element.animate) return;
  const css = getComputedStyle(document.documentElement);
  element.getAnimations().forEach(a => a.cancel());
  const animation = element.animate(frames, {duration: duration || parseFloat(css.getPropertyValue('--motion-duration')) || 340, easing: css.getPropertyValue('--ease').trim()});
  const cancel = () => { if(reducedMotion.matches) animation.cancel(); };
  reducedMotion.addEventListener('change',cancel);
  animation.finished.catch(()=>{}).finally(()=>reducedMotion.removeEventListener('change',cancel));
}
