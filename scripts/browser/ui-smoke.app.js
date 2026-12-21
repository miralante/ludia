'use strict';
/* App-owned checks for the shared UI crawler (scripts/browser/ui-smoke.js, the suite canon in
   apptonomia). This file belongs to ludia: it is not synced, and holds only what ludia does.
   The crawler calls the functions below; see apptonomia/doc for the contract. */
module.exports = function (h) {
  const { NAV_TIMEOUT, SETTLE_MS, assert, path, clickFirstVisible, answerVisibleQuestions, waitForMotion } = h;
async function exerciseLudia(page, route) {
  if (!route.includes('#')) return 0;
  let actions = 0;
  if (route.includes('/rules/')) {
    for (let i = 0; i < 20; i += 1) {
      if (!await clickFirstVisible(page, '[data-ludia="demo"], [data-ludia="next-rule"]')) break;
      actions += 1;
    }
  } else if (route.includes('/exercises/')) {
    actions += await answerVisibleQuestions(page, 32);
  } else if (route.endsWith('/play')) {
    if (await clickFirstVisible(page, '#ludia-setup button[type="submit"]')) {
      actions += 1;
      for (let i = 0; i < 3; i += 1) {
        const cell = page.locator('[data-cell]:visible').first();
        if (!await cell.isVisible().catch(() => false) ||
            !await cell.isEnabled().catch(() => false)) break;
        await cell.click({ timeout: 3000, force: true });
        actions += 1;
        await page.waitForTimeout(SETTLE_MS);
      }
      await clickFirstVisible(page, '[data-ludia="hint"], [data-ludia="undo"]');
    }
  } else if (route.includes('/minigame/')) {
    actions += await answerVisibleQuestions(page, 16);
    await clickFirstVisible(page, '[data-action="next"], [data-action="restart"]');
  } else {
    await clickFirstVisible(page, 'a[href*="/rules/"], a[href*="/exercises/"], a[href*="/play"]');
    actions += 1;
  }
  return actions ? 1 : 0;
}

  return {
    hashRoutes: ["#home","#settings","#learn","#exercise/all","#minigames","#play","#privacy","#minigame/rook-flag","#minigame/bishop-flag","#minigame/knight-flag","#minigame/pawn-flag","#minigame/rook-path","#minigame/bishop-path","#minigame/knight-path","#minigame/pawn-capture","#minigame/king-step","#minigame/rook-shield","#minigame/bishop-capture","#minigame/choose-safety","#ludia/tic-tac-toe","#ludia/connect-four","#ludia/battleship","#ludia/sudoku","#ludia/tetris","#ludia/domino","#ludia/checkers","#ludia/tic-tac-toe/rules/0","#ludia/tic-tac-toe/exercises/0","#ludia/tic-tac-toe/play","#ludia/tic-tac-toe/match","#ludia/connect-four/rules/0","#ludia/connect-four/exercises/0","#ludia/connect-four/play","#ludia/connect-four/match","#ludia/battleship/rules/0","#ludia/battleship/exercises/0","#ludia/battleship/play","#ludia/battleship/match","#ludia/sudoku/rules/0","#ludia/sudoku/exercises/0","#ludia/sudoku/play","#ludia/sudoku/match","#ludia/tetris/rules/0","#ludia/tetris/exercises/0","#ludia/tetris/play","#ludia/tetris/match","#ludia/domino/rules/0","#ludia/domino/exercises/0","#ludia/domino/play","#ludia/domino/match","#ludia/checkers/rules/0","#ludia/checkers/exercises/0","#ludia/checkers/play","#ludia/checkers/match"],
    ownSoundSettings: true,
    beforeControl: async function (page) { await waitForMotion(page); },
    journeyFor: async function (page, route) { return exerciseLudia(page, route); },
    nativeSettings: async function (page, baseUrl) {
      await page.goto(baseUrl + '/#settings', { waitUntil: 'domcontentloaded', timeout: NAV_TIMEOUT });
      await page.locator('.locale-settings-trigger').waitFor({ state: 'visible', timeout: NAV_TIMEOUT });
      await page.locator('.locale-settings-trigger').click();
      const gearDrawer = page.locator('#accessibility-settings');
      await gearDrawer.locator('[data-settings-size="large"]').click();
      assert.strictEqual(await page.locator('html').getAttribute('data-a11y-text'), 'large',
        'The large size set in the gear must apply to Ludia');
      await gearDrawer.locator('[data-settings-contrast]').check();
      assert.strictEqual(await page.locator('html').getAttribute('data-theme'), 'contrast',
        'The contrast set in the gear must activate the Ludia palette');
      await gearDrawer.locator('[data-settings-close]').click();
      await page.locator('[data-setting="names"]').check();
      assert.ok(await page.locator('html').evaluate(node => node.classList.contains('piece-names')),
        'Showing names must activate the piece labels');
      await page.locator('[data-setting="sounds"]').check();
      await page.evaluate(async () => window.App.sound.play('success'));
      assert.ok(await page.evaluate(() => window.__nativeSettingsTones) > 0,
        'Turning sounds on must allow the real Ludia sound');
      await page.locator('[data-setting="sounds"]').uncheck();
      const mutedAt = await page.evaluate(() => window.__nativeSettingsTones);
      await page.evaluate(async () => window.App.sound.play('success'));
      assert.strictEqual(await page.evaluate(() => window.__nativeSettingsTones), mutedAt,
        'Turning sounds off must mute the real Ludia sound');
      await page.evaluate(() => window.App.storage.write('progress', { lessons: ['test'], exercises: {}, minigames: {} }));
      await page.locator('[data-action="delete-data"]').click();
      await page.locator('#confirm-action').click();
      assert.strictEqual(await page.evaluate(() =>
        Object.keys(localStorage).some(key => key.startsWith('ludia:'))), false,
        'Deleting data must remove all Ludia progress and preferences');
    },
  };
};
