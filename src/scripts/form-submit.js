// Відправка форм у Netlify Forms. Слухає подію submit, яку forms.js генерує після успішної валідації.
// Форма в розмітці: <form name="contact" data-netlify="true" data-functional-form data-form-name="Contact form">
//   + <input type="hidden" name="form-name" value="contact" />
// Успіх → форма ховається, показується [data-form-success]; помилка → показується [data-form-fail].
// Заявки за замовчуванням приходять на пошту (налаштовується в Netlify → Forms → Notifications).

async function sendForm(form) {
  const body = new URLSearchParams(new FormData(form));
  const response = await fetch('/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body.toString(),
  });
  if (!response.ok) throw new Error('Form submit failed: ' + response.status);
}

export function initFormSubmit() {
  document.querySelectorAll('form[data-functional-form]').forEach((form) => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const parent = form.parentNode;
      const success = parent.querySelector('[data-form-success]');
      const fail = parent.querySelector('[data-form-fail]');

      try {
        await sendForm(form);
        form.reset();
        // forms.js скине кнопку, коли побачить, що форму сховано
        form.style.display = 'none';
        if (success) success.style.display = 'block';
      } catch {
        if (fail) fail.style.display = 'block';
      }
    });
  });
}
