(() => {
  'use strict';
  const toggle = document.getElementById('themeToggle');
  if (!toggle) return;
  const root = document.documentElement;
  const preference = window.matchMedia('(prefers-color-scheme: dark)');
  const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : preference.matches;
  const sync = () => toggle.setAttribute('aria-pressed', String(isDark()));
  toggle.hidden = false;
  sync();
  preference.addEventListener('change', sync);
  toggle.addEventListener('click', () => {
    const theme = isDark() ? 'light' : 'dark';
    root.dataset.theme = theme;
    try { localStorage.setItem('theme', theme); } catch { /* session-only theme */ }
    sync();
  });
})();
