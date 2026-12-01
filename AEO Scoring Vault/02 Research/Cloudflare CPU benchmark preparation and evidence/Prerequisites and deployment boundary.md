---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/cloudflare-cpu-benchmark-guide.md#prerequisites-and-deployment-boundary"
---


# Prerequisites and deployment boundary — Cloudflare CPU benchmark: preparation and evidence

[[02 Research/Cloudflare CPU benchmark preparation and evidence|Cloudflare CPU benchmark: preparation and evidence]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/cloudflare-cpu-benchmark-guide.md#prerequisites-and-deployment-boundary)

The independent reviewer must first review the exact benchmark bundle and fixed request budget. Hosted CI and review must pass for the exact commit, and the account owner must authorize the isolated experiment. Only the user-confirmed Workers Free account is eligible. Recheck account identity, candidate project absence, current service limits and existing-resource inventories. Use a new Direct Upload Pages project with a unique name; never alter the existing preview, an older resource, account Workers subdomain, routes, DNS, billing, or paid services. Never create a Workers subdomain. Stop on a collision, unexpected response, quota error, or any ambiguity. Do not perform cloud calls in CI.

The draft `benchmark-worker/worker.mjs` uses fixed synthetic 2 KiB, 128 KiB and 1 MiB inputs and an oversized error case, and accepts no caller-supplied HTML or URL. A random 256-bit bearer token is checked with Cloudflare's timing-safe comparison; a single atomic conditional D1 update consumes a global permit only while the database clock is before expiry. Missing bindings, failed authentication, database errors and exhaustion fail closed. The code and setup require independent review and runtime validation; local mocked tests cannot establish D1 production behavior. Configure the token as a secret only on the new benchmark project, keep it out of source, logs and URLs, and never reuse it. Freeze input hashes and expected results before the run.

Build from the reviewed commit with `node benchmark-worker/build.mjs /private/tmp/aeo-cpu-bundle`; hash `_worker.js` and `static/index.html`. Feed only the `static` directory to the existing Pages asset uploader; attach the separately built `_worker.js` module in the deployment form. Validate the bundle has no external Node imports and no unreviewed dependency. Rebuild and compare hashes if necessary before deployment.

Create a new isolated D1 database after authorization and initialize exactly one row using the D1 query API. Select a fixed expiry before running, in UTC epoch seconds, short enough for the approved window. Never extend the expiry or replenish permits during the experiment:

```sql
CREATE TABLE budget (id INTEGER PRIMARY KEY CHECK (id = 1), remaining INTEGER NOT NULL CHECK (remaining BETWEEN 0 AND 30), expires_at INTEGER NOT NULL);
INSERT INTO budget (id, remaining, expires_at) VALUES (1, 30, ?);
```

The project creation API supports `deployment_configs.production.d1_databases.BENCH_DB.id` and `deployment_configs.production.env_vars.BENCH_TOKEN` with `{type: "secret_text", value: <token>}`. Use a cryptographically random 32-byte value encoded as 64 lowercase hex characters, transferred privately; do not print or commit it. Bind only the new database and set `fail_open: false`. Verify the returned project identity and binding metadata, without exposing the secret, before upload. Creation and setup are permitted only after the owner authorizes them and the exact commit has passed CI and independent review. Use the documented D1 API to verify the initial and final remaining count; unexpected values stop the run.

Cloudflare's Pages deployment API accepts either `_worker.js` as a JavaScript module or `_worker.bundle`, not both, in the multipart deployment request alongside the Direct Upload manifest. Follow the existing [preview procedure](../../04%20Operations/Hosted%20sample%20preview%20deployment.md) for provenance, token handling and inventory, substituting only the new benchmark project and reviewed benchmark assets. Treat the API response as authoritative; do not assume the preview's static deployment procedure includes the function bundle. Record source commit, bundle hash, project and deployment IDs, time window and all attempts. Any deployment or cleanup requires the specific authorization and independent review required by the protocol.
