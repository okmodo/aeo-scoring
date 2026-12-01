---
type: reference
status: reference
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/production-release.md#rehearse-the-deployment-credentials"
---


# Rehearse the deployment credentials — Production releases from main

[[04 Operations/Production releases from main|Production releases from main]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/production-release.md#rehearse-the-deployment-credentials)

Run **Deployment credential rehearsal** manually from the Actions tab on `main`. The workflow uses the same two environment secrets, builds and upload paths as the production release. It uploads a Worker version without activating it and publishes a Pages preview on a unique `credential-check-*` branch. Each service has its own result in the run summary. The workflow reads back the active Worker version and canonical Pages deployment to verify neither moved. The test artifacts remain in Cloudflare history, and no audit or AI work is started.

When first introducing this workflow, put `[skip ci]` in the generated **merge commit message only** after the PR evaluation passes. This prevents the push-triggered production release for that introducing commit while leaving the new manual rehearsal available. Do not put it in the PR head commit.
