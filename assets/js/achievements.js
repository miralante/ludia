/* Achievements: Ludia's catalogue and rules. The mechanism (storage, unlock dates and
   the #achievement-notice line) is the suite engine, ./achievements-engine.js.
   Unlocked achievements are stored as { id: timestamp } under the 'ludia:achievements' key.
   Most achievements are derived from progress the app already saves ('ludia:progress' for
   chess and 'ludia:ludia-progress' for the other games), so sync() gives existing players
   credit retroactively. The streak and wins are noticed at runtime by app.js and ludia.js.
   An achievement earned while playing is announced once; the ones syncSilently() derives
   when a page opens are not (suite policy, spec.md §2.6). */
(function () {
  'use strict';
  const { storage, i18n } = window.App;
  const SOLVED = ['independent', 'supported'];
  const entry = (id, icon) => ({ id, icon, nameKey: 'achievement.' + id + '.text', descKey: 'achievement.' + id + '.desc', test: p => p[id] });
  const LIST = [
    entry('firstExercise', '⭐'),
    entry('tenExercises', '🌟'),
    entry('streak3', '🔥'),
    entry('allGames', '🎓'),
    entry('completeGame', '💯'),
    entry('champion', '🏆')
  ];
  const board = window.ApptonomiaAchievements.create({
    storageKey: window.App.STORAGE_PREFIX + 'achievements',
    catalog: LIST,
    newKey: 'achievement.new',
    t: (key, params) => i18n.t(key, params)
  });
  let streak = 0;
  const isObject = value => !!value && typeof value === 'object' && !Array.isArray(value);

  /** Which milestones the saved progress reaches now, by achievement id. */
  function snapshot() {
    const chess = storage.read('progress', {}), games = storage.read('ludia-progress', {});
    const chessSolved = map => isObject(map) ? Object.values(map).filter(v => SOLVED.includes(v)).length : 0;
    let total = isObject(chess) ? chessSolved(chess.exercises) + chessSolved(chess.minigames) : 0;
    if (isObject(games)) for (const saved of Object.values(games)) if (isObject(saved) && Array.isArray(saved.exercises)) total += saved.exercises.length;
    const catalog = (window.LudiaGames?.catalog || []).filter(g => g.lessons).map(g => g.id).concat('chess');
    const chessExercises = (window.LudiaLessons || []).flatMap(l => l.exercises);
    const chessDone = chessExercises.length > 0 && isObject(chess) && isObject(chess.exercises) && chessExercises.every(q => SOLVED.includes(chess.exercises[q.id]));
    const gameDone = (window.LudiaGames?.catalog || []).some(g => g.lessons && Array.isArray(games?.[g.id]?.exercises) && g.lessons.every(l => games[g.id].exercises.includes(l.id)));
    return {
      firstExercise: total >= 1,
      tenExercises: total >= 10,
      streak3: streak >= 3,
      allGames: isObject(games) && catalog.length > 1 && catalog.every(id => Array.isArray(games[id]?.matches) && games[id].matches.includes('finished')),
      completeGame: chessDone || gameDone
    };
  }

  /** Derives achievements from saved progress and announces the new ones. Safe to call often. */
  function sync() { board.announce(board.evaluate(snapshot())); }

  /** sync() without announcing: credit for progress saved on an earlier visit. */
  function syncSilently() { board.evaluate(snapshot()); }

  /** A match won against the computer: nothing in the saved progress says so. */
  function won() { board.announce(board.evaluate({ ...snapshot(), champion: true })); }

  /** Records a solved exercise. `firstTry` means no wrong attempt before the right
      answer. Hints never break the streak: support stays optional and unlabelled. */
  function solved(firstTry) {
    streak = firstTry ? streak + 1 : 0;
    sync();
  }

  /** Records a wrong attempt: the streak starts again. */
  function missed() { streak = 0; }

  /** Forgets runtime counters (used after "Delete data"). */
  function reset() { streak = 0; }

  window.App.achievements = { list: LIST, unlocked: board.unlocked, sync, syncSilently, won, solved, missed, reset };
}());
