# Production waitlist preparation — closed

Do not enable until privacy, independent review, operational checks, and real Turnstile acceptance pass. A successful staging test used published test keys, not a live widget.

## Safeguards in this branch

- Live mode only considers the exact `workflolabs.pages.dev` hostname. It requires `WAITLIST_MODE=live`, `WAITLIST_ENABLED=true`, a D1 binding, versioned notice, non-test Turnstile keys and both D1 migrations. None are configured by this change.
- A D1 atomic fixed-window counter allows 20 valid-shaped requests per minute across the deployment, with no IP or email stored in the counter. It is a shared capacity brake, not per-user fairness; a burst can deny service to other users. A database error fails closed. Test actual Pages runtime under concurrency and evaluate additional WAF protections before launch.
- Turnstile Siteverify must return success, the exact hostname and action. The server rejects missing or replayed tokens when Siteverify rejects them.
- Do not put secrets in repository files. Restrict D1 and Cloudflare access; do not log addresses or tokens.

## Before launch

1. Select an operator and contact, implement the deletion process for the selected retention policy (until the waitlist closes), then review privacy notice, lawful basis, signup disclosure and any applicable marketing consent. The current provisional notice is not sufficient for a live waitlist.
2. Provision a distinct production D1 database and apply both migrations; do not reuse staging data. Set least-privilege access and verify backups, restore, exports and erasure procedures including backups.
3. Create and configure a real Turnstile widget for the exact production hostname, place the secret in Cloudflare's secret store, and verify behavior with actual fresh and replayed tokens.
4. Remotely verify the D1 rate limiter, including concurrency and failure behavior, and appropriate Cloudflare WAF controls. Verify no user data or token appears in logs. Set up alerts and quota monitoring.
5. Run staging and production-like acceptance tests: successful submission, duplicate, invalid/expired/replayed token, hostname and action mismatch, disabled/missing configuration, database and limiter failure, over-limit, mobile and accessibility.
6. Verify the deployment has no unexpected automatic exposure. Open only after explicit launch approval; until then omit `WAITLIST_ENABLED` or set it to `false`. Rollback by disabling the flag and redeploying, and verify both GET and POST are closed.

The current production project remains unchanged. The new D1 limiter has not been tested through a deployed Pages Function. The selected policy is retention until the waitlist closes. Deletion on closure (including backups and individual requests) is not implemented; verify and document the actual execution before launch.

## Closing the waitlist and deletion

The owner retains signups until the waitlist closes. There is no automatic event when the owner decides to close it. At closure, prevent concurrent deploys or changes, explicitly set WAITLIST_MODE=closed and WAITLIST_ENABLED=false in production, deploy and verify the active canonical version is closed. Then an authorized operator uses `scripts/close-waitlist.mjs DELETE-WAITLIST` with CLOUDFLARE_ACCOUNT_ID, WAITLIST_DATABASE_ID and a least-privilege CLOUDFLARE_API_TOKEN supplied securely in the environment. The tool checks current configuration, active production deployment, and the D1 binding before deleting all rows. It does not disable the service, authenticate individual deletion requests, erase backups, or prevent concurrent configuration changes: operators must keep deployment changes frozen until deletion and verification finish. Verify no rows remain and manage backups according to the final approved policy. The logic was exercised against an isolated disposable database using the Cloudflare connector, with a temporary project-allowlist change; the standalone CLI credential path remains untested. Never run this command while production sign-ups are open.

## Disposable Cloudflare test

A synthetic D1 row was deleted after the deployed Pages project and config confirmed closed; the database then returned zero remaining. The test used the script logic with a temporary disposable project allowlist and a connector-backed fetch adapter, not standalone CLI authentication. A Pages API patch attempting a `rate_limits` field did not expose a binding. The alternative D1 atomic counter was exercised via the D1 API: attempts 1–20 were counted, attempt 21 exceeded the configured threshold, and a new minute reset the count. End-to-end Pages runtime and concurrency are not yet tested.

## Backup retention and recovery

Cloudflare D1 Time Travel is always on; on the Free plan the documented recovery window is seven days. A disposable test confirmed that a synthetic row deleted from the live table could be restored from an earlier bookmark. Deleting a database does not establish immediate irreversible erasure: Cloudflare documents a seven-day undelete period. Do not promise immediate backup deletion; establish a reviewed policy and verify its applicability to the account and exports. Track and remove any independent exports separately. Restores must reapply all outstanding deletion requests before service resumes. Sources: https://developers.cloudflare.com/d1/reference/time-travel/ and https://developers.cloudflare.com/d1/cli-commands/ .

## Separate-invocation test

A disposable Pages deployment initiated 30 concurrent browser fetches to an adapted endpoint; each request was a separate invocation. Siteverify was stubbed and the hostname was replaced only in the disposable harness. The browser-rendering call timed out; D1 afterward contained 30 counter attempts and 20 synthetic waitlist records in one recorded minute. The individual response statuses were not collected, so this is partial evidence only, not an end-to-end pass. A first batch crossed a minute boundary. Clock-skew behavior was hardened locally and covered by a unit test. The synthetic rows were deleted and disposable project and database were removed. Real Turnstile and standalone admin CLI credentials remain unverified.

## Real Turnstile verification status

A managed widget was created for workflolabs.pages.dev. Its secret was validated with an intentionally invalid token: Siteverify returned invalid-input-response rather than invalid-input-secret. A browser-rendering attempt did not produce a token before timeout, so real-token success and replay rejection remain unverified. The widget secret has not been bound to production. Do not enable the waitlist on this evidence.

The standalone close-waitlist CLI has not been run against Cloudflare with its own API token; previous disposable tests used an adapter backed by the connected Cloudflare API. Continue to require a properly scoped token, disposable data and explicit verification before calling the credential path tested.
