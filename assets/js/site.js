(() => {
  'use strict';
  const topButton = document.getElementById('scrollToTop');
  const update = () => {
    if (!topButton) return;
    const show = window.scrollY > 300;
    topButton.hidden = !show;
    topButton.classList.toggle('visible', show);
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
  topButton?.addEventListener('click', () => {
    document.getElementById('main-content')?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  });
  document.querySelectorAll('.print-button').forEach(button => {
    button.hidden = false;
    button.addEventListener('click', () => window.print());
  });
})();
