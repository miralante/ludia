# CI/CD: app-specific facts

Rendered from the suite template `apptonomia/doc/templates/CI-CD.app.md` with this app's values (`apptonomia/scripts/suite/ci-cd-app-md.js`). Do not edit this copy by hand: change the values in the renderer, or the template for every app. It holds only what the repository cannot show: dashboard settings and domains.

## Worker

| Item | Value |
|---|---|
| Worker name | `ludia` (`wrangler.toml`) |
| Canonical URL | `https://ludia.apptonomia.uk` |
| Fallback URL | `https://ludia.miralante.workers.dev`, the same Worker on `workers.dev` |
| Custom domain set in | `wrangler.toml` (`routes` with `custom_domain = true`); the deployment provisions it in the Cloudflare account that owns the zone |

## Notes

None.
