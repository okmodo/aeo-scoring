---
type: reference
status: current
owner: frontend and backend maintainers
versions: "API v1, report contract 1.0.0, rubric 3.0.0"
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/shared-report-contract.md"
---


# Shared audit report contract

The audit report supplies the scoreboard, test groups, findings, and evidence. The API envelope stays at version 1. Rubric 3.0.0 is the current 24-check presentation. Supported legacy reports use their own versioned catalogs.

The backend stores component status, points, reason, and evidence in D1 and publishes the report through `GET /api/v1/audits/:id`. The frontend polls until the assessment is terminal and uses the shared report contract to validate the payload and select customer copy. An incomplete v3 report shows its earned points and coverage. A report with zero measured checks displays “No checks measured.” Unknown and unsupported payloads display a compatibility error. Site quotations are evidence and are rendered as text.

Change the producer, shared types, versioned catalog and consumer fixtures together when the contract changes. Validate local compatibility with `npm run test:report-contract`, `npm run test:component-publication` and `npm run test:queue-progress`.

- [Wire API and frozen examples](../../contracts/v1/README.md)
- [Report compatibility and rubric catalog](../../contracts/report-contract.mjs)
- [Frontend report model](../../src/live-report/model.ts)
- [Historical report contract on main](https://github.com/okmodo/aeo-scoring/blob/f92ac892559777087df90e66cfeecdac29fc9fe9/docs/shared-report-contract.md)

[[Start Here]] · [Original source](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/shared-report-contract.md)
