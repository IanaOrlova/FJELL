// Submits forms to Netlify Forms. Listens to the submit event that forms.js dispatches after successful validation.
// Form markup: <form name="contact" data-netlify="true" data-functional-form data-form-name="Contact form">
//   + <input type="hidden" name="form-name" value="contact" />
// Success → the form is hidden, [data-form-success] is shown; error → [data-form-fail] is shown.
// Submissions arrive by email by default (set in Netlify → Forms → Notifications).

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
        // forms.js resets the button once it sees the form is hidden
        form.style.display = 'none';
        if (success) success.style.display = 'block';
      } catch {
        if (fail) fail.style.display = 'block';
      }
    });
  });
}
