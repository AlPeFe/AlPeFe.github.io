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
    if (meta) meta.content = isDark() ? '#0f0f0e' : '#f6f4ef';
  };

  syncMeta();

  document.addEventListener('DOMContentLoaded', () => {
    const btn = document.querySelector('.theme-btn');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const next = isDark() ? 'light' : 'dark';
      root.dataset.theme = next;
      localStorage.setItem('theme', next);
      syncMeta();
    });
  });
})();
