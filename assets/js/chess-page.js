/* Chess page: the chess routes (#learn, #lesson, #play, ...) are drawn by app.js, as on
   the catalogue page. This script keeps the page on its own URL: an empty hash opens the
   chess overview, the catalogue route goes to the catalogue, and the route of another
   game goes to that game's page. It also drives the page's progress bar during a lesson. */
(function () {
  'use strict';
  const App = window.App;
  const bar = document.getElementById('progressBar');
  const fill = document.getElementById('progressFill');
  const instruction = document.getElementById('instruction');
  const pick = pair => Array.isArray(pair) ? pair[App.i18n.locale() === 'en' ? 1 : 0] : String(pair || '');

  function showProgress(parts) {
    const lesson = parts[0] === 'lesson' ? window.LudiaLessons.find(l => l.id === parts[1]) : null;
    const total = lesson ? lesson.steps : 0;
    bar.classList.toggle('hidden', !total);
    if (!total) return;
    const percent = Math.round((Math.min(Number(parts[2]) || 0, total) / total) * 100);
    fill.style.width = percent + '%';
    bar.setAttribute('aria-valuenow', String(percent));
  }

  function guard() {
    const hash = location.hash.slice(1);
    const parts = hash.split('/');
    if (hash === '') { location.hash = '#ludia/chess'; return; }
    if (parts[0] === 'home') { location.replace('/'); return; }
    if (parts[0] === 'ludia' && parts[1] && parts[1] !== 'chess') {
      location.replace((window.Ludia.pageFor(parts[1]) || '/') + '#' + hash);
      return;
    }
    showProgress(parts);
  }

  instruction.textContent = pick(window.LudiaCopy.chessDesc);
  document.getElementById('activityTitle').textContent = pick(window.LudiaCopy.chess);
  window.addEventListener('hashchange', guard);
  guard();
}());
