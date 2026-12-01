---
type: reference
status: reference
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/repository-handoff.md#architecture-and-ownership"
---


# Architecture and ownership — Repository handoff

[[04 Operations/Repository handoff|Repository handoff]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/repository-handoff.md#architecture-and-ownership)

`src/` is the React/TypeScript UI and its report adapter; `backend/` contains the Worker, retrieval, scoring, queue and storage logic; `config/` contains versioned policy and rubric inputs. `contracts/v1/` owns the service wire contract and fixtures; the backend owns routes and response shape, and the frontend owns presentation and adaptation. Coordinate contract changes across both sides and preserve compatibility with retained reports. See [contract details](../../../contracts/v1/README.md) and [shared report contract](../../03%20Implementation/Shared%20audit%20report%20contract.md). The vault describes product intent; implementation and contract files are canonical for current behavior.

The public Worker uses D1, Workers AI, a self-service binding and private secrets, with browser, Queue, R2 and Granite-related paths used by configured releases. The checked-in [public deployment config](../../../backend/public-deploy/cloudflare.config.ts) is not a complete inventory of inherited live bindings. Before any authorized deployment, read back the current Worker version and **all** bindings and settings, compare them to the intended release, and preserve required inherited bindings and configuration, including Queue producer/consumer and mode, R2, Granite and its credentials, D1, AI, browser, secrets, service bindings, triggers and CPU limits. Do not assume an omitted binding will be inherited safely. Stop on unexplained differences; do not print or commit secret values. See [queue operations](../../03%20Implementation/Queued%20audit%20checkpoints.md), [allowance policy](../Included-allowance%20operating%20policy.md), and [model setup](../Terra%20through%20the%20existing%20Cloudflare%20BYOK%20endpoint.md).

Migration [0015](../../../backend/migrations/0015-audit-check-results.sql) adds audit check results. Inspect the target database's migration history and the reviewed release requirements before any separately authorized database operation; never blindly replay migrations or assume a checkout proves remote state.
