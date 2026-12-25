# Ludia architecture

## Multi-game platform

Ludia evolves this checkout from the original chess project into an eight-game catalogue. `ludia.js`
handles `#home` and `#ludia/<id>[/rules|exercises|play|match][/step]`.
The existing `app.js` keeps settings, privacy and the original chess routes.
The chess overview links to its 14 topics, 29 exercises, 12 challenges and matches.
Existing uncommitted compact-header styles and their notes below are preserved.

`games/shared.js` registers engines and provides seeded randomness. The seven
engines are pure, immutable and usable from Node. Each game supplies bilingual
curriculum, an engine and a view adapter. See [adding games](adding-games.md).
There are 58 new rules and 58 exercises in addition to the chess content.

New keys use the existing prefix: `ludia:ludia-progress` and
`ludia:ludia-sessions`. Successful exercises and viewed rules use stable IDs.
Each game has an independent save slot containing a version, options, seed and
legal actions. Restore replays actions through the engine; it does not trust a
serialized board. Malformed or illegal histories cannot resume. Data reset
clears both the old chess keys and the new slots, preserving other apps' keys.
Computer undo returns to the prior human turn. Local two-person undo takes back
one action. Tetris reload and undo stop automatic falling; manual play is default.

Variants: Battleship permits touching ships, one shot per turn even on a hit and
fleets 3/2/2 on 6 × 6 or 4/3/2/2 on 8 × 8. Sudoku generates unique solutions
for 2 × 2 or 2 × 3 regions. Tetris uses seven-piece bags and bounded rotation
offsets, not a claim of tournament rotation-system compliance. Dominoes is
two-person draw double-six: seven each, player 1 starts any tile, draw until a
move is possible or stock is exhausted; two passes compare remaining pips.

Checkers uses forward regular moves/captures, short kings, mandatory capture,
free choice of capture and complete multiple jumps. Crowning ends the turn.
Movement follows [WCDF English rules](https://wcdf.net/rules/rules_of_checkers_english.pdf).
Ludia automatically draws on three repetitions or 80 plies without capture or
promotion; these are stated product rules, not a tournament adjudication claim.

## Preserved chess architecture

Static site without dependencies, compilation or external service calls. Direct-file
opening works; the service worker requires HTTPS or localhost.

| File | Responsibility |
|---|---|
| index.html | Structure, navigation, dialog, live announcements and metadata |
| app.js | Hash routes, lessons, practice, support and game state |
| data.js | Learning order, diagrams and exercises without text |
| strings.es.js / strings.en.js | All text, including lessons and hints |
| assets/js/core.js | Translation, scoped storage and game sounds |
| chess.js | Pure rules functions without DOM or storage |
| sw.js | Full precache, version and cache isolation |
| scripts/checks/check.js | Structural checks and content/engine regressions |

## Rules and state

64-cell board: a8=0, h1=63. Uppercase means White. FEN includes turn, castling,
en passant, reversible-move counter and move number. `legalMoves` rejects moves
leaving the king in check. `play` validates UI and restored moves; `apply` is an
unchecked internal transition. Kings cannot be captured. Promotion explicitly offers
queen, rook, bishop and knight.

Automatic draws: stalemate, basic insufficient material, fivefold repetition and
75 moves per side without pawn moves/captures. Checkmate takes precedence. Threefold
repetition and the 50-move rule support claims. Repetition includes turn, castling
rights and en passant only when a legal capture exists. No prospective claims or
exhaustive dead-position detection; see spec.md.
Reference: [FIDE Laws of Chess](https://handbook.fide.com/chapter/e012023), articles
3, 5 and 9, consulted 2026-09-11.

The local opponent evaluates captures, attacked destinations and mate in one. No
remote AI. Its short response timer is canceled when leaving, opening a dialog,
hiding the tab or undoing. Returning resumes a pending turn.

## Data and sound

Keys: `ludia:settings`, `ludia:progress`, `ludia:game`. Guarded storage access;
invalid values are ignored. Progress IDs are checked against the catalog. Only
successes are kept, never error counts or timing. Games restore by replaying legal
moves from the initial position, never by trusting serialized boards. Undo removes
one move or a human/opponent pair. Two-step deletion touches only ludia: keys.
Concurrent tabs are not synchronized: the last write wins. Use one tab per device
for a consistent saved journey.

Web Audio generates brief tones for moves and completed goals. `sounds` defaults to false.
The audio context is created only after opt-in; mute or hiding the tab stops active sounds.

## Accessibility and tests

Board rows, gridcells, piece/square/state labels and roving tabindex. Arrow keys,
Home/End, Enter/Space and Escape. Select-list alternative with ≥48px controls for
small squares. Visible navigation, restored dialog focus and brief live announcements.
Real screen-reader and learner review is still required beyond automated tests.

`node scripts/checks/check.js` checks syntax, structure, translations/placeholders,
cache/disk parity, public terminology, configuration, rules and lesson regressions.
`node scripts/browser/test-browser.cjs` is optional QA with an already available Playwright
module specified by `PLAYWRIGHT_MODULE_PATH`. No product dependency or repository
package install is needed. Serve 127.0.0.1:8080 before running it.

For metadata, edit app.config.json and run the suite generators from `apptonomia/`:
`node scripts/build/build-head.js ../ludia` and `node scripts/build/build-llms-txt.js ../ludia`. This is maintenance, not a build needed to run the app.
See CI-CD.md for deployment and caching.

## Mini-games

`minigames.js` contains the catalog and pure `start`, `moves`, `play` and `solution`
functions. Smaller boards show a subset of normal chess coordinates. Breadth-first
search computes hints from the current state. Check challenges delegate to
`chess.js`; movement training does not require kings. `app.js` keeps the transient
state and undo history in memory. `ludia:progress.minigames` only saves completed
goals. Loading accepts older progress without that field; reset also removes goals.
`scripts/checks/test-minigames.js` checks all 178 reachable positions remain solvable.
`scripts/browser/test-minigames-browser.cjs` covers all 12 challenges, navigation, lists,
languages, screen sizes and offline use.

<!-- suite:technical:begin -->
## C. Common technique of the suite

This block is the same in every app and is locked: it is changed in
`apptonomia/doc/templates/doc/en/technical.md` and replicated. What an app does differently is in the rest of
this document, with the reason.

### C.1 The shape

- Every app is a **static site**: HTML, CSS and JavaScript with no frameworks and no build step. The root of
  the repository is what gets published.
- **Every page is a real address.** Navigation uses `<a>` links. The inner screens of a single-page app follow
  the contract in `apptonomia/doc/en/single-page-app.md`.
- `about/`, `legal/`, `celebration/` and `404.html` have the same shape in all of them. There is no settings
  page: the settings and the data deletion are in the gear drawer.
- The type of the app is `shape`, in `app.config.json`; `check-shape.js` checks what it requires.

### C.2 The shared code

- A component that two apps use is defined **once** in `apptonomia/scripts/suite/` and copied. The copy is never
  edited by hand: `scripts/checks/suite.lock.json` holds its record and the lint fails if it changes.
- There are two kinds of copy: the whole file, and the block between the `suite:<name>:begin` and
  `suite:<name>:end` markers. What is outside the markers belongs to the app.
- Scripts are classic and hang from `window.App`. The load order is part of the contract: first the core, then
  the texts, then the data and last the logic.

### C.3 Data on the device

- Only `localStorage`, `sessionStorage` or IndexedDB. No server, no accounts and no cookies.
- Every key carries the app's own prefix. The deletion is limited to that prefix;
  `localStorage.clear()` is never used, because it would delete data of others.
- What is saved and what is not is decided in [`spec.md`](spec.md) §2.4.

### C.4 What is not done

| No | Why |
|---|---|
| Run-time dependencies. `package.json` only has test tools | The app has to keep working without maintenance |
| Resources from other domains: CDN, fonts, analytics or APIs | Privacy and offline use |
| ES modules (`<script type="module">`) | The app can be opened from `file://` |
| Merging `about/` or `legal/` into `index.html` | It was tried and withdrawn: it broke the navigation |
| Interface text inside the HTML or the logic | It goes in `strings.<locale>.js` |
| Repeating `i18n.md` or `CI-CD.md` here | Two copies end up saying different things |

### C.5 Browsers

The current versions of Chrome, Edge, Firefox and **Safari, on iPhone and iPad too**. A feature Safari does not
have needs an alternative that does the same.

### C.6 Before calling a change done

`npm run lint` while editing and `npm run validate` before integrating. Then open in the browser what was
touched.
<!-- suite:technical:end -->
