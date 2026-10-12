# VELORA HUB server source backup

Snapshot date: 2026-10-12 (Asia/Shanghai).
Repository: https://github.com/samsusan936602-pixel/site-002-coffee-tea

This branch contains the exact source/assets from the running release:
`/opt/velora-hub/releases/20261009-premium-prices`, under `nextjs/`.
The `main` branch preserves the older local project, design files, product source data, deployment templates, and working notes.

Excluded: node_modules, .next build output, environment secrets, logs, generated TypeScript cache, and live payment/order data.
Server source archive SHA256: 1761ddc78a31d6aeb1f8127ef46eb5dcf21e4049dc0ea00374526596e49ae77a

Runtime configuration is maintained on the server at `/etc/velora-hub.env`.
Orders remain at `/var/lib/velora-hub/payments`.
Services: `velora-hub`, `velora-payment-worker.timer`.

For subsequent changes, start with this branch when matching production.
Changing GitHub source does not automatically deploy it to the server.
Create a new server release, install dependencies, run the relevant checks and production build, then update both service working directories together.
Keep runtime environment and existing order storage; preserve a rollback release.
