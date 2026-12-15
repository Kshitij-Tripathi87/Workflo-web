# Workflo Website Design Rules

Applies to the public Workflo marketing website in this repository. These are implementation constraints, not optional mood-board suggestions.

## Landing copy

The commercial brief supersedes the three-element intro. Put the full navigation on the first frame. Use the two-sentence question from A1, a short explanation, early access and a film action. Start wide outside the facility, enter the chamber, then separate the platform story from the illustrative checkout. Keep the agent names, responsibilities and lifecycle. Use one typographic hierarchy and avoid extra counters or diagnostic copy. Pricing is a proposal. Availability and production access require explicit qualification.

## Product and visual direction

Workflo is software trust infrastructure. The website should feel engineered, restrained, editorial and precise. The product, verification process and credible evidence are the subjects. Do not make it look like a generic AI startup template.

Preserve the established direction:
- Industrial architectural photography and authentic product/interface evidence.
- Deep graphite surfaces, warm off-white text and one restrained warm-metal accent.
- Large, carefully composed typography and deliberate whitespace.
- Motion that communicates sequence, scale and verification rather than decoration.

Reference sites may inform spacing, hierarchy, density and interaction anatomy. Do not copy their content, layout, brand assets or distinctive artwork.

## Hard exclusions

Do not introduce:
- Purple, violet, rainbow or multicolour gradients.
- CSS linear, radial or conic gradients, gradient text, glow effects or neon lighting.
- Radial background orbs, blurred blobs, dot grids, decorative fine grids, artificial CRT effects outside the restrained film and telemetry specified in MOTION_SPEC.md.
- Pure #000000 or pure #FFFFFF as large page backgrounds or dominant text surfaces.
- Generic AI-generated illustrations, abstract 3D blobs, random floating shapes or irrelevant stock imagery.
- Emoji, decorative icon clusters, gratuitous line icons or invented brand marks.
- Pills for ordinary buttons, labels or statuses; use restrained rectangular controls.
- Cards inside cards, repeated outlined panels, excessive drop shadows or generic three-column feature grids.
- Decorative eyebrow labels above every heading, fake terminal output, fake dashboards, fake customer logos, invented metrics or testimonial quotes.
- Autoplaying decorative animations outside the opening film, bounce, pointer effects outside entry and drag or movement that competes with reading.
- Extra copy added merely to fill space. Every visible sentence must explain the product, evidence, trust boundary, next action or a real limitation.

Never use a visual trick to imply a capability the product does not have.

## Colour system

Use flat, opaque surfaces. Do not use gradients, including gradients as image scrims. To separate text from photography, use a solid uniform overlay or place the text on a solid surface.

| Token | Value | Use |
|---|---|---|
| --wf-bg | #111315 | Primary page background |
| --wf-surface | #191D20 | Secondary section surface |
| --wf-surface-raised | #202529 | Rare controls or evidence surfaces |
| --wf-text | #F1F0EA | Primary text |
| --wf-muted | #A6AAAB | Secondary text |
| --wf-line | #343A3E | Dividers and borders |
| --wf-accent | #C39A70 | One restrained amber accent |

Use the accent for small, meaningful emphasis, active states and evidence markers. Do not use it as a large-area background. Keep contrast accessible. Do not add a second accent without approval. Migrate existing component tokens deliberately; do not add one-off colours.

## Typography

Use the fonts already installed in the repository:
- **Readex Pro** for display headings.
- **Archivo** for body copy, navigation and controls.
- **IBM Plex Mono** for technical metadata, timestamps, identifiers and compact labels.

Do not introduce Inter, Roboto, Space Grotesk or another default AI-template font. Do not add font dependencies without a clear typographic reason.

Rules:
- Maintain a clear display/body/metadata hierarchy. Do not set every label in monospace.
- Large headings use tight tracking, normally between -0.02em and -0.04em, and compact line-height without clipping.
- Body copy remains comfortably readable; target approximately 55–70 characters per line for longer copy.
- Use sentence case by default. Reserve uppercase and expanded tracking for short technical metadata.
- Hierarchy must remain clear in monochrome; do not use weight, size or accent colour as decoration.
- Avoid long paragraphs, repeated headings and text that merely restates the section title.

## Layout and components

- Prefer strong editorial composition, asymmetric image/text layouts and full-width photographic sections over repetitive card grids.
- Use a consistent content shell and spacing scale. Align headings, copy, controls and section boundaries deliberately.
- A panel is justified only when it represents a real grouping, data boundary or interactive control.
- Use thin borders sparingly. Avoid ambient shadows.
- Buttons are rectangular or only slightly rounded, with clear hover, focus, disabled and active states.
- Navigation stays compact and functional. Do not add links or controls without destinations.
- Recompose layouts for mobile rather than simply shrinking desktop layouts. Do not hide meaningful product information on mobile.

## Photography and product evidence

The current site uses five photographic plates associated with execute, observe, verify, prove and trust.

- Keep imagery art-directed and coherent in lighting, material, perspective and colour treatment.
- Prefer real product screenshots, real evidence artifacts and custom photography over generic illustrations.
- A photograph remains a photograph. Do not describe image panning, scale or layered crossfades as real 3D geometry or depth-map parallax.
- Never invent a product interface, test result, receipt, customer logo/name, benchmark or metric.
- Preserve the existing plate naming and phase model unless an asset migration is approved.
- Provide appropriate responsive derivatives. A layout filling a 4K display is not automatically a 4K image experience: use genuine 3840 × 2160 assets where that detail is required and verify source dimensions.
- Use modern image formats with fallbacks where required. Reserve intrinsic dimensions or aspect ratios, lazy-load below-the-fold images and preload only the critical first-view asset.
- Avoid aggressive sharpening, fake HDR, excessive saturation and overlays that damage image quality.

## Motion and scrolling

The approved motion stack is GSAP/ScrollTrigger and Lenis. Keep one coherent scroll/motion system; do not add a second animation framework for a small effect.

- Scrolling must feel smooth, controlled and predictable. Smoothness must not delay access to content or interfere with browser navigation.
- Use scroll-linked motion for the cinematic sequence and restrained entrance reveals for supporting content.
- The image may lead phase text slightly, but transitions remain understandable and reversible when scrolling upward.
- Prefer transform and opacity. Avoid layout-thrashing measurements in repeated animation callbacks.
- Keep camera pans and scale changes subtle. No bounce, jitter, exaggerated perspective, constant motion or unreadable text movement.
- Do not hijack touch scrolling or disable normal keyboard/page scrolling.
- Respect prefers-reduced-motion: remove non-essential movement, pinned transitions and animated reveals; show the same content in a readable static or naturally stacked presentation.
- Mobile uses the existing image-led vertical composition unless a tested alternative is approved.
- Never use motion to conceal incomplete content or loading failures.

## Copy and product truth

- Explain concretely what is tested, what is independently checked and what evidence a team receives.
- Prefer short, specific sentences over marketing filler.
- Ban phrases such as "all-in-one solution", "elevate your workflow", "unlock the power", "revolutionary", "game-changing" and "welcome to the future".
- Do not claim zero false positives, guaranteed security, autonomous fixes, production readiness or universal framework support unless demonstrably true and approved.
- Do not publish placeholder values. Mark internal placeholders clearly in source and block them from production output.
- Never invent customer counts, logos, testimonials, savings, uptime or performance statistics.

## Accessibility and performance

- Use semantic landmarks, logical heading order, descriptive link names and labels for every form control.
- Preserve visible keyboard focus. Do not rely on colour alone to communicate state.
- Provide alt text for meaningful imagery; use empty alt text for purely decorative imagery.
- Check contrast in normal, hover, focus and disabled states.
- Respect reduced motion and avoid scroll trapping.
- Prevent layout shift by reserving media dimensions.
- Verify image loading, LCP and interaction responsiveness on desktop and mobile.
- Do not claim "4K quality" unless deployed source assets support it.

## Design review checklist

- [ ] The result remains recognisably Workflo.
- [ ] No gradient, glow, orb, grid or off-spec decorative noise was introduced.
- [ ] Approved font roles and restrained palette are used.
- [ ] No unnecessary cards, pills, icon clusters, badges or filler copy.
- [ ] Imagery is relevant, coherent and accurately described.
- [ ] Product UI and proof are real or explicitly labelled as concepts.
- [ ] Motion is controlled, reversible and does not impede navigation.
- [ ] Desktop, mobile, keyboard and reduced-motion views were inspected.
- [ ] Image dimensions support any advertised resolution claim.
- [ ] No placeholder, invented metric or unsupported claim reaches production.

## December cinematic lock

The approved film, restrained 0.07 grain, local scan, entry and drag captions and mobile horizontal sheets in MOTION_SPEC.md override earlier exclusions in those specific contexts. Use the glass chamber in architectural light. Keep ceilings and reflections visible. Preserve the source aspect ratio. Use #17191a, #24282a and #343a3d for steel, #e9e6df for paper, #a9aaa5 for concrete and #ff914d for active signals. No gradients. Use an 8px spacing rhythm with 5vw gutters, a bounded reading measure and large, optically tracked sentence case. Keep the chamber above the evidence on compact screens. Use one angular W drawn as a folded path in the masthead and favicon. Keep interactive targets at least 44px high.
