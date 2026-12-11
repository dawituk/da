// Scroll reveals and the home page's dark-mode switch. Loaded with defer.
(() => {
  document.documentElement.classList.add('js');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const items = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -10% 0px' });
    items.forEach((el) => io.observe(el));
  }

  // Home: the page switches to dark while the "Brief to launch" block is in view.
  const dark = document.querySelector('[data-dark-trigger]');
  if (dark && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => {
      document.body.classList.toggle('is-dark', e.isIntersecting);
    }, { rootMargin: '-35% 0px -35% 0px' }).observe(dark);
  }
  // Contact form (Web3Forms): send with fetch and show the result inline.
  // Without JavaScript the form posts normally and Web3Forms redirects to /thank-you.
  const form = document.querySelector('form[data-web3forms]');
  if (form) {
    const status = form.querySelector('.form__status');
    const button = form.querySelector('button[type="submit"]');
    const email = form.dataset.email;
    const opened = Date.now();
    // Spam checks: the hidden honeypot box, a form sent within 4 seconds of the page
    // loading, or a message stuffed with links. Bots get a fake "success" so they don't retry.
    const looksLikeSpam = () =>
      form.elements.botcheck.checked ||
      Date.now() - opened < 4000 ||
      (form.elements.message.value.match(/https?:\/\/|www\./gi) || []).length > 3;
    const fail = (msg) => {
      status.dataset.state = 'error';
      status.textContent = msg || `Sorry, your message didn’t send. Please email ${email}.`;
      button.disabled = false;
    };
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!form.elements.access_key.value) return fail(`The form isn’t set up yet. Please email ${email}.`);
      if (looksLikeSpam()) { location.href = '/thank-you'; return; }
      button.disabled = true;
      status.dataset.state = '';
      status.textContent = 'Sending…';
      const data = new FormData(form);
      data.delete('redirect');
      try {
        const res = await fetch(form.action, { method: 'POST', headers: { Accept: 'application/json' }, body: data });
        const json = await res.json().catch(() => ({}));
        if (res.ok && json.success) location.href = '/thank-you';
        else fail();
      } catch { fail(); }
    });
  }
})();
