# Security baseline

This document describes the security boundary, controls visible in this repository and release gates for the Workflo public website. It does not certify the separate Workflo execution platform.

## 1. Scope and trust boundary

This repository contains the public Workflo marketing website, public contact and early-access intake endpoints, and AWS infrastructure for static delivery, submission storage and internal notification.

It is **not** the Workflo execution service. The website must not start, inspect or control sandbox runs, access customer repositories, hold customer cloud credentials or issue agent signing keys. Those capabilities belong to separately authenticated, authorised and isolated services.

The contact and early-access endpoints are intentionally public. They accept limited submissions for internal follow-up. They do not expose a public read/list endpoint for submissions.

## 2. Architecture and data flow

    Browser
      |
      v
    CloudFront + CloudFront-scope WAF
      |-- static paths --> private S3 origin (Origin Access Control)
      |
      +-- /api/* --> API Gateway REST API + regional WAF
                      |-- GET  /api/v1/health
                      |-- POST /api/v1/contact
                      +-- POST /api/v1/early-access
                                |
                                v
                              Lambda
                                |
                                v
                             DynamoDB
                                |
                           NEW_IMAGE stream
                                |
                                v
                         Dispatch Lambda
                                |
                                v
                          Encrypted SQS FIFO
                                |
                                v
                       Notification Lambda
                                |
                                v
                               SES

The application/data stack defaults to ap-south-1; the CloudFront-scope WAF stack is deployed in us-east-1.

## 3. Controls implemented in source

These controls are present in repository code but still require deployment and runtime verification.

### Frontend and delivery

- S3 blocks all public access, uses S3-managed encryption and enforces SSL.
- CloudFront accesses the bucket through Origin Access Control and redirects viewers to HTTPS.
- Static asset paths use an optimised CloudFront cache policy; API paths disable caching.
- The response headers policy sets HSTS, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Content-Security-Policy and Permissions-Policy.
- CSP denies objects and framing, restricts scripts to self and limits connections to self. Do not weaken it with broad script sources, unsafe-eval or arbitrary third-party origins.
- The marketing site does not collect workspace passwords or cloud credentials.

### API and input handling

- Contact and early-access bodies are parsed server-side.
- Handlers use strict Zod schemas; unknown keys are rejected.
- Input fields have explicit type, length and enum constraints.
- Consent to reply must be explicitly true; a honeypot field is present.
- Request bodies are capped at 16 KiB.
- Methods other than expected POST are rejected; OPTIONS is handled separately.
- Responses use Cache-Control: no-store, X-Content-Type-Options: nosniff, a restrictive response CSP and a request identifier.
- CORS only echoes the configured exact allowed origin. Never replace this with a wildcard for credentialed or private flows.
- API Gateway access logging is enabled and data tracing is disabled.
- Regional WAF includes AWS Common Rule Set and an IP-based rate rule. The CDK currently sets thresholds of 600 for staging and 1,200 for production; review against abuse patterns and legitimate traffic before increasing them.

### Storage, queues and notifications

- DynamoDB uses AWS-managed encryption, conditional writes and a TTL attribute.
- Production enables point-in-time recovery and retains the table on stack deletion.
- SQS queues use SQS-managed encryption and dead-letter handling.
- The stream dispatcher sends a minimal notification reference (record ID, kind and timestamp), not the submission body.
- The notification worker fetches the durable record and sends the internal notification through SES.
- Lambda permissions are separated by responsibility: public handlers write submissions, the dispatcher reads the stream and sends to the queue, and the worker consumes the queue and reads the submission.

### Deployment

- The deployment workflow requests GitHub OIDC and assumes an AWS role rather than requiring long-lived AWS access keys.
- A production gate requires a successful staging deployment of the same commit.
- Production deployment validates the SES sender, SES identity ARN and internal notification address.
- The deploy workflow provisions the edge WAF and passes its ARN to the application stack.

## 4. Secrets and configuration

- Never put secrets in frontend source, static assets, HTML, browser storage, repository files or prompts.
- Every VITE_* variable is public at build time. VITE_BOOKING_URL is permitted only as a public HTTPS scheduling URL or mailto destination; it must never contain a token, password or private credential.
- Keep AWS credentials out of the frontend. Runtime AWS access must use Lambda execution roles.
- Use GitHub OIDC with a narrowly scoped AWS trust policy. Restrict trust to this repository, the intended deployment workflow and the intended GitHub environment subject.
- Do not create long-lived AWS access keys for CI.
- Keep local .env files out of Git. The current .gitignore excludes .env, .env.local and .env.*.local. Keep real values out of .env.example.
- Treat role ARNs, endpoint URLs and sender addresses as configuration, not proof that permissions are safe.
- Keep SES_IDENTITY_ARN configured. The CDK currently emits a warning and falls back to ses:SendEmail on * when this value is absent. Production must not use that fallback.
- Rotate any credential accidentally committed; removing it from the latest commit does not invalidate it.

## 5. Identity and data access

This marketing repository does not provide customer workspace authentication or billing. Do not add simulated login, frontend-only access gates or a client-side payment-success flag.

The current lead intake is public by design. Internal access to submitted records must remain private:
- Do not add a public endpoint to list, search, export or fetch submissions.
- Restrict DynamoDB read access to the notification worker and explicitly approved operational tooling.
- Restrict access to the internal notification mailbox.
- Treat name, email, company, role, team size, workflow descriptions and free-text messages as confidential business/contact data.
- Do not put submission bodies, emails or message text into application logs, analytics, URLs or error messages.
- If a lead-review interface is added, require server-side authentication and authorisation, log access and scope each operator to the minimum data needed.

This repository uses DynamoDB, not Supabase or Firebase. Supabase-style Row-Level Security is not the applicable control. Use narrowly scoped IAM policies, server-side access checks and no public read path. If a future database supports row-level policies, document and test its actual tenant/user isolation model rather than assuming it is enabled.

## 6. Retention and privacy

- Submission retention defaults to 365 days.
- The handler bounds configured retention between 30 and 3,650 days.
- DynamoDB TTL deletion is asynchronous; an expiry timestamp is not an immediate deletion guarantee.
- Notification emails contain submitted enquiry details. Restrict mailbox access and retention; define deletion for copies in email, backups and logs.
- Collect only fields needed for the stated enquiry and follow-up purpose.
- Do not send submission content to analytics, advertising systems or external AI providers.
- Keep privacy, cookie and terms notices consistent with actual collection and retention behaviour.

## 7. Dependencies and supply chain

- Use checked-in lockfiles and the repository's established package manager for each package.
- Before adding a dependency, verify the exact package name, official package page, maintainer/project provenance, recent release history and repository source. Do not install a package solely because an AI-generated suggestion named it.
- Run dependency audits for frontend, backend and infrastructure packages before release. Existing workflows use --no-audit on backend and infrastructure installs, so those install steps are not a substitute for an explicit audit.
- Review advisories before updating or suppressing them. Record why a finding is not exploitable if it is accepted.
- Add automated secret scanning (TruffleHog or an equivalent scanner) to CI and scan commit history if a secret exposure is suspected.
- Prefer minimal dependencies. Do not add an animation, icon or utility package for a trivial one-off effect.

## 8. API and application hardening

Before expanding the API:
- Keep all validation on the server; frontend validation is for usability only.
- Use parameterised commands or safe SDK abstractions. Do not construct raw SQL or DynamoDB expressions from user-controlled strings.
- Apply rate limits and request-size limits to every public write endpoint.
- Use exact allowed origins. Reassess CORS whenever a new origin or credentialed flow is introduced.
- Return generic client errors. Do not return stack traces, environment variables, AWS error payloads or submitted personal data.
- Keep API caching disabled for all submission and user-specific routes.
- Add idempotency and abuse controls if a route can trigger a costly or irreversible operation.
- Add authentication and server-side authorisation before any private read, administrative action, paid feature or workspace operation is introduced.
- For billing, verify provider signatures and subscription/entitlement state server-side. Never trust a success redirect or client-side state as proof of payment.

## 9. Build and response-header requirements

- Keep Vite production source maps disabled. Set build.sourcemap: false explicitly in vite.config.ts and verify production output and deployed origin do not publish .map files.
- Keep CSP restrictive. If an external asset, scheduler or integration is required, add only its exact origin to the relevant directive and document why.
- Do not add inline script execution, unsafe-eval, wildcard script sources or third-party analytics without review.
- Verify deployed headers on the actual staging and production domains. Source configuration alone does not prove the distribution serves the expected policy.
- Review HSTS, CSP, frame denial, content type protection, referrer policy and Permissions Policy after any CloudFront change.

## 10. Pre-launch security gate

Required before a public production release:

- [ ] Run frontend, backend and infrastructure typechecks, builds and tests.
- [ ] Run explicit dependency audits for root, backend and infrastructure packages; triage findings.
- [ ] Run secret scanning on the repository and relevant history.
- [ ] Confirm no real secrets or private configuration are present in the frontend bundle or Git history.
- [ ] Confirm production AWS role is assumed through OIDC with repository/environment restrictions.
- [ ] Confirm CloudFront-scope WAF is attached to the deployed distribution.
- [ ] Confirm regional API WAF is associated with the API Gateway stage.
- [ ] Confirm SES_IDENTITY_ARN is set and the notification worker has no wildcard SES permission.
- [ ] Confirm S3 Block Public Access and CloudFront OAC are active.
- [ ] Confirm production DynamoDB point-in-time recovery and retention settings.
- [ ] Confirm SQS encryption, retry configuration and DLQ alarms.
- [ ] Verify deployed security headers using an external header scanner and direct response inspection.
- [ ] Test contact and early-access validation with valid, malformed, oversized, unknown-field and honeypot submissions.
- [ ] Test that the public API cannot read or enumerate stored submissions.
- [ ] Test CORS from the approved origin and an unapproved origin.
- [ ] Test WAF rate limiting without disrupting normal submission behaviour.
- [ ] Confirm logs contain request IDs and operational metadata but not enquiry payloads.
- [ ] Confirm the internal notification mailbox is access-restricted.
- [ ] Confirm privacy/legal notices and retention behaviour are approved and accurate.
- [ ] Inspect desktop, mobile and reduced-motion builds separately from security checks.

## 11. Incident handling and reporting

If a secret or personal-data exposure is suspected:
1. Disable or rotate the affected credential immediately.
2. Identify the affected deployment, endpoint, table, queue, email copies and logs.
3. Preserve relevant audit evidence without copying unnecessary personal data.
4. Restrict or remove the exposed resource and verify the fix from an unauthenticated client.
5. Record the timeline, scope, remediation and any required notification decision.

Security reports should be sent to **[configure a monitored security contact before launch]**. Do not submit credentials, secrets or customer source code through public contact forms.

## 12. Explicitly out of scope

This file does not certify:
- The separate Workflo workspace, CLI, agent gateway or execution service.
- Firecracker/microVM isolation, customer-runner security or signing-key custody.
- Customer repository permissions or customer cloud accounts.
- A future authentication, billing or private lead-review system.

Those systems require their own threat models, security documentation and verification.

## Cinema release checks

The public site needs only same-origin scripts, fonts, images and video. Route fallback must never turn an API error into successful HTML. Exercise both REST proxy and v2 envelopes, application/json content type, 16 KiB bounds, validation and persistence failure. Only a 202 JSON acceptance with a stored record reference may show confirmation. Keep contact consent unchecked until the visitor opts in. Test WAF on an authorized staging distribution before go-live. Never submit automated test traffic to production.
