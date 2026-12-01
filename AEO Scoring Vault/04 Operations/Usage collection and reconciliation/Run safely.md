---
type: reference
status: reference
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/usage-collector.md#run-safely"
---


# Run safely — Usage collection and reconciliation

[[04 Operations/Usage collection and reconciliation|Usage collection and reconciliation]] · [Original section](https://github.com/okmodo/aeo-scoring/blob/28bda62ba57871ad982cfb55c8190d6bf52a2666/docs/usage-collector.md#run-safely)

Use Node 24, as required by the project. Prepare a trusted private directory (owned by the operator, mode 0700); the SQLite file must be owned by the operator with mode 0600 and cannot be a symlink. State and output contain account identifiers and aggregate financial observations and must remain private. No secrets belong in command arguments, chat, version control, browser code, CI, or public logs.

Offline replay, from the repository root:

```sh
mkdir -m 700 /private/tmp/aeo-usage-private
node backend/usage-collector-cli.mjs --fixture backend/fixtures/usage-collector/diagnostic.v1.json --db /private/tmp/aeo-usage-private/state.sqlite
```

Exit code 2 means collection completed as blocked diagnostics; it does not indicate an available audit budget. Exit code 1 means a local configuration/storage error prevented completion. Repeating a collection advances the generation and never activates admission.

For an explicitly authorized read-only live run, supply `CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_SUBSCRIPTION_ID` and `CLOUDFLARE_BILLING_READ_TOKEN` through a private environment, then omit `--fixture`. An optional `--mapping` file supplies reviewed exact labels and unit conversions; omitting it leaves quantities unknown. The token requires [one-account Billing Read access](../Read-only%20Cloudflare%20billing%20access.md). Subscription identifiers must be selected from the authorized subscription listing; do not guess or select another subscription silently. The CLI does not consume Cloudflare Worker compute or write to live services.
