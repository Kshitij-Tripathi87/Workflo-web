# Workflo website — staging candidate

This repository contains the supplied compiled website bundle and a Cloudflare Pages waitlist function. The original application source was not supplied. Changes to the main website bundle are difficult to maintain.

Production sign-ups must remain closed. The privacy contact and retention period have not been decided. The bundled privacy text contains outdated Formspree and retention claims and must be corrected before launch.

The staging API requires WAITLIST_MODE=staging, WAITLIST_HOSTNAME, WAITLIST_NOTICE_VERSION, a DB D1 binding and Cloudflare's documented Turnstile test secret. It accepts only synthetic workflo-qa-…@example.test addresses. Production mode requires a custom hostname and live Turnstile keys. Never commit secrets.

Run `node --test tests/waitlist.test.mjs` on a recent Node version with node:sqlite support. Browser-to-Cloudflare staging acceptance has not yet passed. Configure rate limits, monitoring, retention and privacy notice, then independently test real Turnstile before any launch.
