(() => {
  const root = document.documentElement;
  if (!root.hasAttribute('data-studio-theme')) return;

  const key = 'ffg_theme';
  const system = window.matchMedia('(prefers-color-scheme: light)');

  function applyTheme() {
    let saved;
    try {
      saved = window.localStorage.getItem(key);
    } catch {
      // Match the homepage's device-based default when storage is unavailable.
    }
    const theme = saved === 'light' || saved === 'dark'
      ? saved
      : system.matches ? 'light' : 'dark';
    root.dataset.studioTheme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      // Pages may declare their own light/dark chrome colours on the meta tag.
      const light = meta.dataset.light || '#edf2e9';
      const dark = meta.dataset.dark || '#192b23';
      meta.setAttribute('content', theme === 'dark' ? dark : light);
    }
  }

  applyTheme();
  if (system.addEventListener) system.addEventListener('change', applyTheme);
  else if (system.addListener) system.addListener(applyTheme);
  window.addEventListener('pageshow', applyTheme);
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) applyTheme();
  });
})();