import { contact } from './config.js?v=d295b58c4438';

export function init() {
  const form = document.querySelector('#contact-form');
  const status = document.querySelector('#form-status');
  const preview = document.querySelector('#message-preview');
  const fields = form.elements;
  const button = form.querySelector('[type="submit"]');
  const required = [fields.name, fields.business];
  const compose = () =>
    [
      `Olá, E2W Solutions! Meu nome é ${fields.name.value.trim() || '[seu nome]'}.`,
      `Meu negócio: ${fields.business.value.trim() || '[sua empresa ou atividade]'}.`,
      `Tenho interesse em: ${fields.interest.value}.`,
      ...(fields.context.value.trim()
        ? [`Gostaria de melhorar: ${fields.context.value.trim()}`]
        : []),
      'Podemos conversar sobre uma proposta?',
    ].join('\n');
  required.forEach((field) => {
    const error = document.createElement('span');
    error.id = `${field.id}-error`;
    error.className = 'field-error';
    field.after(error);
    field.setAttribute('aria-describedby', error.id);
  });
  fields.context.setAttribute('aria-describedby', 'context-count');
  const validate = (field) => {
    const error = document.getElementById(`${field.id}-error`);
    const valid = Boolean(field.value.trim());
    field.setAttribute('aria-invalid', String(!valid));
    error.textContent = valid
      ? ''
      : field === fields.name
        ? 'Informe como podemos chamar você.'
        : 'Informe a empresa ou a atividade que você exerce.';
    return valid;
  };
  const refresh = () => {
    preview.textContent = compose();
    document.querySelector('#context-count').textContent =
      `${fields.context.value.length} / 1000 caracteres`;
    status.replaceChildren();
    button.textContent = 'Abrir conversa no WhatsApp';
    required.filter((field) => field.dataset.touched).forEach(validate);
  };
  required.forEach((field) =>
    field.addEventListener('blur', () => {
      field.dataset.touched = 'true';
      validate(field);
    }),
  );
  form.addEventListener('input', refresh);
  form.addEventListener('change', refresh);
  document.querySelectorAll('[data-service]').forEach((link) =>
    link.addEventListener('click', () => {
      fields.interest.value = link.dataset.service;
      refresh();
    }),
  );
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    required.forEach((field) => {
      field.dataset.touched = 'true';
      validate(field);
    });
    const invalid = required.find((field) => !field.value.trim());
    if (invalid) {
      invalid.focus();
      status.textContent = 'Revise os campos destacados para preparar a mensagem.';
      return;
    }
    button.disabled = true;
    button.setAttribute('aria-busy', 'true');
    button.textContent = 'Preparando sua conversa…';
    const url = `https://wa.me/${contact.phone}?text=${encodeURIComponent(compose())}`;
    // Open synchronously to preserve the browser's user-activation allowance.
    window.open(url, '_blank', 'noopener,noreferrer');
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = 'Abrir ou tentar novamente.';
    status.replaceChildren(
      document.createTextNode('Mensagem preparada. Revise e envie no WhatsApp. '),
      link,
    );
    button.disabled = false;
    button.removeAttribute('aria-busy');
    button.textContent = 'Mensagem pronta · Abrir WhatsApp';
  });
  form.noValidate = true;
  refresh();
  form.classList.add('is-ready');
}
