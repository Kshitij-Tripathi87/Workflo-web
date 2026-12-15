# Workflo — execution assurance

A cinematic product walkthrough built with React 19, TypeScript and Vite. The checkout example is illustrative. Its five records are local fixtures. No visitor action can run an agent or charge a card.

## Start locally

Use Node 24 for the site, Node 26 for deployment parity with the Lambda handlers, and npm lockfiles for installs.

```sh
npm ci
npm run dev -- --host 127.0.0.1
npm run build
npm run preview -- --host 127.0.0.1
```

The development server and preview listen on port 5178. For local tests of intake, use the isolated harness below. A static-only preview correctly displays a delivery error without a backend.

## Find a surface

| Path | Source and behavior |
| --- | --- |
| / | Landing owns the Lenis ticker. Hero controls entry and exit. Story coordinates four sheets, seven plates and a lazy Three.js scene. Evidence handles record selection. |
| /product | Execution assurance, control, verification and evidence |
| /how-it-works | Step through one run from Connect to Prove |
| /pricing and /security | Proposed plans, execution allowances, resource costs and trust boundaries |
| /docs, /docs/start and /docs/evidence | Guided first run, concept references, interactive rule illustration and sample evidence JSON |
| /early-access, /about | Access and contact via the same origin. Company is an alias for About. |
| /changelog | Existing public planning status |

Start with [the implementation assessment](docs/ASSESSMENT.md), [design](DESIGN.md), [motion](MOTION_SPEC.md), [security](SECURITY.md) and [verification](docs/CINEMA-REVIEW.md). See [architecture](ARCHITECTURE.md), [API](API.md) and [deployment](AWS_DEPLOYMENT.md) before changing delivery. Older phase and booking modules remain outside the active route graph. Their tests do not demonstrate scroll behavior.

## Verify

```sh
bash qa/preflight.sh
bun test ./src/landing/pacing.test.ts ./src/landing/motion/phases.test.ts ./src/content/booking.test.ts
detect-secrets scan --no-verify --exclude-files '(^|/)(package-lock.json|bun.lock)'
detect-secrets scan --no-verify --all-files dist
```

The preflight builds the three packages, runs npm audits, tests, CDK synthesis and template assertions. CDK synthesis uses a dummy account and does not deploy. For the browser suite use Python Playwright and installed Chromium. CHROME_PATH optionally selects an executable. Keep the built preview running in another terminal on port 5178.

```sh
python qa/browser.py
python qa/routes.py
python qa/performance.py
```

For isolated form integration run `node qa/intake-server.mjs` from the root after preflight. In another terminal run `python qa/forms.py`. The loopback harness serves the build on port 5189 and points the packaged handlers at a test-only DynamoDB HTTP stub. Use synthetic data. Never deploy this harness.

Serve only dist/ as public files. WAF, SES, IAM, domain, monitoring and policy approvals are deployment concerns. No secrets or personal contact details belong in the browser configuration.
