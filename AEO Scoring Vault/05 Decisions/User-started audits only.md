---
type: index
status: reference
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/user-started-audits-only.md"
---


# User-started audits only

Hourly maintenance no longer discovers or dispatches page preparation or AI assessment. It does not call the private `AUDIT_SELF.prepare()` or `AUDIT_SELF.assess()` entrypoints. Existing ready jobs, expired ownership leases and waiting checkpoints do not trigger scheduled AI work.

An explicit audit submission still initiates capture, preparation and the normal bounded assessment continuation. Public report polling does not start processing. A dropped or interrupted chain, including one that reaches the eight-hop bound, will no longer be resumed by the hourly schedule. This change adds no manual-resume API and does not automatically retry uncertain model calls. Submitting the same URL may reuse an existing cached or pending audit; submission is not a new resume control.

The hourly cron remains `0 * * * *`. It performs only:

- Usage-guarded safety checks that may close stale project-owned browser sessions.
- Expired retained-page deletion under the existing 24-hour retention policy.
- Bounded deletion of expired pipeline/work records, prepared assessment jobs and checkpoints.

Unexpired pages and jobs remain stored until their original expiration. Cleanup does not release unknown provider usage holds. The existing private R2 lifecycle configuration and account analytics limitations remain unchanged.

[[Start Here]] · [Original source](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/user-started-audits-only.md)

## Usage boundaries

[[05 Decisions/User-started audits only/Usage boundaries|Open note]]

## Validation and rollout

[[05 Decisions/User-started audits only/Validation and rollout|Open note]]
