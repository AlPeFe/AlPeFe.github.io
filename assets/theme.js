(() => {
  const root = document.documentElement;
  root.classList.remove('no-js');

  const stored = localStorage.getItem('theme');
  if (stored === 'light' || stored === 'dark') {
    root.dataset.theme = stored;
  }

  const isDark = () =>
    root.dataset.theme === 'dark' ||
    (!root.dataset.theme && matchMedia('(prefers-color-scheme: dark)').matches);

  const syncMeta = () => {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = isDark() ? '#1a171c' : '#faf5f0';
  };

  syncMeta();

  document.addEventListener('click', (e) => {
    if (!e.target || !e.target.closest || !e.target.closest('.theme-btn')) return;
    const next = isDark() ? 'light' : 'dark';
    root.dataset.theme = next;
    localStorage.setItem('theme', next);
    syncMeta();
  });
})();
