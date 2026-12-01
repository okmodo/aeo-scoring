---
type: reference
status: reference
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/public-url-egress.md#separate-deployment"
---


# Separate deployment — Public URL audit Worker

[[03 Implementation/Public URL audit Worker|Public URL audit Worker]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/public-url-egress.md#separate-deployment)

Use the existing backend lockfile and a new Worker named `aeo-audit-public-20261105`. Create a dedicated D1 database, apply [schema.sql](../../../backend/schema.sql) and set `AEO_PUBLIC_AUDIT_DB_ID` to that new database ID. Generate `AUDIT_RATE_SECRET` in a protected temporary JSON file. This deployment does not use the existing demo database or change the front end.

From the repository root, install backend dependencies with `npm ci --ignore-scripts --no-audit --no-fund --prefix backend`. From `backend/public-deploy`, run:

```sh
../node_modules/.bin/vite build --config ../vite.config.mjs
cf deploy --prebuilt --mode production --dry-run --provision=false
cf deploy --prebuilt --mode production --provision=false --secrets-file /path/to/protected-secret.json
```

Send a POST to `/api/v1/audits` with `{"url":"https://merchant.example.com/product"}` and poll the response's `statusUrl`. Test deployment separately from PR CI.

[Workers security model](https://developers.cloudflare.com/workers/reference/security-model/) · [Public fetch compatibility flag](https://developers.cloudflare.com/workers/configuration/compatibility-flags/#global-fetch-strictly-public) · [Robots Exclusion Protocol](https://www.rfc-editor.org/rfc/rfc9309.html)
