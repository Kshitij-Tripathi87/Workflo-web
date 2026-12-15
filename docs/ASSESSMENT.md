# Implementation assessment • 15 December 2026

Baseline 60569c8, 122 tracked files. React 19 mounts App in StrictMode. Vite 7 builds TypeScript with Tailwind 4. RouterProvider handles history. CI runs npm on three packages. The initial frontend build passed, but the HTML lacked both social image tags required by CI.

| Decision | Source finding and planned change |
|---|---|
| Preserve | Active routes /, /product, /how-it-works, /docs, /about (/company), /early-access and /changelog. Keep same-origin intake, existing WAFs, private storage, consent, queues, IAM boundary, local fonts, media and deployment gates. |
| Refine | Landing owns Lenis + GSAP. Keep one ticker and respect reduced motion. Align the shared navigation, footer, lifecycle and documentation around one illustrative checkout. Retain technical reading, examples, inspection and navigation without publishing speculative CLI/API examples. |
| Repair | Both forms report success on server errors and offline. Consent starts checked. Labels lack associations. REST API Gateway emits v1 while handlers read v2 method. No CloudFront route rewrite on direct entry. Unknown paths show Product. Backend audit flags Zod 3. |
| Replace | The active Hero is a five-plate typography wipe. LegacyApp, Home and the nested transparent shells in scene/ are outside the active route graph. Neither is the supplied seven-image HTML. Keep the prototype's Analyst → Explorer → Judge → Reporter checkout, discard its pricing placeholders, CDN scripts and simulated outcomes. Retire unsupported signing, benchmark and certification language from the active routes. |
| Introduce | A single timed entry, reversible film, seven chapters inside four scroll sheets, custom Three.js hardware, proof carousel, restrained shared design, truthful forms, motion and browser acceptance tests. |

## Creative lock

Use a wide frame with the glass cell to the right, the two-line claim to the left and a slim masthead. The example is a double payment, replayed twice with a single-payment control. Each chapter must add an observable fact. Give the decision and receipt more space than decorative effects. No pricing or platform sign-in.

The supplied HTML uses full-bleed photography, small type in corners and large paired headings with a second column for evidence. Preserve that hierarchy and recompose it vertically on phones. The current site instead groups controls in three floating pills. Replace those with a single baseline and one clear access action.

## Source inventory

| Original | Pixels | Bytes | Story |
|---|---:|---:|---|
| HappyWan_1797325705904.mp4 | 1280 × 720 | 2475041 | H.264 24 fps, 9.04 s, AAC removed for delivery |
| build.webp | 2048 × 1152 | 644060 | Connect |
| box.webp | 2048 × 1152 | 195026 | Define |
| hallway.webp | 2048 × 1152 | 296848 | Prepare |
| image 2.webp | 1672 × 941 | 231178 | Execute |
| image 1.webp | 1672 × 941 | 208706 | Observe |
| plate-verify, plate-prove | 1600/2560/3840 × 900/1440/2160 | existing WebP | Verify, decide and prove |
| plate-execute, plate-observe, plate-trust | same three sizes | existing WebP | retained library |

Dimensions do not establish capture provenance. Request native UHD originals for all six uploads. The 3840px plates are available encodes only. No enlarged delivery assets.

## Browser comparison

Inspected the original landing and provided HTML in Chromium. The existing first frame could show a mostly empty image until its scroll-led text arrived. The HTML provided the clearer single-example arc. The old mobile masthead used three separately rounded controls. The replacement uses a single masthead, a deliberate left reading column, a chamber-first phone crop and a dark reading track. The HTML prototype's mobile screenshot timed out. Live external design references were unavailable in the browser, so no external screenshots or art were imported.

## Direct dependencies

Resolved npm versions used for the build on 15 December. Each package-lock.json records the transitive tree and integrity values.

| Package | Use | Resolved version |
|---|---|---|
| @fontsource-variable/archivo | Site runtime | 5.3.0 |
| @fontsource/ibm-plex-mono | Site runtime | 5.3.0 |
| @fontsource/readex-pro | Site runtime | 5.3.0 |
| @react-three/fiber | Site runtime | 9.8.2 |
| gsap | Site runtime | 3.15.1 |
| lenis | Site runtime | 1.3.28 |
| react | Site runtime | 19.3.1 |
| react-dom | Site runtime | 19.3.1 |
| three | Site runtime | 0.176.0 |
| @tailwindcss/vite | Site development | 4.3.5 |
| @types/react | Site development | 19.3.0 |
| @types/react-dom | Site development | 19.3.0 |
| @types/three | Site development | 0.187.0 |
| @vitejs/plugin-react | Site development | 5.2.0 |
| tailwindcss | Site development | 4.3.5 |
| typescript | Site development | 5.9.3 |
| vite | Site development | 7.3.8 |
| @aws-sdk/client-dynamodb | Handlers runtime | 3.1190.0 |
| @aws-sdk/client-sesv2 | Handlers runtime | 3.1190.0 |
| @aws-sdk/client-sqs | Handlers runtime | 3.1190.0 |
| @aws-sdk/lib-dynamodb | Handlers runtime | 3.1190.0 |
| zod | Handlers runtime | 4.6.7 |
| @types/aws-lambda | Handlers development | 8.10.165 |
| @types/node | Handlers development | 24.19.5 |
| esbuild | Handlers development | 0.25.12 |
| tsx | Handlers development | 4.23.16 |
| typescript | Handlers development | 5.9.3 |
| aws-cdk-lib | Infrastructure runtime | 2.279.0 |
| constructs | Infrastructure runtime | 10.8.1 |
| @types/node | Infrastructure development | 24.19.5 |
| aws-cdk | Infrastructure development | 2.1150.0 |
| tsx | Infrastructure development | 4.23.16 |
| typescript | Infrastructure development | 5.9.3 |
