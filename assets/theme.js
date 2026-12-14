(() => {
  const root = document.documentElement;
  root.classList.remove('no-js');

  const path = location.pathname;
  const isHome = path === '/' || path === '/index.html';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  try {
    if (isHome && !reduced && !sessionStorage.getItem('alpefe_booted')) {
      root.classList.add('is-booting');
    }
  } catch {}

  const stored = localStorage.getItem('theme');
  if (stored === 'light' || stored === 'dark') {
    root.dataset.theme = stored;
  }

  const isDark = () =>
    root.dataset.theme === 'dark' ||
    (!root.dataset.theme && matchMedia('(prefers-color-scheme: dark)').matches);

  const syncUi = () => {
    const dark = isDark();
    root.style.colorScheme = dark ? 'dark' : 'light';
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = dark ? '#141513' : '#d9dad3';
    document.querySelectorAll('.theme-btn').forEach((btn) => {
      btn.textContent = dark ? 'putty' : 'dark';
    });
  };

  syncUi();
  document.addEventListener('DOMContentLoaded', syncUi, { once: true });
  window.addEventListener('pjax:swap', syncUi);

  document.addEventListener('click', (e) => {
    if (!e.target || !e.target.closest || !e.target.closest('.theme-btn')) return;
    const next = isDark() ? 'light' : 'dark';
    root.dataset.theme = next;
    localStorage.setItem('theme', next);
    syncUi();
  });
})();
