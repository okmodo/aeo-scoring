---
type: reference
status: reference
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/user-started-audits-only.md#validation-and-rollout"
---


# Validation and rollout — User-started audits only

[[05 Decisions/User-started audits only|User-started audits only]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/user-started-audits-only.md#validation-and-rollout)

Frozen real SQLite/R2-compatible fixtures assert that maintenance removes expired records, preserves unexpired waiting audits, never accesses the private execution binding, and does nothing after a denied admission. Existing user-submission and report-polling tests confirm the permitted execution path. A fresh agent runs maintenance from exported pending/expired state and records actual cleanup without AI dispatch.

Deploy only the reviewed project backend after hosted CI. Preserve the existing hourly schedule, bindings, secrets, release flags, monitoring and resource limits. Frontend files, dependencies and unrelated Cloudflare services are outside scope. The user's instruction to disable recovery is the authorization for this production behavior change.
