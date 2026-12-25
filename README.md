# <img src="assets/img/logo.svg" alt="" height="40"> Ludia

> 🌐 **Other languages:** [Español](README.es.md)
>
> 🚀 **Try it live:** [ludia.apptonomia.uk](https://ludia.apptonomia.uk/)

[![GNU AGPL v3.0 License](https://img.shields.io/badge/license-AGPL--3.0-blue.svg)](LICENSE)
[![No dependencies](https://img.shields.io/badge/dependencies-none-success.svg)](#-features)
[![Static site](https://img.shields.io/badge/build-none-informational.svg)](#-features)
[![PWA](https://img.shields.io/badge/PWA-installable-5A0FC8.svg)](manifest.json)
[![i18n](https://img.shields.io/badge/i18n-es%20%7C%20en-yellow.svg)](#-project-documentation-bilingual)
[![CI](https://img.shields.io/badge/CI-node%20scripts%2Fcheck.js-blue.svg)](.github/workflows/validate.yml)
[![Contributor Covenant](https://img.shields.io/badge/Contributor%20Covenant-2.1-4baaaa.svg)](CODE_OF_CONDUCT.md)

Ludia is a free, static, dependency-free web app that brings eight board and puzzle games
to life, each with visual rules, interactive exercises and full local play. No accounts,
no cookies, no analytics: everything runs in the browser and progress is saved only in
`localStorage`, on the user's own device.

- 🌐 **App**: [ludia.apptonomia.uk](https://ludia.apptonomia.uk/)
- 📦 **Repository**: [github.com/miralante/ludia](https://github.com/miralante/ludia)
- 💻 **Run locally**: open `index.html` in a browser, or serve the folder with any
  static server (`npx serve .` / `python -m http.server 8080`).

---

## 📖 About

Ludia is an **adapted-games catalogue**: eight games (tic-tac-toe, connect four, battleship,
visual sudoku, tetris, dominoes, checkers and chess). Each has a rules section, interactive
exercises that rehearse the rules step by step, and a full local match against the built-in
engine, or against another person on the same device. The product definition is in
[`doc/en/product.md`](doc/en/product.md).

Ludia is part of the **Miralante** suite; see [🌐 The Miralante suite](#-the-miralante-suite--projects-in-the-suite) below.

---

## 🎯 Goals

- ♟️ **Offer eight games with rules, exercises and matches**, taught step by step.
- 🎮 **Let a new user play within minutes**, with no tutorial.
- 🌐 **Stay bilingual**: Spanish is the source of truth, English keeps parity.
- 🔒 **Keep progress on the device**: saved games live in `localStorage`, under the `ludia:` prefix.
- 📦 **Work offline** as a PWA, and stay dependency-free.
- 🖐️ **Meet the suite's accessibility baseline**: large text, high contrast, keyboard controls, optional hints, undo and saved games; sounds off by default.

Each goal is backed by a section of [`doc/en/spec.md`](doc/en/spec.md).

---

## 👥 Audience & roles

Ludia is designed for the **typical user profile** (usuario/persona tipo): anyone who wants to learn and play adapted games on their own device, with no account and no pressure. The three roles are defined once, in [`doc/en/roles.md`](doc/en/roles.md). For this repository:

| Role | What they do here |
|---|---|
| 👤 **End user** | Plays the games in the browser. Nothing else to read. |
| ❤️ **Support** | Helps choose games, or uses Ludia with a group. See [`CONTRIBUTING.md`](CONTRIBUTING.md). |
| 💻 **Build** | Implements, maintains and deploys. Starts with [`CLAUDE.md`](CLAUDE.md). |

---

## ✨ Features

- ♟️ **Eight games**, each with visual rules, interactive exercises and local play for one or two players.
- 🖐️ **Accessibility**: keyboard controls, large text, high contrast, optional hints and undo; sounds off by default.
- 📦 **Offline-capable PWA**, bilingual, and no runtime dependencies.

How the app is built: [`doc/en/technical.md`](doc/en/technical.md). The list of games and their rules is in [`doc/en/activities.md`](doc/en/activities.md) and [`doc/en/mini-games.md`](doc/en/mini-games.md).

---

## 📚 Project documentation (bilingual)

Start from this index and open the document that answers your question.

| I want to… | Read |
|---|---|
| Learn the general principles of the suite | [`doc/en/spec.md`](doc/en/spec.md) |
| Understand what Ludia is and who it is for | [`doc/en/product.md`](doc/en/product.md) |
| See the design and the interface | [`doc/en/design.md`](doc/en/design.md) |
| Learn the accessibility rules and who the user is | [`doc/en/accessibility.md`](doc/en/accessibility.md) |
| Know who does what | [`doc/en/roles.md`](doc/en/roles.md) |
| See how the app is built | [`doc/en/technical.md`](doc/en/technical.md) |
| Add a new game | [`doc/en/adding-games.md`](doc/en/adding-games.md) |
| Check validation and tests | [`doc/en/validation.md`](doc/en/validation.md) |
| Add or change a language | [`doc/en/i18n.md`](doc/en/i18n.md) |
| Know how it is deployed | [`CI-CD.md`](CI-CD.md) |
| Browse every document | [`doc/en/index.md`](doc/en/index.md) |

The Spanish version of every document is in `doc/es/` (index: [`doc/es/indice.md`](doc/es/indice.md)).

### 📄 Other repo documents

| Document | Audience |
|---|---|
| [`CONTRIBUTING.md`](CONTRIBUTING.md) | Anyone who wants to contribute |
| [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md) | Contributor Covenant 2.1 |
| [`SECURITY.md`](SECURITY.md) | How to report a security issue privately |
| [`CLAUDE.md`](CLAUDE.md) | AI agents: operational workflow and approvals |

---

## 🛠️ Adding or expanding content

Ludia is a registry of independent games. A new game is a set of files registered in the
catalogue, the router and the service worker. Follow [`doc/en/adding-games.md`](doc/en/adding-games.md)
step by step; read it first for the design rules, tone and accessibility requirements for our audience.

---

## ✅ Validating changes

```bash
node scripts/checks/check.js
node scripts/checks/check-version-bump.js
```

No `npm install` is needed: the scripts use only Node's standard library. The first checks
JavaScript syntax, file anatomy, language parity and the game catalogue. The second confirms
that a change to a cached file came with a `VERSION` bump in `sw.js`. Browser tests are described in [`doc/en/validation.md`](doc/en/validation.md).

---

## ☁️ Deploying

This project is a fully static site (HTML/CSS/JS, no build step needed to run it), so it ships directly to **[Cloudflare Workers (static assets)](https://developers.cloudflare.com/workers/static-assets/)** through its built-in GitHub integration. The HTTP security headers live in [`_headers`](_headers), and the project metadata in [`wrangler.toml`](wrangler.toml). See [`CI-CD.md`](CI-CD.md) for the full runbook (rebuild, rollback, custom domain, credential rotation).

---


## 🛡️ Security

This project is a fully client-side static site: no backend, no database, no telemetry, no third-party runtime. The threat model is essentially "what a hostile offline page could do to the same origin", which the browser already sandboxes. See [`SECURITY.md`](SECURITY.md) (or [`SECURITY.es.md`](SECURITY.es.md)) for how to report a suspected issue privately.

---


## 📄 License

GNU AGPL v3.0 — see [`LICENSE`](LICENSE).
belong to their authors and are distributed under their own licences.

---

## 🤝 Contributing

Issues and pull requests are welcome. See [`CONTRIBUTING.md`](CONTRIBUTING.md) for the workflow (and [`CONTRIBUTING.es.md`](CONTRIBUTING.es.md) for the Spanish version). All participants are expected to follow [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md).

---


## 🧹 Housekeeping

`node_modules` and build artifacts are git-ignored and never committed. To clear the local PWA cache during development, unregister the service worker from DevTools (`Application → Service workers → Unregister`) and clear site data.

---


## 🌐 The Miralante suite — projects in the suite

This app is one of **seven apps** in the **Miralante** suite. Apptonomia is the portal that introduces the suite; the apps are peers, each with its own repository.

| Project | What it is | Repository |
|---|---|---|
| **Apptonomia** *(portal — landing only, no app)* | Landing page that introduces the Miralante suite | [github.com/miralante/apptonomia](https://github.com/miralante/apptonomia) |
| [Calculia](https://calculia.apptonomia.uk/) | Math and logical reasoning | [github.com/miralante/calculia](https://github.com/miralante/calculia) |
| **Ludia** *(this repo)* | Adapted games with rules, exercises and matches | [github.com/miralante/ludia](https://github.com/miralante/ludia) |
| [Memofun](https://memofun.apptonomia.uk/) | Flashcards built around meaningful learning | [github.com/miralante/memofun](https://github.com/miralante/memofun) |
| [Okeymoney](https://okeymoney.apptonomia.uk/) | Personal finance and everyday autonomy | [github.com/miralante/okeymoney](https://github.com/miralante/okeymoney) |
| [Routime](https://routime.apptonomia.uk/) | Activities for routines and daily-life skills | [github.com/miralante/routime](https://github.com/miralante/routime) |
| [Sinonimia](https://sinonimia.apptonomia.uk/) | Easy-read dictionary | [github.com/miralante/sinonimia](https://github.com/miralante/sinonimia) |
| [Teclatlon](https://teclatlon.apptonomia.uk/) | Touch-typing with a physical keyboard | [github.com/miralante/teclatlon](https://github.com/miralante/teclatlon) |
