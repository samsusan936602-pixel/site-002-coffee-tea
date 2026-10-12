# Production payment review — 2026-09-09

Active release: `/opt/velora-hub/releases/20260909-payment-review`.
Rollback service configuration: `/root/velora-backups/20260909-payment-review`.

## Verified

- Catalog exposes 79 products and 158 variants, with zero unavailable flags. All 79 product pages returned 200. Two requests in the initial concurrent pass needed retries; both subsequently returned 200 twice. This is website inventory configuration, not an independent warehouse stock count.
- Browser physically clicked Quick Add for every product. Cart count progressed from 1 to 40 to 79. Checkout prepared the complete cart, displayed 79 lines, subtotal USD 1446.37, shipping zero and tax zero, and enabled the payment button.
- Invalid full US state name, invalid ZIP and non-US billing address with same-address shipping each produced the correct specific message.
- Gateway authentication Ok; live mode; USD; processor present; Visa/Mastercard/Amex/Discover; public client key matches merchant details.
- Nonfinancial Hosted Payment Page diagnostics accepted the application's transaction data structure and a 79-line order. These diagnostic tokens do not demonstrate Accept.js card tokenization or authorization.
- Public signed webhook: valid 200, invalid 401. Merchant webhook active with six events.
- Application/Nginx/timer active; worker Result=success, exit 0; application NRestarts=0. Disk has 27 GB available. Sampled vmstat showed no current swap-in/out pressure and CPU mostly idle despite allocated swap.
- Production dependency audit: zero reported vulnerabilities.
- Customer-visible payment page contains no processor/channel name. Card form loaded over HTTPS; card data was never entered or submitted.

## Fixed during review

Malformed payment tokens were incorrectly classified as verification_pending (HTTP 202) even before a financial submission. Reproduced with a failing integration test, then fixed `app/api/payments/charge/route.ts` to distinguish pre-submission failures from uncertainty after the exclusive charge claim. Invalid tokens now return 400 and preserve a ready order; duplicate claims remain protected. Also distinguish EEXIST from storage failures and authenticate the order before assigning it to the active request.

Validation: TypeScript, five unit tests and production build passed. Deployed a separate release and reran `scripts/verify-payment-validation.mjs` against the public scan hostname: passed. One run through the main hostname experienced a client network timeout; actual browser main-host checkout succeeded.

## Verification boundary

No live card tokenization, authorization, capture, settlement or payout was performed. Merchant CNP underwriting, processor/MID restrictions, issuer decisions and AFDS rules cannot be proven by authentication and nonfinancial token diagnostics. Signature Key rotation required by the prior delivery remains a merchant action; no replacement secret has been provided through a secure channel.

The archived pre-change release remains available for rollback. No SSH, security-group or firewall changes were made during this review.
