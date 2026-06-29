// Mark JS as available so CSS can safely hide elements that will be
// revealed on scroll — if this never runs, nothing stays hidden.
document.documentElement.classList.add('js-ready');

document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('siteHeader');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if (navToggle && header) {
    navToggle.addEventListener('click', () => {
      const isOpen = header.classList.toggle('is-menu-open');
      navToggle.classList.toggle('is-open', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  if (navLinks) {
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        header.classList.remove('is-menu-open');
        navToggle.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  window.addEventListener('resize', () => {
    if (window.innerWidth > 920) {
      header.classList.remove('is-menu-open');
      navToggle.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });

  window.addEventListener('scroll', () => {
    if (window.scrollY > 8) {
      header.style.boxShadow = '0 6px 20px -14px rgba(28, 43, 34, 0.35)';
    } else {
      header.style.boxShadow = 'none';
    }
  });

  // Scroll reveal: fade/slide elements in as they enter the viewport.
  const revealEls = document.querySelectorAll(
    '.service-ticket, .job-ticket, .team-card, .manifest-card, .panel, .panel--quiet, .cta-banner, .section-head, .about-stats, .price-card'
  );

  if (revealEls.length) {
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

      revealEls.forEach((el) => io.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    }
  }

  // Footer newsletter signup (no backend — simulate success, same approach as the contact form).
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  document.querySelectorAll('.newsletter').forEach((form) => {
    const field = form.querySelector('.newsletter__field');
    const input = form.querySelector('input[type="email"]');
    const note = form.querySelector('.newsletter__note');
    const originalNote = note ? note.textContent : '';
    let resetTimer;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = input ? input.value.trim() : '';

      if (!emailPattern.test(email)) {
        if (field) field.classList.add('is-error');
        if (input) input.focus();
        if (note) note.textContent = 'Please enter a valid email address.';
        return;
      }

      if (field) field.classList.remove('is-error');
      if (note) note.textContent = "You're on the list — thanks for subscribing!";
      form.reset();

      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        if (note) note.textContent = originalNote;
      }, 4500);
    });

    if (input) {
      input.addEventListener('input', () => {
        if (field) field.classList.remove('is-error');
      });
    }
  });
});
