---
type: reference
status: reference
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/production-release.md#configuration"
---


# Configuration — Production releases from main

[[04 Operations/Production releases from main|Production releases from main]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/production-release.md#configuration)

Use GitHub environment `aeo-production`, restricted to branch `main`, with no required deployment reviewers.

| Environment setting | Purpose |
| --- | --- |
| Variable `AEO_CLOUDFLARE_ACCOUNT_ID` | Account containing the two existing production resources |
| Secret `AEO_WORKERS_DEPLOY_TOKEN` | Individual Workers Editor for `aeo-audit-public-20261105` where available |
| Secret `AEO_PAGES_DEPLOY_TOKEN` | Cloudflare Pages Edit for the project account |

PRs and verification jobs do not receive the deployment tokens. Build steps have no Cloudflare credentials. Both tokens are considered deployment credentials and are stored only in the restricted environment. Existing Worker runtime secrets are inherited from the verified active version. Cloudflare Pages editing is account-scoped, so the code restricts writes to the existing named site. The Worker build uses a placeholder ID to compile modules and never provisions that database.

The deployment stage checks that the commit is still the head of main before publication. The Worker adapter uploads inactive modules, compares the candidate runtime limits and binding definitions with the prior version, then verifies activation at 100%. The Pages adapter uploads a content-addressed static build to the existing site and verifies the canonical deployment and commit. Release logs identify the commit and resource IDs. The two services activate independently, with the Worker first when both change.
