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
})();
