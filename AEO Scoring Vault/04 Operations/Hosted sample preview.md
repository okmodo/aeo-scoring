---
type: reference
status: historical
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/hosted-preview.md"
---


# Hosted sample preview

This records a prior investigation, release, or implementation. For current guidance, see [[04 Operations/Repository handoff|the current implementation and deployment handoff]].

The Vite, React and TypeScript application demonstrates the report experience with one fictional running shoe. The optional URL stays in the browser and is never fetched or assessed. Progress, findings, evidence and recovery are illustrative; this is not a merchant audit. The sample scores 84.5/100: Structure 36.5/40 and Content 48/60. Its sample attributes and deductions are checked against the versioned rubric and reference arithmetic. The report presents conditional actions and the complete subcheck breakdown.

Use Node 24, install with `npm ci --ignore-scripts --no-audit --no-fund`, and run `npm run dev` locally. `npm run lint`, `npm run typecheck`, `npm run build`, and `npm run test:preview` validate the application; the existing repository checks remain required. Browser testing is separate from the offline checks. A local desktop and 390-pixel-wide mobile flow was checked for cancellation, report focus, action expansion, subcheck display, horizontal overflow and absence of an entered-URL request; this is not a full accessibility audit.

The [live sample preview](https://aeo-scoring-preview-20261105-kk7.pages.dev/) is hosted in a new, isolated Cloudflare Pages Direct Upload project using the Free plan. It must be deployed manually only after hosted CI and independent review; pre-existing Cloudflare configurations and services must remain untouched. See [deployment procedure](Hosted%20sample%20preview%20deployment.md). The [deployment record](../../evals/changes/hosted-preview-integration/deployment.md) identifies the deployed source and outstanding verification.

The minimatch 11 override applies only to development tooling and lies outside the consumers' declared minimatch 10 ranges. The latest available 10 release checked was 10.2.6, without a compatible patched 10 release. Lint and local checks passed with the override; that is limited compatibility evidence, not a guarantee for every tool path. Revisit when a compatible patched dependency is available.

The original prototype began after an invalid plan and before the valid integration plan; [the process record](../../evals/changes/hosted-preview-integration/process-deviation.md) discloses that exception. Phase 2's production extraction, representative calibration, model reliability, and Cloudflare resource feasibility gaps remain open. The preview does not resolve them; see [Phase 2 feasibility](../02%20Research/Phase%202%20feasibility%20prototype.md).

[[Start Here]] · [Original source](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/hosted-preview.md)
