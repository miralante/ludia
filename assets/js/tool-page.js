/* Tool page bootstrap: one game per page under tools/<slug>/.
   The game itself is drawn by ludia.js, unchanged. This script only supplies the
   context the renderer needs (the page's main, dialog and announcer), keeps the
   game's own routes (#ludia/<id>/...) on this page, and sends every other route to
   the page that owns it, or to the catalogue. */
(function () {
  'use strict';
  const App = window.App;
  const main = document.getElementById('content');
  const dialog = document.getElementById('dialog');
  const gameId = document.body.getAttribute('data-ludia-game');
  let modalReturn = null, announcementTimer = null;

  const stage = document.getElementById('gameArea');
  const bar = document.getElementById('progressBar');
  const fill = document.getElementById('progressFill');
  const instruction = document.getElementById('instruction');
  const game = window.LudiaGames.get(gameId);
  const pick = pair => Array.isArray(pair) ? pair[App.i18n.locale() === 'en' ? 1 : 0] : String(pair || '');

  const esc = value => String(value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  function save(key, value) { App.storage.write(key, value); }

  function announce(message) {
    clearTimeout(announcementTimer);
    const live = document.getElementById('announcer');
    live.textContent = '';
    announcementTimer = setTimeout(() => { live.textContent = message; }, 40);
  }

  function go(hash) {
    if (location.hash === '#' + hash) render(true);
    else location.hash = hash;
  }

  function confirm(title, text, actionKey, callback, danger = false) {
    const t = key => App.i18n.t(key);
    modalReturn = document.activeElement;
    dialog.innerHTML = `<h2 id="dialog-title">${esc(t(title))}</h2><p>${esc(t(text))}</p><div class="actions"><button type="button" class="button secondary" data-action="close-dialog">${esc(t('common.cancel'))}</button><button type="button" class="button ${danger ? 'danger' : ''}" id="confirm-action">${esc(t(actionKey))}</button></div>`;
    dialog.showModal();
    dialog.querySelector('[data-action="close-dialog"]').focus();
    dialog.querySelector('#confirm-action').addEventListener('click', () => {
      dialog.close();
      if (modalReturn?.isConnected) modalReturn.focus();
      callback();
    });
  }

  dialog.addEventListener('click', event => {
    if (event.target.closest('[data-action="close-dialog"]')) {
      dialog.close();
      if (modalReturn?.isConnected) modalReturn.focus();
    }
  });

  function render(focus) {
    window.Ludia.stop();
    const parts = location.hash.slice(1).split('/');
    const view = parts[0], target = parts[1];

    if (view !== 'ludia' || !target) {
      // Empty hash: open this game. Any other route (the catalogue, '#home'): the catalogue page.
      if (view === '' && !target) location.hash = '#ludia/' + gameId;
      else location.replace('/');
      return;
    }
    if (target !== gameId) {
      // A route of another game: its own page, or the catalogue for games still on the single-page app.
      location.replace((window.Ludia.pageFor(target) || '/') + '#' + location.hash.slice(1));
      return;
    }

    window.Ludia.handle(parts, {
      main: stage,
      settings: {},
      save,
      announce,
      go,
      render: shouldFocus => render(shouldFocus !== false),
      confirm
    });
    showProgress(parts);
    if (focus) main.focus({ preventScroll: true });
  }

  /* The bar counts the lessons of the rules and the exercises; the other screens have none. */
  function showProgress(parts) {
    const phase = parts[2], step = Number(parts[3]) || 0, total = game?.lessons?.length || 0;
    const sequence = (phase === 'rules' || phase === 'exercises') && total > 0;
    bar.classList.toggle('hidden', !sequence);
    if (!sequence) return;
    const percent = Math.round((Math.min(step, total) / total) * 100);
    fill.style.width = percent + '%';
    bar.setAttribute('aria-valuenow', String(percent));
  }

  if (game) {
    document.getElementById('activityTitle').textContent = pick(game.title);
    document.title = pick(game.title) + ' — Ludia';
    instruction.textContent = pick(game.description);
  }

  window.addEventListener('hashchange', () => render(true));

  /* Language change without a reload: repaint the page text and redraw this game from the same state. */
  document.addEventListener('DOMContentLoaded', function () {
    if (!window.LocalePicker || typeof window.LocalePicker.repaint !== 'function') return;
    window.LocalePicker.repaint(function () { render(false); });
  });
  render(false);
}());
