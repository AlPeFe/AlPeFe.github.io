(() => {
  const root = document.documentElement;
  root.classList.remove('no-js');
  root.style.colorScheme = 'light';
  delete root.dataset.theme;
  try { localStorage.removeItem('theme'); } catch {}

  const path = location.pathname;
  const isHome = path === '/' || path === '/index.html';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  try {
    if (isHome && !reduced && !sessionStorage.getItem('alpefe_booted')) {
      root.classList.add('is-booting');
    }
  } catch {}
})();
