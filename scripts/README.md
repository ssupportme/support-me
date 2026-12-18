# Repository Scripts

## CI Checks (run automatically by `.github/workflows/ci.yml`)

- **`check-env-example-drift.js`** — Compares shared contract IDs across `frontend/.env.example` and `backend/.env.example`.
- **`check-contract-event-drift.js`** — Authoritative CI check verifying Soroban contract event topics and off-chain mirrors.

## Manual Scripts

- **`check-contract-types.mjs`** — Stricter manual audit comparing Soroban contract event structs field-by-field against `docs/architecture/contract-events.md`, `backend/src/services/eventBus.ts`, and `backend/src/services/sorobanEventListener.ts`. Not wired into CI (currently reports undocumented admin/config events in `contract-events.md`).
- **`check-token-allowlist.mjs`** — Manual RPC check verifying that tokens defined in `frontend/lib/assets.ts` have their Stellar Asset Contract (SAC) IDs allowlisted in the deployed donation contract.
- **`deploy-testnet.sh`** — Manual script to build and deploy contracts to Stellar Testnet.
- **`testnet-setup-tokens.sh`** — Manual script to configure allowlisted test tokens on Stellar Testnet.
