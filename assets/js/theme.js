/* Day / Night theme. Loaded in <head> (not deferred) so the theme is set
   before the page is drawn: no white flash on Night.
   First visit: follows the device setting. After a click: the choice is
   remembered in localStorage and used on every page. */
(function () {
  var root = document.documentElement;
  var KEY = 'theme';
  var dark = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function stored() {
    try { var t = localStorage.getItem(KEY); return t === 'night' || t === 'day' ? t : null; } catch (e) { return null; }
  }

  function apply(theme) {
    root.setAttribute('data-theme', theme);
    var btn = document.getElementById('themeToggle');
    if (!btn) return;
    var nl = root.lang === 'nl';
    var night = theme === 'night';
    btn.setAttribute('aria-label', night
      ? (nl ? 'Schakel naar dagmodus' : 'Switch to day mode')
      : (nl ? 'Schakel naar nachtmodus' : 'Switch to night mode'));
  }

  apply(stored() || (dark && dark.matches ? 'night' : 'day'));

  // no choice made yet: follow the device when it switches between light and dark
  if (dark && dark.addEventListener) {
    dark.addEventListener('change', function (e) { if (!stored()) apply(e.matches ? 'night' : 'day'); });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.getElementById('themeToggle');
    if (!btn) return;
    apply(root.getAttribute('data-theme'));
    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'night' ? 'day' : 'night';
      apply(next);
      try { localStorage.setItem(KEY, next); } catch (e) { /* private mode: works for this page only */ }
    });
  });
})();
