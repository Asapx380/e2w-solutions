'use strict';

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

document.querySelector('#year').textContent = String(new Date().getFullYear());

const contactForm = document.querySelector('#contact-form');
const contactStatus = document.querySelector('#form-status');
const messagePreview = document.querySelector('#message-preview');
const nameField = contactForm.elements.namedItem('name');
const businessField = contactForm.elements.namedItem('business');
const interestField = contactForm.elements.namedItem('interest');
const contextField = contactForm.elements.namedItem('context');

// Preview and destination always use the same message. Nothing is stored or sent here.
function composeMessage() {
  const name = nameField.value.trim() || '[seu nome]';
  const business = businessField.value.trim() || '[sua empresa ou atividade]';
  const lines = [
    `Olá, E2W Solutions! Meu nome é ${name}.`,
    `Meu negócio: ${business}.`,
    `Tenho interesse em: ${interestField.value}.`,
  ];
  if (contextField.value.trim()) lines.push(`Gostaria de melhorar: ${contextField.value.trim()}`);
  lines.push('Podemos conversar sobre uma proposta?');
  return lines.join('\n');
}

function refreshMessage() {
  messagePreview.textContent = composeMessage();
  // Clear the previous link when any detail changes so it never sends stale content.
  contactStatus.replaceChildren();
}

contactForm.addEventListener('input', refreshMessage);
contactForm.addEventListener('change', refreshMessage);
[nameField, businessField].forEach((input) => {
  input.addEventListener('input', () => input.setCustomValidity(''));
});

document.querySelectorAll('[data-service]').forEach((link) => {
  link.addEventListener('click', () => {
    interestField.value = link.dataset.service;
    refreshMessage();
  });
});

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  nameField.setCustomValidity(nameField.value.trim() ? '' : 'Informe seu nome.');
  businessField.setCustomValidity(
    businessField.value.trim() ? '' : 'Informe sua empresa ou atividade.',
  );
  if (!contactForm.reportValidity()) return;

  const url = `https://wa.me/5519997153630?text=${encodeURIComponent(composeMessage())}`;
  contactStatus.replaceChildren(
    document.createTextNode('Sua mensagem está pronta. Revise e envie no WhatsApp. '),
  );
  const fallback = document.createElement('a');
  fallback.href = url;
  fallback.target = '_blank';
  fallback.rel = 'noopener noreferrer';
  fallback.textContent = 'Abrir ou tentar novamente.';
  contactStatus.append(fallback);
  window.open(url, '_blank', 'noopener,noreferrer');
});
refreshMessage();
