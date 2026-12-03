/* Sets theme and language from localStorage before first paint. Kept as a file (not inline) so a strict CSP works. */
(function () {
  try {
    var root = document.documentElement;
    var theme = localStorage.getItem('yl-theme');
    root.setAttribute('data-theme', theme === 'light' ? 'light' : 'dark');
    var lang = localStorage.getItem('yl-lang');
    root.setAttribute('lang', lang === 'en' ? 'en' : 'de');
  } catch {
    /* storage blocked: defaults (dark, German) already set in index.html */
  }
})();
