# Audit service contract v1

This is the proposed wire contract for frontend integration. The backend chat owns this directory, the service routes and response fixtures. The frontend chat owns presentation, its adapter from these types to view models, and any mock transport under its own files. Agree on a change to shared build configuration, dependencies or integration entry points before either chat edits them.

## Routes and lifecycle

| Request | HTTP | Body |
| --- | --- | --- |
| POST /api/v1/audits with a JSON object containing only url | 202 | Pending assessment. Poll the supplied statusUrl. |
| POST for a fresh reusable result | 200 | Original assessment ID, original timestamps and cache.hit true. |
| GET /api/v1/audits/{id} | 200 | Current assessment, including terminal retrieval failures. |
| Invalid JSON, shape or target URL | 400 | Error response with invalid_input. |
| Rate limit reached | 429 | Error response with rate_limited and a Retry-After header in seconds. |
| Unknown or expired report | 404 | Error response with not_found. |
| Unsupported request method | 405 | Error response with method_not_allowed and an Allow header. |
| Service or binding unavailable | 503 | Error response with service_unavailable. |

Assessment statuses are pending, complete, incomplete and unable_to_assess. Poll pending reports with backoff starting at two seconds and stop on a terminal status. An HTTP 200 on polling means the assessment resource was retrieved. Its status determines the audit outcome.

The submitted URL retains its path and query and drops its fragment. It must be a public HTTP or HTTPS URL without credentials. Submit only URLs suitable for an unlisted report. The unguessable report ID is the link for anyone who has it. Responses carry no-store and noindex directives. The service asks for no identity or contact information.

## Field definitions

- version is the wire contract major as a string. id is an opaque identifier. statusUrl is a same-origin relative path.
- submittedUrl is the normalized input. assessedUrl is the final fetched document URL, when available. createdAt, completedAt and expiresAt use ISO 8601 UTC timestamps.
- cache.hit indicates that this submission reused an existing assessment. cache.validUntil is the reuse deadline. Polling uses the original timestamps. A link can still be read after the reuse deadline until expiresAt.
- report is populated for complete and incomplete statuses. error is populated for unable_to_assess. Both are null while pending.
- rubricVersion identifies the scoring rules. category, productName, variant, market and currency are nullable when undetermined.
- Queued v3 reports with `scoreBasis: "earned_points"` publish `score` when at least one component is measured, including a measured zero. Its total, structure and content are earned points against fixed maxima 100, 40 and 60. Unmeasured and not-applicable components contribute no points. Approved exclusions can redistribute points within a complete criterion, as in the existing rubric; the pillar maxima remain 40 and 60. `earnedPoints` equals the total. An incomplete status still identifies unresolved checks. A report with no measured components has a null score; retrieval failure has no report. Older reports without `scoreBasis` retain their original scoring rules, including exclusion normalization and a null score when incomplete.
- Each criterion lists its pillar, maxPoints, points, complete flag and subchecks. A subcheck lists its rubric ID, maxPoints, measurement status, nullable fraction and points, evidence IDs and nullable reason. A zero for measured evidence is distinct from null for an unmeasured or excluded check.
- Evidence entries contain an ID, source URL, retrieval method, UTC observation time, source location, kind and short excerpt. For kind derived_observation, excerpt is the service’s interpretation of the source at that location. For source_excerpt, it is source text. Treat both as untrusted plain text. coverage contains measured, notMeasured and total check counts, category, nullable extraction metadata and limitations. Extraction flags describe parser observations. Visibility remains unknown.
- fixes is ordered for presentation. Each fix names an owner role, affected checks and evidence, and a condition for recoverablePoints. A null value means the recovery is unknown. Conditional figures apply to the stated fix and evidence.
- A terminal failure displays “Unable to assess” and has no report or score. Error codes distinguish robots_blocked, robots_unavailable, retrieval_timeout, retrieval_failed, unsupported_content, response_too_large and assessment_timeout. Other errors are mapped to retrieval_failed. Display error.message as plain text. retryAfterSeconds is null outside rate limits.
- The proposed service admits up to five submissions per client per UTC hour and sixty globally per UTC hour. Accepted submissions and cache hits share the limits. Successful complete and partial reports are reusable for one hour and readable for 24 hours from submission. Pending work has a 60-second lease. These defaults are product decisions for this proposal.

## Frozen examples

Each JSON file under examples is the response body for the matching scenario. assessment-complete.json is an explicitly synthetic full-rubric fixture for report UI development. The current deterministic backend can produce incomplete reports when remaining applicable checks require evidence or judgment outside its supported checks. No live server is needed to use the fixtures.

## Compatible backend additions

The scoring-engine revision preserves version `1`, routes, assessment statuses and historical score behavior. Optional `engineVersion` and `categoryVersion` identify implementation and template revisions. Subcheck `availablePoints` is its effective maximum after permitted within-criterion exclusions; `maxPoints` retains the original rubric weight. Points use the effective maximum. Optional `coverage.semantic` identifies the model and judgment recipe version when an approved model assessment was used. `extraction.bodyText` now indicates retained product text; visibility remains unknown. Evidence IDs can include individual attributes, questions, comparisons and policy terms.

Semantic allowance exhaustion leaves the assessment incomplete with a limitation; it does not convert into an input error or an invented score. Existing submission quotas and cached-result statuses remain unchanged. The backend owns these additions. The frontend can ignore optional fields until its adapter is updated by its owner. No presentation or shared dependencies are changed here. See [the engine specification](../../AEO%20Scoring%20Vault/03%20Implementation/Product%20extraction%20and%20scoring%20engine.md) for coverage and release limitations.

`assessment-engine-complete.json` is a second complete example produced from the frozen synthetic HTML and independently adjudicated judgments. Its exact score is 78.125 (Structure 20, Content 58.125), including three permitted exclusions and partial fit-guidance credit. It demonstrates arithmetic and response shape; it is **not** evidence that the disabled live semantic judge passed calibration. Optional `coverage.notApplicable` reconciles the check counts.

## Rubric 3.0.0 lookup keys

Use this mapping when `report.rubricVersion` is `"3.0.0"`. The wire version, routes, and assessment statuses are unchanged. Older responses retain their original IDs.

| `report.criteria[].id` | Nominal points | `subchecks[].id` in display order |
| --- | ---: | --- |
| `S1` | 13 | `S1.readable-html`, `S1.scope`, `S1.configuration`, `S1.supporting-access` |
| `S2` | 19 | `S2.product-markup`, `S2.product-identity`, `S2.offer-agreement`, `S2.identifiers`, `S2.optional-claims` |
| `S4` | 3 | `S4.page-labels`, `S4.image-alternatives` |
| `S5` | 5 | `S5.crawler-access`, `S5.sitemap`, `S5.llms-txt` |
| `C1` | 40 | `C1.identity-explanation`, `C1.options-selection`, `C1.essential-specs`, `C1.supporting-details`, `C1.use-compatibility` |
| `C3` | 10 | `C3.price-stock`, `C3.shipping`, `C3.returns` |
| `C5` | 10 | `C5.consistency`, `C5.claim-support` |

- Each row has `components[]`. Those entries use the original component IDs and score fields. For example, `S5.sitemap` contains `S6.usable` and `S6.inclusion`. Product JSON-LD presence is `S2.json-ld` inside `S2.product-markup`.
- A row with any unresolved applicable component has `status: "not_measured"` and null `points` and `fraction`. Read row `earnedPoints` for its verified subtotal and `components[].status` and `reason` for the gap. A measured zero has `status: "measured"` and `points: 0`.
- Join row and component `evidenceIds[]` to `report.evidence[].id`. Join `report.fixes[].checkIds[]` to outer row IDs. Coverage counts outer rows, so `report.coverage.total` is 24.
- Shipping and returns have binary measured fractions of zero or one. The nominal weights are three and two points, respectively. Where supported exclusions apply, use the supplied effective `availablePoints`.

## Queued result publication

New queued audits store each v3 component outcome in D1 before publication. The optional `checksCompletedAt` timestamp is present after the component outcomes are committed. A response can still be `pending` with `report: null` while the queue prepares publication. Continue polling `statusUrl` until the assessment is terminal. `completedAt` is the publication timestamp. An `incomplete` report may have both timestamps and an earned score, or a null score when no components were measured.

The report API is the frontend's D1 read path. Raw model responses, queue messages, database bindings, and the internal report metadata are private.

## Rubric 4.0.0

The API envelope and grouped report shapes stay the same. Structure remains 40 points and Content remains 60 points. In `S2.product-markup`, `S2.syntax` is worth three points. In `S2.product-identity`, `S2.entity` is worth three points and `S3.identity` is worth two. Those rows no longer include `S2.json-ld` or `S2.variants`.

The `C5` group contains `C5.clarity` and `C5.useful-detail`, worth five points each. Read status and verified points from the report and join `evidenceIds` to `report.evidence`. A verified finding can be scored. A coverage limitation leaves the check unmeasured and can carry a suggestion. Historical reports retain the catalog and component weights identified by their `rubricVersion`.

Queued jobs retain their rubric version through delivery and publication. The public Worker selects rubric 4.0.0 for new audits through the keyed Granite queue. This selection uses a separate cache namespace from v3. Existing reports and in-flight jobs keep their original rubric. For an offline queued review, run `node scripts/local-progress-review.mjs --rubric-v4` with Node 24. The review uses a frozen product page and simulated model response.
