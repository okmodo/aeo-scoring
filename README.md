# AEO Scoring

AEO Scoring assesses public product pages against an answer-engine optimization rubric. The React/Vite frontend submits audits to a Cloudflare Worker; the backend retrieves and assesses pages and returns a report with evidence, scores and limitations. Reports can be incomplete when a check cannot be measured.

Open the **AEO Scoring Vault** as an Obsidian folder vault and begin with [Start Here](AEO%20Scoring%20Vault/Start%20Here.md). Read [the repository handoff](AEO%20Scoring%20Vault/04%20Operations/Repository%20handoff.md) for deployed versions, architecture, safe operating boundaries and ownership. The [project specification](AEO%20Scoring%20Vault/AEO%20Scoring%20Project%20Specification.md) and linked vault notes describe the product and rubric. The [live site](https://aeo-scoring-preview-20261105-kk7.pages.dev/) is a deployed environment, not proof that this checkout matches it.

Work from `main` and target `main` for application PRs. See the handoff for existing deployment commits and archived release work. The [production workflow](AEO%20Scoring%20Vault/04%20Operations/Production%20releases%20from%20main.md) releases verified merges to the affected services.

## Local development

Use Node 24 (`.node-version`). From the repository root:

```sh
npm ci --ignore-scripts --no-audit --no-fund
npm run check
npm test
npm run test:exit
npm run build
npm run test:queue-progress
npm run test:component-publication
```

The queue progress test runs a fictional audit through the local service and SQLite. The component publication tests verify persisted results and frontend rendering. Both run without Cloudflare credentials. For backend tests, run `npm run test:backend`; this installs the locked backend dependencies. These commands do not deploy or make paid model calls. See [AGENTS.md](AGENTS.md) and [the evaluation process](evals/PROCESS.md) before making changes. The example environment file contains placeholders only; do not commit credentials.

The [24-check rubric](config/rubric.v3.mjs), [shared report contract](AEO%20Scoring%20Vault/03%20Implementation/Shared%20audit%20report%20contract.md), and [API contract](contracts/v1/README.md) provide implementation context. Historical documents describe the state at their publication and may not describe the current deployment.
