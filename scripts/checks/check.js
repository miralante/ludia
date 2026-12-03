'use strict';
/* ============================================================
   Ludia: scripts/checks/check.js
   Structural check with no dependencies (plain Node only).
   Usage: node scripts/checks/check.js

   Shared rules (Cloudflare limits, CSP quoting, inline scripts, the
   zero-mention rule, per-file size) come from scripts/checks/check-common.js.
   The check also runs the engine and content tests: test-chess.js,
   test-minigames.js and test-ludia.js.

   Checks:
   1. Every .js file parses (node --check).
   2. Required files exist.
   3. strings.es.js and strings.en.js register the same keys, with the same
      placeholders, and no empty translation.
   4. Lessons and mini-games: counts, unique ids, copy for every step,
      exercise and option, valid diagrams and answers.
   5. Every i18n key used in markup or code exists in the strings.
   6. No speech synthesis (narration is not part of Ludia).
   7. sw.js: the precache list exists on disk, includes the runtime assets
      and the landing as "./", and carries a semantic VERSION.
   8. The landing has charset, viewport, Dublin Core and JSON-LD (FAQPage
      and SoftwareApplication), and robots.txt names the AI crawlers.
   9. No localStorage.clear(), external runtime, mojibake or scaffold
      placeholders in the shipped files.
   10. Zero-mention rule over every shipped page and script.
   11. Markdown links in the docs resolve.
   12. manifest.json icons exist and the PWA works from a sub-path.
   13. _headers and _redirects within Cloudflare's limits; CSP quoting.
   14. Per-file size: fails at 25 MiB, warns at 20 MiB.
   15. No executable inline <script> (the production CSP drops it).

   Output: "Structure/i18n/cache: N checks passed.", then the engine tests.
   On failure: the list and exit code 1.
   ============================================================ */

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { execFileSync } = require('child_process');
const common = require('./check-common.js');

const ROOT = path.resolve(__dirname, '..', '..');
const report = common.newReport();
const check = (condition, text) => {
  report.checks++;
  if (!condition) report.failures.push(text);
};
const read = (file) => fs.readFileSync(path.join(ROOT, file), 'utf8');
const exists = (file) => fs.existsSync(path.join(ROOT, file));

const files = common.walk(ROOT, common.skipDirs('.cache'))
  .map((f) => common.rel(ROOT, f))
  .filter((f) => !path.basename(f).startsWith('.tmp'));

/* 1. JS syntax */
files.filter((f) => /\.(js|cjs)$/.test(f)).forEach((file) => {
  report.checks++;
  try {
    execFileSync(process.execPath, ['--check', path.join(ROOT, file)], { stdio: 'pipe' });
  } catch (error) {
    report.failures.push(`${file}: ${String(error.stderr).trim().split('\n')[0]}`);
  }
});

/* 2. Required files */
const REQUIRED = ['AGENTS.md', 'CLAUDE.md', 'README.md', 'README.es.md', 'LICENSE', 'CONTRIBUTING.md', 'CONTRIBUTING.es.md', 'CODE_OF_CONDUCT.md', 'CODE_OF_CONDUCT.es.md', 'SECURITY.md', 'SECURITY.es.md', 'CI-CD.md', '_headers', '.assetsignore', 'wrangler.toml', '404.html', 'index.html', 'app.js', 'data.js', 'chess.js', 'minigames.js', 'manifest.json', 'sw.js', 'scripts/checks/check-version-bump.js', '.github/workflows/validate.yml', 'doc/en/index.md', 'doc/es/indice.md', 'llms.txt', 'robots.txt', 'sitemap.xml'];
REQUIRED.forEach((file) => check(exists(file), 'Missing ' + file));

/* 3. es/en dictionaries: the same keys, placeholders and no empty values */
const dictionaries = {};
function flatten(obj, prefix, out) {
  out = out || {};
  prefix = prefix || '';
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? prefix + '.' + k : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) flatten(v, key, out);
    else out[key] = v;
  }
  return out;
}
for (const lang of ['es', 'en']) {
  vm.runInNewContext(read('strings.' + lang + '.js'), { window: { App: { i18n: { register(data, locale) { dictionaries[locale] = flatten(data); } } } } });
}
const keys = Object.keys(dictionaries.es).sort();
check(JSON.stringify(keys) === JSON.stringify(Object.keys(dictionaries.en).sort()), 'ES/EN key parity');
for (const key of keys) {
  const markers = (text) => [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join();
  check(markers(dictionaries.es[key]) === markers(dictionaries.en[key]), 'Placeholder mismatch ' + key);
  check(dictionaries.es[key].length > 0 && dictionaries.en[key].length > 0, 'Empty translation ' + key);
}

/* 4. Lessons and mini-games (the engine's content contract) */
const lessons = require('../../data.js');
check(lessons.length === 14, '14 lessons required');
const ids = new Set();
for (const lesson of lessons) {
  check(!ids.has(lesson.id), 'Duplicate lesson ' + lesson.id);
  ids.add(lesson.id);
  for (const suffix of ['title', 'intro', ...Array.from({ length: lesson.steps }, (_, i) => 'step.' + i)]) {
    check(keys.includes('lesson.' + lesson.id + '.' + suffix), 'Missing lesson text ' + lesson.id + '.' + suffix);
  }
  for (const [square, p] of Object.entries(lesson.pos)) {
    check(/^[a-h][1-8]$/.test(square) && /^[prnbqkPRNBQK]$/.test(p), 'Invalid diagram ' + lesson.id);
  }
  for (const q of lesson.exercises) {
    check(!ids.has(q.id), 'Duplicate exercise ' + q.id);
    ids.add(q.id);
    check(keys.includes(q.key + '.text') && keys.includes(q.key + '.hint'), 'Missing exercise copy ' + q.id);
    if (q.type === 'choice') {
      check(q.answer >= 0 && q.answer < q.options, 'Invalid correct answer ' + q.id);
      for (let i = 0; i < q.options; i++) check(keys.includes(q.key + '.a.' + i), 'Missing option ' + q.id);
    } else if (q.type === 'locate') {
      check(/^[a-h][1-8]$/.test(q.to), 'Invalid location task ' + q.id);
    } else {
      check(q.from in lesson.pos && /^[a-h][1-8]$/.test(q.to), 'Invalid movement task ' + q.id);
    }
  }
}
check(lessons.flatMap((l) => l.exercises).length === 29, '29 exercises required');
const miniCatalog = require('../../minigames.js').catalog;
check(miniCatalog.length === 12, '12 mini-games required');
for (const challenge of miniCatalog) {
  check(!ids.has(challenge.id), 'Duplicate mini-game ' + challenge.id);
  ids.add(challenge.id);
  check(lessons.some((l) => l.id === challenge.lesson), 'Missing review lesson ' + challenge.id);
  for (const suffix of ['title', 'intro', 'rule']) {
    check(keys.includes('mini.' + challenge.id + '.' + suffix), 'Missing mini-game copy ' + challenge.id + '.' + suffix);
  }
}

/* The sources that render text: pages and scripts, not the docs or the tests. */
const sourceFiles = files.filter((f) => /\.(html?|js)$/.test(f) && !f.startsWith('scripts/') && !f.startsWith('doc/') && !f.startsWith('tests/'));

/* 5. Every i18n key used in markup or code exists. Covers every page and
   script, not only index.html and app.js. A key built at run time
   (t('a.' + x)) is not checked: its literal is followed by '+'. */
/* A page registers the root strings plus the strings of its own folder
   (about/ and legal/ ship their own strings.<locale>.js). */
function keysFor(file) {
  const set = new Set(keys);
  const dir = path.dirname(path.join(ROOT, file));
  const own = path.join(dir, 'strings.es.js');
  if (dir !== ROOT && fs.existsSync(own)) {
    const dict = common.extractDict(own);
    if (dict) common.flattenKeys(dict).forEach((k) => set.add(k));
  }
  return set;
}
/* Only unambiguous uses are checked. The game views (games/*.js) receive a
   local `t` as a parameter, with their own keys, so a bare t('…') is not an
   App.i18n call there. A bare t('…') counts only in the files that alias
   App.i18n.t as `t`. A key must start with a letter: `data-i18n="..."` in a
   comment is a placeholder, not a key. */
const KEY_ALIAS_FILES = new Set(['app.js', 'about/about.js']);
const KEY = '[A-Za-z][\\w.-]*';
for (const file of sourceFiles) {
  const text = read(file);
  const known = keysFor(file);
  const usedKeys = [];
  if (/\.html?$/.test(file)) {
    for (const m of text.matchAll(new RegExp(`\\bdata-i18n[\\w-]*="(${KEY})"`, 'g'))) usedKeys.push(m[1]);
  }
  for (const m of text.matchAll(new RegExp(`App\\.i18n\\.t\\(\\s*(['"])(${KEY})\\1\\s*[,)]`, 'g'))) usedKeys.push(m[2]);
  if (KEY_ALIAS_FILES.has(file)) {
    for (const m of text.matchAll(new RegExp(`(?<![\\w.])t\\(\\s*(['"])(${KEY})\\1\\s*[,)]`, 'g'))) usedKeys.push(m[2]);
  }
  for (const key of usedKeys) check(known.has(key), `Unknown literal translation ${key} (${file})`);
}

/* 6. No narration: Ludia has no speech synthesis */
for (const file of sourceFiles.filter((f) => /\.js$/.test(f))) {
  check(!/speechSynthesis|SpeechSynthesisUtterance|\btts\b/.test(read(file)), `Narration must not return (${file})`);
}

/* 7. sw.js: precache list and VERSION */
const sw = read('sw.js');
const swEntries = sw.match(/var (?:ARCHIVOS|FILES) = \[([\s\S]*?)\];/);
check(swEntries, 'Missing SW precache manifest');
const entries = swEntries ? [...swEntries[1].matchAll(/"(.+?)"/g)].map((m) => m[1]) : [];
check(/var VERSION = 'ludia-v\d+'/.test(sw), 'Missing semantic SW version');
for (const entry of entries) check(entry === './' || exists(entry.slice(2)), 'Missing precache file ' + entry);
/* The landing is precached under "./", not "./index.html": Cloudflare answers
   "/index.html" with a 307, and a service worker cannot serve a redirected
   response to a navigation. */
for (const file of files.filter((f) => /^(?:index\.html|app\.js|ludia\.js|games\/|chess\.js|minigames\.js|data\.js|strings\..*\.js|manifest\.json|assets\/)/.test(f))) {
  const wanted = file === 'index.html' ? './' : './' + file;
  check(entries.includes(wanted), 'Uncached runtime asset ' + wanted);
}

/* 8. Landing: metadata for search and answer engines */
const html = read('index.html');
for (const match of html.matchAll(/(?:src|href)="([^"#?]+)"/g)) {
  if (!/^(https?:|mailto:)/.test(match[1])) check(exists(match[1].split('?')[0]), 'Missing HTML asset ' + match[1]);
}
check(html.includes('charset="UTF-8"') && html.includes('width=device-width, initial-scale=1'), 'Missing UTF-8/viewport');
check((html.match(/name="DC\./g) || []).length >= 7, 'Missing Dublin Core');
const ld = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
check(Boolean(ld), 'Missing JSON-LD block');
const graph = ld ? JSON.parse(ld[1])['@graph'] || [] : [];
check(graph.some((n) => n['@type'] === 'FAQPage'), 'Missing FAQ metadata');
check(graph.some((n) => n['@type'] === 'SoftwareApplication'), 'Missing software metadata');
check(['GPTBot', 'ClaudeBot', 'PerplexityBot', 'CCBot', 'Google-Extended', 'Applebot-Extended', 'anthropic-ai', 'cohere-ai', 'Claude-Web'].every((ua) => read('robots.txt').includes(ua)), 'Missing crawler list');

/* 9 and 10. Shipped files: forbidden patterns, then the zero-mention rule */
const publicFiles = files.filter((f) => !f.startsWith('scripts/') && !f.startsWith('doc/') && (/\.(html|js|json)$/.test(f) || /^README/.test(f)));
for (const file of publicFiles) {
  const text = read(file);
  check(!/localStorage\.clear\s*\(/.test(text), 'Unscoped deletion in ' + file);
  check(!/fonts\.googleapis|cdn\.jsdelivr|unpkg\.com|google-analytics|https?:\/\/.*(?:fetch\(|XMLHttpRequest)/.test(text), 'External runtime in ' + file);
  check(!text.includes('�') && !/\{\{(?:SLUG|DOMAIN|DISPLAY|GIT_ORG)/.test(text), 'Encoding or scaffold placeholder in ' + file);
}
common.checkForbiddenTerms(report, ROOT, publicFiles.map((f) => path.join(ROOT, f)));

/* 11. Markdown links in the docs resolve */
for (const file of files.filter((f) => f.endsWith('.md'))) {
  for (const m of read(file).matchAll(/\]\(([^)]+)\)/g)) {
    const target = m[1].split('#')[0];
    if (!target || /^(https?:|mailto:)/.test(target)) continue;
    check(fs.existsSync(path.resolve(ROOT, path.dirname(file), target)), file + ': broken doc link ' + target);
  }
}

/* 12. PWA manifest */
const manifest = JSON.parse(read('manifest.json'));
manifest.icons.forEach((icon) => check(exists(icon.src), 'Missing install icon ' + icon.src));
check(manifest.scope === './' && manifest.start_url === './', 'PWA must support static subdirectories');

/* 13. Cloudflare Pages limits and CSP quoting */
common.checkHeaders(report, ROOT);
common.checkCspQuoting(report, ROOT);
common.checkRedirects(report, ROOT);

/* 14. Per-file size */
common.checkFileSizes(report, ROOT, common.walk(ROOT));

/* 15. No executable inline <script>. Ludia's CSP forbids them. */
common.checkInlineScripts(report, ROOT, { skip: common.skipDirs('doc', 'test-results'), fatal: true });

if (report.failures.length) {
  common.finish(report);
  process.exit(1);
}
console.log(`Structure/i18n/cache: ${report.checks} checks passed.`);
execFileSync(process.execPath, [path.join(__dirname, 'test-chess.js')], { stdio: 'inherit' });
execFileSync(process.execPath, [path.join(__dirname, 'test-minigames.js')], { stdio: 'inherit' });
execFileSync(process.execPath, [path.join(__dirname, 'test-ludia.js')], { stdio: 'inherit' });
