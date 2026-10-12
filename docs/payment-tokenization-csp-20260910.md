# Accept.js tokenization blocker

Root cause confirmed by reading the official live Accept.js/AcceptCore.js source and the actual production checkout CSP: Accept.js sets its tokenization endpoint to `https://api2.authorize.net`, while the enforced connect-src allowed only api.authorize.net and js.authorize.net. Requests to api2 were therefore blocked. AcceptCore registers onload but not an error callback for its XHR, leaving the UI to reach its 20-second timeout.

Fix: add only `https://api2.authorize.net` to checkout connect-src and the existing Nginx report-only policy. Nonce/strict-dynamic and other CSP restrictions remain enabled.

Regression test: scripts/payment-csp.test.mjs failed before the change and passed afterward. Eight tests and the server production build passed. OPTIONS preflight to the tokenization endpoint returned HTTP 200. No card data or financial transaction was submitted.

Release: /opt/velora-hub/releases/20260910-accept-csp
Backup: /root/velora-backups/20260910-accept-csp

Previous authentication/page-load checks did not exercise browser tokenization and missed this blocker. A client holding an already-loaded checkout must reload to receive the corrected CSP.
