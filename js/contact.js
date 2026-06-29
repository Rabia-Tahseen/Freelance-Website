function forgeShowToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(toast.forgeTimer);
  toast.forgeTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 3200);
}

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const fields = {
    name: { input: document.getElementById('cfName'), error: document.getElementById('cfNameError') },
    email: { input: document.getElementById('cfEmail'), error: document.getElementById('cfEmailError') },
    subject: { input: document.getElementById('cfSubject'), error: document.getElementById('cfSubjectError') },
    message: { input: document.getElementById('cfMessage'), error: document.getElementById('cfMessageError') },
  };

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setInvalid(field, message) {
    field.input.classList.add('is-invalid');
    if (message) field.error.textContent = message;
    field.error.classList.add('is-visible');
  }

  function setValid(field) {
    field.input.classList.remove('is-invalid');
    field.error.classList.remove('is-visible');
  }

  function validateField(key) {
    const field = fields[key];
    const value = field.input.value.trim();

    if (key === 'name') {
      if (!value) { setInvalid(field, 'Please enter your full name.'); return false; }
      if (value.length < 2) { setInvalid(field, 'Name must be at least 2 characters.'); return false; }
    }

    if (key === 'email') {
      if (!value) { setInvalid(field, 'Please enter your email address.'); return false; }
      if (!emailPattern.test(value)) { setInvalid(field, 'Please enter a valid email address (e.g. name@example.com).'); return false; }
    }

    if (key === 'subject') {
      if (!value) { setInvalid(field, 'Please enter a subject.'); return false; }
    }

    if (key === 'message') {
      if (!value) { setInvalid(field, 'Please enter a message.'); return false; }
      if (value.length < 10) { setInvalid(field, 'Message should be at least 10 characters.'); return false; }
    }

    setValid(field);
    return true;
  }

  Object.keys(fields).forEach((key) => {
    const field = fields[key];
    field.input.addEventListener('input', () => {
      if (field.input.classList.contains('is-invalid')) validateField(key);
    });
    field.input.addEventListener('blur', () => validateField(key));
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const results = Object.keys(fields).map((key) => validateField(key));
    const allValid = results.every(Boolean);

    if (!allValid) {
      const firstInvalidKey = Object.keys(fields).find((key) => fields[key].input.classList.contains('is-invalid'));
      if (firstInvalidKey) fields[firstInvalidKey].input.focus();
      forgeShowToast('Please fix the highlighted fields and try again.');
      return;
    }

    // No backend wired up yet — simulate a successful send.
    forgeShowToast("Message sent! We'll get back to you within 24 hours.");
    form.reset();
    Object.keys(fields).forEach((key) => setValid(fields[key]));
  });
});
