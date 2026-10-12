# VELORA payment migration — 2026-09-09

## Active architecture

The merchant selected a custom checkout using Accept.js. Browser card fields have no form names, are not sent to the application, and are cleared after tokenization. Only opaqueData and an order credential are submitted to the charge endpoint. The application uses authCaptureTransaction through the merchant's existing Authorize.net processor relationship; no second charge is submitted to ZEN separately.

USD only. Sales tax is explicitly zero by merchant instruction. Standard shipping is $7.95, free at a $50 subtotal; expedited $19.95; overnight $34.95. Server pricing uses the catalog rather than client amounts. US delivery only; billing and shipping are validated independently.

## Runtime

- Active release: `/opt/velora-hub/releases/20260909-payments-final`
- Runtime secrets: `/etc/velora-hub.env` (root-only; no values documented)
- Durable orders/events: `/var/lib/velora-hub/payments` (0700, velora)
- Application service: `velora-hub`
- Reconciliation timer: `velora-payment-worker.timer`, every 30 seconds after previous completion
- Backups: `/root/velora-backups/20260909-payments`, `20260909-payments-csp`, `20260909-payments-final`
- SSH 22 preserved as requested; no temporary firewall or cloud whitelist rule was added.

## Changes

- Removed active legacy SDKs, checkout/session endpoint, callback endpoint, success-page verification and legacy order email implementation.
- Removed legacy payment environment entries and registered legacy webhook for this domain.
- Added checkout preparation, single-use charge claim, authenticated order status and signed webhook endpoints under `/api/payments`.
- Webhook HMAC-SHA512 uses the hex signature key and exact request bytes. Invalid signatures return 401. Valid events are durably queued before HTTP 200.
- The reconciliation worker queries transaction details before confirming capture/settlement. Network ambiguity is retained as verification_pending; it is never automatically charged again. Merchant support must reconcile unresolved ambiguous orders before a new attempt.
- Refund events are linked to the original transaction, recorded as adjustments and notified separately; partial refunds are not represented as full refunds.
- Added per-request nonce CSP to the dynamic, non-cached checkout. Nginx's older report-only policy still produces informational diagnostics; it is not the enforced policy.
- Disabled Cloudflare email obfuscation to prevent injected email-decoding JavaScript conflicting with checkout CSP. Mail routing unchanged.
- Fixed full catalog detail/API coverage, variant Quick Add pricing, cart persistence/recovery and a broken returns link. Removed unimplemented alternative-payment logos.

## Verification evidence

- authenticateTestRequest: Ok (no financial transaction)
- getMerchantDetailsRequest: live mode, processor configured, USD, four major card brands; configured public client key matches
- 79 products / 158 variants validated for pricing; zero unavailable inventory flags
- 5 unit tests passed, including exact-byte signature validation and exclusive concurrent charge claims
- TypeScript and production builds passed; dependency install audit reported zero vulnerabilities
- HTTPS `/checkout` and `/api/health`: 200
- Legacy `/api/stripe/webhook` and `/api/checkout/session`: 404
- Synthetic valid signed webhook: 200; invalid signature: 401
- New merchant webhook active with six required transaction event subscriptions
- Browser: external product → add cart → cart → checkout preparation → card fields; desktop and 390px mobile rendered. Sales tax $0.00, example subtotal $34.99 + $7.95 shipping = $42.94; no horizontal overflow
- No card information entered or submitted. No transaction approval, capture, settlement or payout was tested.

## Outstanding merchant work and limits

1. Rotate the Signature Key exposed in the conversation in Merchant Interface. Enter its replacement securely into the server environment, restart application/worker and retest signed delivery. Do not paste replacement secrets into chat. Rotation has NOT been performed by this deployment.
2. Merchant Interface settings not available via the performed API checks still require verification: processing enablement, CNP/e-commerce underwriting, optional form-field requirements and AFDS policies.
3. No live card tokenization or financial transaction was submitted. Browser loaded does not prove token issuance; token issuance does not prove approval; capture pending settlement, settled and funds received are distinct states.
4. Full refund/void/fraud processing and email delivery remain untested with genuine gateway events. API subscriptions and synthetic signature tests do not prove bank settlement or inbox delivery.
5. Old releases are retained as rollback archives; the active release and environment do not use the legacy integration. Restoring an archive requires fresh payment configuration and explicit review.

## Payment-page resource/change inventory

- First-party Next.js scripts: UI, cart, order preparation, status. Release changes require tests, build, browser review and backup.
- `js.authorize.net/v1/Accept.js` and its AcceptCore dependency: required card tokenization, loaded directly from provider over HTTPS; not self-hosted or pinned using SRI because provider manages library updates.
- `api.authorize.net`: browser tokenization and server transaction/reporting API.
- Existing Cloudflare browser analytics may be injected at the edge; its provider-side configuration must be included in merchant script governance.
- Catalog images from existing HTTPS CDNs: product presentation, not payment forms.

This deployment is not a PCI attestation or evidence of ASV approval.
