# Historical baseline before the commercial revision

See [current review](CINEMA-REVIEW.md) for the revised header, opening, product story and routes.

# Workflo browser and build checks

15 December 2026 • Production build served on loopback • Node 24.24.0 • Chromium 158.0.8127.0 • Playwright • Linux with SwiftShader

The example follows one checkout from an order to two charges. All event records and decisions are illustrative. These checks cover the website. They do not qualify the execution service or the production AWS account.

## What passed

| Scope | Evidence |
|---|---|
| Packages | Clean npm installs, type checks and builds across site, backend and infra. All three npm audits reported zero known vulnerabilities after the backend validation upgrade. No public source maps found. |
| Automated tests | 15 existing frontend tests and 8 backend tests passed. The older phase tests do not exercise the new animation. The browser runs below cover it separately. |
| Staging templates | Local CDK synthesis and assertions on security headers, two rate rules, route rewrite and API methods passed. No deployment. |
| Intake | In both forms the browser required explicit consent and rejected an HTML success page. A separate test used packaged Lambda handlers with a local HTTP storage stub. Each form handled a forced 503 and then a 202 with a reference. No email or customer data was sent. |
| Landing | At 1440 × 900 and 390 × 844, wheel input traversed all seven steps and reversed to the opening. Sustained upward input triggered the return film. Second entry, fast-forward after 3.2 s, Home, Escape, resize, evidence selection and final action were exercised. Desktop waited for automatic entry. Phone emulation also exercised touch, menu dismissal and skip. |
| Other widths | Hero and first scroll stop at 375 × 812, 768 × 1024, 1920 × 1080, 2560 × 1440 and 3840 × 2160. No horizontal page overflow at the screenshot checkpoints. UHD viewport coverage says nothing about source capture resolution. |
| Reduced motion and routes | 11 direct paths at each primary width including aliases and unknown route. Checked no landing video, four sheets, menu, drag, arrows, wheel release at carousel end, keyboard, history, all five example decisions and the example JSON download. |
| Console | No page errors, console errors or failing asset requests in the landing runs. Four repeated ReadPixels performance warnings in each Chromium session during software WebGL capture. No console errors on the reduced-motion routes. |

Inspected hero line breaks, chapter titles, receipt readability and phone layout. Reworked the text widths, small-screen fit and focus handling, then recaptured. The screenshot archive uses width and state as filenames. Compare analyst → explorer → judge → reporter → reverse → return → returned. The widths folder covers the shorter checks. The full runs selected AV1. An earlier build also exercised H.264.

## Startup measurements

One Lighthouse 13.0.3 navigation per profile. Mobile simulates 4× CPU slowdown, 150 ms RTT and 1.64 Mbps. Desktop uses 1× CPU, 40 ms RTT and 10.24 Mbps. Numbers vary with the host and timing of the intro.

| Profile | Performance | Accessibility | FCP | LCP | TBT | CLS | JS boot | Total transfer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Desktop | 99 | 100 | 0.6 s | 0.8 s | 10 ms | 0.012 | 0.2 s | 2,016 KiB |
| Mobile | 82 | 100 | 2.6 s | 4.0 s | 150 ms | 0.008 | 0.6 s | 2,077 KiB |

Both navigations transferred 1,548,509 media bytes. Images took 278,990 desktop and 341,800 mobile bytes. On disk the three AV1 clips occupy 2,361,738 bytes, H.264 5,033,553 and VP9 2,854,925. The new WebP set totals 1,961,532 bytes. Browsers select a single supported format per clip. Gzipped JS sizes were 137,552 bytes for the entry and 123,086 for the deferred scene.

## What the startup scores miss

The automatic film changes the largest visible element. A separate unthrottled desktop walkthrough without early input recorded a late **13.176 s LCP**. The phone run with early input recorded 0.324 s. They are different paths. Neither time establishes when a visitor understands the product. The full runs summed layout shifts without recent input to 0.1050 and 0.0088 respectively, including rotation and re-entry. These sums do not apply the CLS session window. Peak observed interaction event durations were 152 and 112 ms. Field INP and real-user Core Web Vitals remain unmeasured.

| Sample | Idle callbacks / draws | Active callbacks / draws | JS heap used | Dropped / total video frames in screenshot run, idle · dive · return |
|---|---|---|---:|---|
| Desktop | 138 / 0 in 2.31 s | 106 / 560 in 2.33 s | 8.52 MB | 23/324 · 10/246 · 30/296 |
| Phone emulation | 139 / 0 in 2.30 s | 134 / 560 in 2.31 s | 10.60 MB | 6/294 · 0/139 · 4/296 |

The callback counts come from a separate run without screenshots. They measure browser scheduling. Multiple WebGL draws produce a single rendered frame. Heap excludes decoder and GPU memory. Software rendering uses the adaptive budget in MOTION_SPEC.md. No claim of sustained 60 fps, hardware GPU timing or a leak-free long session.

## Security and release limits

Local detect-secrets scans with online verification disabled covered the tracked tree excluding npm and Bun lockfiles, the built frontend and 328 distinct historical text files from the baseline branch excluding locks and binary media. No findings. This cannot establish the absence of secrets. There is no authenticated user database or SQL RLS layer in this public intake application. See SECURITY.md for the deployment checks.

Before public release, check Safari, Firefox, physical Android and iOS devices, real GPU and thermal behavior, assisted reading, slow networks, decoder failures and the untested VP9 path. Revisit mobile loading and automatic entry with real-user timing. Obtain native masters for a UHD cut. Confirm deployed CSP, WAF, IAM, SES, storage, logging, legal copy and security contact. Local synthesis used a dummy account without a production edge ACL ARN or SES identity and reported CDK deprecations. No production submissions or deployment took place.
