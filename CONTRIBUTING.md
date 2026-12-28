# Contributing to Ludia

> 🌐 **Other languages:** [Español](CONTRIBUTING.es.md)
>
> **Part of the [Miralante](https://apptonomia.uk) suite** —
> Ludia is one of eight sibling projects (Apptonomia, Calculia,
> Ludia, Memofun, Okeymoney, Routime, Sinonimia, Teclatlon).

Thanks for helping to improve the lessons and the games.

## 🔀 GitHub workflow

1. Search or create an issue (in Spanish or English).
2. Comment and agree on scope. Describe a concrete change and an example.
3. Create a branch (fork if you don't have push access).
4. Make your changes.
5. Open a Pull Request that references the issue.
6. Wait for a maintainer's review; the change is merged when approved.

### Branch conventions

- `feat/<slug>`: new features
- `fix/<slug>`: bug fixes
- `docs/<slug>`: documentation only
- `content/<slug>`: content only
- `i18n/<code>`: translation to a language

### Commits

- Message in **English**, summary in imperative.
- One thing per commit.
- If you close an issue, include `Closes #123` at the end.
- The subject is 72 characters at most; the `commit-msg` hook rejects longer ones.
- Enable the Git hooks once per clone: `node scripts/checks/check-version-bump.js --install-hooks`.

## ✅ Checklist before opening a PR

- [ ] `node scripts/checks/check.js` passes locally.
- [ ] Text is easy to read and matches in Spanish and English.
- [ ] A cached file changed: you bumped `VERSION` in `sw.js`.
- [ ] No new dependencies and no third-party calls.
- [ ] No personal data in examples, screenshots or reports.

Easy-read and accessibility changes need review with users and their support people; automated tests do not certify accessibility or learning gains. Review content with them before making learning-effectiveness claims.

This project follows [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md).
