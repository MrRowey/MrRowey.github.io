(() => {
  'use strict';

  const updateScrollUI = () => {
    const progressBar = document.getElementById('progressBar');
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    if (progressBar) progressBar.style.width = `${height > 0 ? (scrollTop / height) * 100 : 0}%`;

    document.querySelectorAll('#scrollToTop, #backToTopBtn').forEach(button => {
      button.classList.toggle('visible', scrollTop > 300);
      button.classList.toggle('show', scrollTop > 300);
    });
  };

  window.addEventListener('load', () => {
    const loader = document.getElementById('page-loader');
    if (loader) {
      loader.style.opacity = '0';
      window.setTimeout(() => { loader.style.display = 'none'; }, 300);
    }
  }, { once: true });

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('#scrollToTop, #backToTopBtn').forEach(button => {
      button.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    });

    document.querySelectorAll('.print-button').forEach(button => {
      button.addEventListener('click', event => {
        event.preventDefault();
        window.print();
      });
    });

    document.querySelectorAll('img[data-src]').forEach(image => {
      image.loading = 'lazy';
      image.src = image.dataset.src;
      image.removeAttribute('data-src');
    });
  });
})();
