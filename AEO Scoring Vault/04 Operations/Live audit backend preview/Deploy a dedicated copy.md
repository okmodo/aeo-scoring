---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/live-audit-preview.md#deploy-a-dedicated-copy"
---


# Deploy a dedicated copy — Live audit backend preview

[[04 Operations/Live audit backend preview|Live audit backend preview]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/live-audit-preview.md#deploy-a-dedicated-copy)

Check the account, the absence of an existing Worker named `aeo-audit-live-20261105`, and the dedicated D1 target before deploying. Use an existing Workers subdomain or a newly created subdomain if the account has never had one. Leave other projects, domains and existing settings untouched. The Worker config contains no custom domain routes.

1. Create a dedicated D1 database with `cf d1 create --name aeo-audit-live-20261105-db`. Set `AEO_AUDIT_PREVIEW_DB_ID` to its ID. Apply `backend/schema.sql` with `cf d1 query "$AEO_AUDIT_PREVIEW_DB_ID" --sql "$(cat backend/schema.sql)"` from the repository root.
2. In `backend/`, run `npm ci --ignore-scripts --no-audit --no-fund` and `cf deploy --dry-run --provision=false`. This uses the backend lockfile and Cloudflare Vite plugin.
3. Generate a 32-byte random secret in a protected temporary JSON file with key `AUDIT_RATE_SECRET`. Deploy from `backend/` using `cf deploy --provision=false --secrets-file <protected-file>` and remove the temporary file afterward. Keep deployment separate from PR checks.

Submit the exact approved URL through POST /api/v1/audits, then poll the returned statusUrl. A repeat submission after a successful partial report should return the same assessment ID with cache.hit true. Unlisted submissions receive HTTP 400 before storage or retrieval. Retrieval failures for an approved submission end as unable_to_assess without a score. A terminal response with robots_unavailable indicates that the target's robots policy could not be verified. Check deployed status and headers from a public client, because packaging checks do not run D1, HTMLRewriter or the Cloudflare network.

[Workers limits](https://developers.cloudflare.com/workers/platform/limits/) · [D1 Free quotas](https://developers.cloudflare.com/d1/platform/pricing/)
