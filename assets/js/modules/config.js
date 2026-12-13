// Edit these values only when the business confirms them. Empty fields stay hidden.
export const contact = Object.freeze({ phone: '5519997153630', email: '', instagram: '' });
// Example format after approval: 'Projetos a partir de R$ ...'. No price is assumed.
export const investment = '';
// Only publish a real project after explicit client authorization.
export const realProject = null;
export function init() {
  if (
    realProject?.authorized &&
    realProject.title &&
    realProject.summary &&
    /^https:\/\//.test(realProject.url)
  ) {
    const slot = document.querySelector('#projeto-real');
    slot.querySelector('h2').textContent = realProject.title;
    slot.querySelector('[data-project-summary]').textContent = realProject.summary;
    slot.querySelector('a').href = realProject.url;
    slot.hidden = false;
  }
  const price = document.querySelector('[data-investment]');
  if (investment) {
    price.textContent = investment;
    price.hidden = false;
  }
  const host = document.querySelector('[data-other-contacts]');
  const channels = [
    [contact.email ? 'mailto:' + contact.email : '', 'E-mail'],
    [contact.instagram, 'Instagram'],
  ];
  for (const [url, label] of channels) {
    if (!url) continue;
    const a = document.createElement('a');
    a.href = url;
    a.textContent = label;
    a.className = 'quiet-link';
    host.append(a);
    host.hidden = false;
  }
}
