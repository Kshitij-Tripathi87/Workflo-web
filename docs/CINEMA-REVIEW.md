# Workflo commercial website review

15 December 2026 · Browser tests of the production build · Linux, Chromium 158 with software graphics

## Direction and media

The commercial brief replaces the minimal title screen. The first frame carries the full header and the question from A1. The primary link opens early access. Explore how it works enters the film. A release change connects the four agents. Checkout remains a worked evidence example. Plan figures are proposals. The guides explain concepts and avoid promising access to unqualified features.

The opening holds a wide three-quarter view of the facility, moves down the centre of a projected passage and cuts to the supplied camera orbit. The return retraces those shots. The interactive scene uses a fixed 26° camera and moves the model with scroll. This is a two-shot edit. A continuous physical move would require a matched exterior and interior take.

| Asset | Measured pixel dimensions |
| --- | --- |
| Supplied HappyWan MP4 | 1280 × 720 at 24 fps |
| box, build and hallway | 2048 × 1152 each |
| image 1 and image 2 | 1672 × 941 each |
| Repository opening WebP variants | 1600 × 900, 2560 × 1440 and 3840 × 2160 |

The 3840 × 2160 test selected the widest encode and an equally sized motion canvas. The 375, 390 and 768 tests selected the smallest image. Encoded dimensions do not establish native capture detail. Obtain native UHD stills and a 3840 × 2160 film master before claiming native UHD throughout. The site does not ship an enlarged movie.

## Visitor-controlled pacing

The timer has been removed. The camera starts on deliberate input, with a nine-second entry, a five-second pull-out and a direct skip. The four agents each have 50% more space. A 600 px wheel movement now advances 32% of a chapter instead of 67% on a 900 px high screen.

Paired Chromium tests used identical inputs on the earlier and revised builds. A reverse gesture returned the page to zero in all four cases. The larger touch swipe below was measured after leaving the hero.

| Input | Previous | Revised |
| --- | --- | --- |
| Desktop 6 px wheel movement on the hero | Entered film | Stayed on hero |
| Phone 32 px vertical movement on the hero | Entered film | Stayed on hero |
| Desktop 600 px wheel movement in the story | 600 px, opening hidden | 432 px, opening fully visible |
| Phone 420 px swipe in the story | 405 px, opening at 28% opacity | 405 px, opening fully visible |

The phone keeps its native scrolling distance. The extra space comes from the longer scene. See [the motion specification](../MOTION_SPEC.md) for thresholds and timing.

## Earlier checks before the pacing revision

The Playwright harness fulfilled local requests from Vite dist in memory. These results exclude hosting, CDN and production network latency. Screenshots were collected separately from the performance sample.

- 1440 × 900 and 390 × 844 exercised the four agents, intermediate phases, reverse wheel input, return to the hero, re-entry, evidence and CTA. The suite includes automatic entry, phone touch, skip, fast-forward, keyboard, menu, resize and reduced motion.
- 375 × 812, 768 × 1024, 1920 × 1080, 2560 × 1440 and 3840 × 2160 exercised the header, paused opening, skip and first agent.
- Fourteen route cases at each main size included the pricing and security pages, docs, history navigation, missing page and both forms. Form responses were simulated. No live lead was sent. No application exceptions or console errors. SwiftShader logged GPU stalls on pixel reads.
- Build, 15 frontend tests, 8 backend tests, local CDK synthesis and route, API and edge assertions passed. The unit tests cover older modules and handlers. The browser suite covers motion. Three npm audits, repository and distribution secret scans and public source map check were clean. No infrastructure deployment.

## Earlier performance baseline and limits

| Viewport | Idle callback rate | Active callback rate | Idle / active WebGL draw calls | Largest unexpected layout shift total |
| --- | ---: | ---: | ---: | ---: |
| 1440 × 900 | 59.2/s | 33.9/s | 0 / 544 | 0 |
| 390 × 844 | 60.0/s | 55.3/s | 0 / 560 | 0.000044 |

Rates are requestAnimationFrame callbacks over roughly 2.3 seconds before and during the interactive model. The software path deliberately limits WebGL draw frequency. These are neither GPU frame rates nor measurements from physical phones. The standalone desktop automatic run registered the headline at 952 ms. The following section became the largest contentful paint at 13,408 ms after the timed entry. Seven of 148 video frames dropped in this run. The screenshot run dropped 25 of 148 on the same first dive. The paused UHD test reported a 3,184 ms largest contentful paint. Desktop long tasks reached 584 ms. Hardware playback, sustained UHD animation, Safari and field performance still need testing.

See the [test commands](../README.md#verify) and [motion notes](../MOTION_SPEC.md).
