(() => {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;
  const label = btn.querySelector('.theme-label');

  const syncLabel = () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (label) label.textContent = isDark ? 'Light' : 'Dark';
  };

  syncLabel();

  btn.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (isDark) {
      document.documentElement.removeAttribute('data-theme');
      try {
        localStorage.setItem('gustavoeso-theme', 'light');
      } catch (_) {}
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      try {
        localStorage.setItem('gustavoeso-theme', 'dark');
      } catch (_) {}
    }
    syncLabel();
  });
})();
