# CI/CD: app-specific facts

Owned by this repository. Not replicated from apptonomia and not checked against the suite canon (`CI-CD.md` is). Holds only what the repository cannot show: dashboard settings and domains.

Every repository uses this shape: the same headings, in the same order. Replace each `<...>`. Write "None." under Notes when there is nothing to add.

## Worker

| Item | Value |
|---|---|
| Worker name | `ludia` (`wrangler.toml`) |
| Canonical URL | `https://ludia.apptonomia.uk` |
| Fallback URL | `https://ludia.miralante.workers.dev`, the same Worker on `workers.dev` |
| Custom domain set in | `wrangler.toml` (`routes` with `custom_domain = true`); the deployment provisions it in the Cloudflare account that owns the zone |

## Notes

None.
