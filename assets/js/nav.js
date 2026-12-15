(() => {
  'use strict';

  const init = () => {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const dropdowns = [...document.querySelectorAll('.dropdown-toggle')];

    navToggle?.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      navMenu?.classList.toggle('active', !expanded);
      navToggle.classList.toggle('active', !expanded);
      document.body.classList.toggle('nav-open', !expanded);
    });

    dropdowns.forEach(toggle => {
      toggle.addEventListener('click', event => {
        event.preventDefault();
        const expanded = toggle.getAttribute('aria-expanded') === 'true';
        dropdowns.forEach(other => {
          other.setAttribute('aria-expanded', 'false');
          other.parentElement.classList.remove('active');
        });
        toggle.setAttribute('aria-expanded', String(!expanded));
        toggle.parentElement.classList.toggle('active', !expanded);
      });

      toggle.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
          toggle.setAttribute('aria-expanded', 'false');
          toggle.parentElement.classList.remove('active');
          toggle.focus();
        }
      });
    });

    document.addEventListener('click', event => {
      if (!event.target.closest('.nav-dropdown')) {
        dropdowns.forEach(toggle => {
          toggle.setAttribute('aria-expanded', 'false');
          toggle.parentElement.classList.remove('active');
        });
      }
    });

    const themeToggle = document.getElementById('themeToggle');
    const storedTheme = window.localStorage.getItem('theme');
    if (storedTheme) document.documentElement.dataset.theme = storedTheme;
    themeToggle?.addEventListener('click', () => {
      const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = theme;
      window.localStorage.setItem('theme', theme);
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', event => {
        const target = document.querySelector(anchor.getAttribute('href'));
        if (!target) return;
        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  };

  document.addEventListener('DOMContentLoaded', init, { once: true });
})();
