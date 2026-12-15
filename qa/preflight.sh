#!/usr/bin/env bash
# Run at repository root. No deploy or AWS credentials needed.
set -euo pipefail
npm ci --no-fund
npm run build
npm audit
test -z "$(find dist -name '*.map' -print -quit)"
grep -q 'og:image' index.html
grep -q 'twitter:image' index.html
for id in execute observe verify prove trust;do test -s "public/images/plate-$id.webp";done
! grep -rqi 'href="#book"' src/landing
(
 cd backend
 npm ci --no-fund
 npm run typecheck
 npm test
 npm run build
 npm audit
 node -e "import('./dist/handlers/early-access.js')"
)
(
 cd infra
 npm ci --no-fund
 npm run build
 npm audit
 CDK_DEFAULT_ACCOUNT=111111111111 CDK_DEFAULT_REGION=ap-south-1 npx cdk synth --app 'node --import tsx bin/workflo-web.ts' -c environment=staging
)
node qa/infra.mjs
git diff --check
git diff --cached --check
