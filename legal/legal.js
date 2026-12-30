/* Ludia — «Protección de datos». Aplica el idioma a los textos data-i18n.
   El idioma lo resuelve el motor compartido (App.i18n.locale()), como en toda la app. */
(function () {
  'use strict';
  if (!window.App || !window.App.i18n) return;
  var i18n = window.App.i18n;

  function apply(lang) {
    document.documentElement.lang = lang;
    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) nodes[i].textContent = i18n.t(nodes[i].getAttribute('data-i18n'));
    var labelled = document.querySelectorAll('[data-i18n-aria]');
    for (var j = 0; j < labelled.length; j++) labelled[j].setAttribute('aria-label', i18n.t(labelled[j].getAttribute('data-i18n-aria')));
    document.title = i18n.t('legal.pageTitle');
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (!window.LocalePicker || typeof window.LocalePicker.repaint !== 'function') return;
    window.LocalePicker.repaint(function (lang) {
      apply(lang);
    });
  });

  apply(i18n.locale());
})();
