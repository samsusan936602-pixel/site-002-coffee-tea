# Payment feedback update

Active release: `/opt/velora-hub/releases/20260910-feedback`.
Service rollback backups: `/root/velora-backups/20260910-feedback`.

- Transport errors, missing response codes and unknown results remain unconfirmed rather than defaulting to failed.
- Payment requests time out on the client after 25 seconds; status polling continues independently. No automatic charge retry.
- Status polling continues after capture/settlement, pauses in hidden tabs and resumes when visible or online. Only one status request runs at a time, with a 12-second timeout.
- Session credentials remain in sessionStorage so refreshing the same tab can recover status. Success remains server-confirmed.
- Extended pending and failed refreshes display explicit explanations. A ready order does not by itself prove a timed-out submission cannot still arrive, so the UI advises contacting support rather than offering an unsafe duplicate charge.
- The status endpoint checks persistent charge claims before reporting ready, and treats storage failures as unavailable.

Validation: seven unit tests, TypeScript and production build passed. No actual card data, financial transaction, settlement or payout was used in testing. Delayed/missing gateway events may still require merchant reconciliation. Partial refunds remain separate order adjustments and are not represented as a full-payment failure.
