# Production waitlist preparation — closed

Do not enable until privacy, independent review, operational checks, and real Turnstile acceptance pass. A successful staging test used published test keys, not a live widget.

## Safeguards in this branch

- Live mode only considers the exact `workflolabs.pages.dev` hostname. It requires `WAITLIST_MODE=live`, `WAITLIST_ENABLED=true`, a D1 binding, versioned notice, non-test Turnstile keys and a `WAITLIST_LIMITER` binding. None are configured by this change.
- The limiter uses the single key `waitlist-submit`; it is a coarse route-wide per-location brake, not per-user or globally consistent. An unavailable binding blocks signups. Confirm Pages can supply the binding and test limits remotely before enabling. Consider WAF controls and avoid storing raw IP addresses.
- Turnstile Siteverify must return success, the exact hostname and action. The server rejects missing or replayed tokens when Siteverify rejects them.
- Do not put secrets in repository files. Restrict D1 and Cloudflare access; do not log addresses or tokens.

## Before launch

1. Select an operator and contact, implement the deletion process for the selected retention policy (until the waitlist closes), then review privacy notice, lawful basis, signup disclosure and any applicable marketing consent. The current provisional notice is not sufficient for a live waitlist.
2. Provision a distinct production D1 database and apply the migration; do not reuse staging data. Set least-privilege access and verify backups, restore, exports and erasure procedures including backups.
3. Create and configure a real Turnstile widget for the exact production hostname, place the secret in Cloudflare's secret store, and verify behavior with actual fresh and replayed tokens.
4. Configure and remotely verify a rate limiter and appropriate Cloudflare WAF controls. Cloudflare's rate-limit counters are per location and approximate; make no global guarantee. Verify no user data or token appears in logs. Set up alerts and quota monitoring.
5. Run staging and production-like acceptance tests: successful submission, duplicate, invalid/expired/replayed token, hostname and action mismatch, disabled/missing configuration, database and limiter failure, over-limit, mobile and accessibility.
6. Verify the deployment has no unexpected automatic exposure. Open only after explicit launch approval; until then omit `WAITLIST_ENABLED` or set it to `false`. Rollback by disabling the flag and redeploying, and verify both GET and POST are closed.

The current production project remains unchanged. Rate-limit binding compatibility with the existing Pages Direct Upload deployment is not yet verified. The selected policy is retention until the waitlist closes. Deletion on closure (including backups and individual requests) is not implemented; verify and document the actual execution before launch.

## Closing the waitlist and deletion

The owner retains signups until the waitlist closes. There is no automatic event when the owner decides to close it. At closure, prevent concurrent deploys or changes, explicitly set WAITLIST_MODE=closed and WAITLIST_ENABLED=false in production, deploy and verify the active canonical version is closed. Then an authorized operator uses `scripts/close-waitlist.mjs DELETE-WAITLIST` with CLOUDFLARE_ACCOUNT_ID, WAITLIST_DATABASE_ID and a least-privilege CLOUDFLARE_API_TOKEN supplied securely in the environment. The tool checks current configuration, active production deployment, and the D1 binding before deleting all rows. It does not disable the service, authenticate individual deletion requests, erase backups, or prevent concurrent configuration changes: operators must keep deployment changes frozen until deletion and verification finish. Verify no rows remain and manage backups according to the final approved policy. The logic was exercised against an isolated disposable database using the Cloudflare connector, with a temporary project-allowlist change; the standalone CLI credential path remains untested. Never run this command while production sign-ups are open.

## Disposable Cloudflare test

A synthetic D1 row was deleted after the deployed Pages project and config confirmed closed; the database then returned zero remaining. The test used the script logic with a temporary disposable project allowlist and a connector-backed fetch adapter, not standalone CLI authentication. A Pages API patch attempting to set a `rate_limits` field returned without exposing the binding; runtime rate limiting has not been proven. Keep sign-ups closed until a supported rate-limiting design is configured and tested.
