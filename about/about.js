/* Ludia — «Sobre la app». Aplica el idioma a los textos data-i18n.
   Mismo orden que la app: ?lang=, luego el idioma guardado, luego el del navegador. */
(function () {
  'use strict';
  if (!window.App || !window.App.i18n) return;
  var i18n = window.App.i18n;

  function detect() {
    var q = new URLSearchParams(location.search).get('lang');
    if (q === 'es' || q === 'en') return q;
    try {
      var saved = localStorage.getItem('ludia:locale');
      if (saved === 'es' || saved === 'en') return saved;
    } catch (_) {}
    /* The browser's languages in order: the first one we support wins (suite standard §2, decision 5). */
    var list = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || ''];
    for (var i = 0; i < list.length; i++) {
      var prefix = String(list[i] || '').toLowerCase().split(/[-_]/)[0];
      if (prefix === 'es' || prefix === 'en') return prefix;
    }
    return 'en';
  }

  function apply(lang) {
    document.documentElement.lang = lang;
    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) nodes[i].textContent = i18n.t(nodes[i].getAttribute('data-i18n'));
    document.title = i18n.t('about.pageTitle');
  }

  window.LocalePicker = window.LocalePicker || {};
  window.LocalePicker.onChange = function (lang) {
    if (lang !== 'es' && lang !== 'en') return;
    try { localStorage.setItem('ludia:locale', lang); } catch (_) {}
    var url = new URL(location.href);
    url.searchParams.set('lang', lang);
    history.replaceState(null, '', url);
    apply(lang);
  };

  apply(detect());
})();
