'use strict';
// Accessible mobile navigation.
const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navegacao');
function closeMenu() {
  navigation.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded', 'false');
}
menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') === 'true';
  navigation.classList.toggle('is-open', !open);
  menuToggle.setAttribute('aria-expanded', String(!open));
});
navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeMenu();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuToggle.focus();
  }
});
document.addEventListener('click', (event) => {
  if (!event.target.closest('.header')) closeMenu();
});
window.matchMedia('(min-width: 801px)').addEventListener('change', (event) => {
  if (event.matches) closeMenu();
});
// Carry the selected service into the contact form.
document.querySelectorAll('[data-service]').forEach((link) => {
  link.addEventListener('click', () => {
    document.querySelector('#interest').value = link.dataset.service;
  });
});
document.querySelector('#year').textContent = String(new Date().getFullYear());
// Prepare the conversation; the visitor confirms sending in WhatsApp.
document.querySelector('#contact-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const name = form.elements.namedItem('name');
  const business = form.elements.namedItem('business');
  const interest = form.elements.namedItem('interest');
  const context = form.elements.namedItem('context');
  name.setCustomValidity(name.value.trim() ? '' : 'Informe seu nome.');
  business.setCustomValidity(business.value.trim() ? '' : 'Informe sua empresa ou atividade.');
  if (!form.reportValidity()) return;
  const message = `Olá, E2W Solutions! Meu nome é ${name.value.trim()}.\nMeu negócio: ${business.value.trim()}.\nTenho interesse em: ${interest.value}.${context.value.trim() ? `\nGostaria de melhorar: ${context.value.trim()}` : ''}\nPodemos conversar sobre uma proposta?`;
  const url = `https://wa.me/5519997153630?text=${encodeURIComponent(message)}`;
  const status = document.querySelector('#form-status');
  status.replaceChildren(
    document.createTextNode('Sua mensagem está pronta. Revise e envie no WhatsApp. '),
  );
  const fallback = document.createElement('a');
  fallback.href = url;
  fallback.target = '_blank';
  fallback.rel = 'noopener noreferrer';
  fallback.textContent = 'Abrir ou tentar novamente.';
  status.append(fallback);
  window.open(url, '_blank', 'noopener,noreferrer');
});
document.querySelectorAll('#name, #business').forEach((input) => {
  input.addEventListener('input', () => input.setCustomValidity(''));
});
