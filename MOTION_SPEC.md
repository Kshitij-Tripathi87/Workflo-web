# Motion lock • Workflo

Times in seconds. The pacing and landing revisions below take precedence over the original timing tables in sections 6–17. One home mount owns the intro, Lenis, ScrollTrigger and teardown. Route exit cancels pending timers, tickers, textures, videos and input listeners. Never put a second scroll engine in a child.

## Visitor-controlled pacing • 15 December

- The first frame waits indefinitely. A click, keyboard action, 80 px vertical swipe or 140 normalized wheel pixels enters the film. Tiny movements expire after 320 ms of inactivity. Direction changes reset accumulated distance. Skip remains available. Fast-forward after 3.2 s of playback takes a fresh 240 px wheel gesture or 120 px swipe.
- The title exits over 2.25 s. The video starts at 1 s at its encoded speed. Drive the already eased portal projection with a linear clock from 0.85 to 8.30 s. Dissolve to the opening from 6.65 to 9 s. Reverse playback runs at 1× with a 5.17 s pull-out. Hide the tab to pause the film and timeline together.
- Wheel input scales by 0.72 with a 1.35 s quartic ease-out. Bound outstanding wheel travel at 80% of a viewport and cancel momentum when changing direction. Preserve native touch scrolling. Reduced motion uses the regular reading stack.
- Keep the fixed camera and original model poses. Each chapter spans 1.5 viewport heights on desktop and compact layouts. The first text stays sharp through 32% of the opening. The last agent gets a further 0.9 viewport before the sticky stage releases. Button moves take 1.65 s. The ring follows the stage in both directions.
- The carousel advances once per deliberate gesture. Discard residual motion instead of queuing a second card. Pass wheel input through at the ends.

## Landing revision • 15 December

The new commercial brief and header request take precedence. Keep a locked exterior three-quarter composition from the repository's execution plate. Resolve its 1600/2560/3840 variants by viewport, constrain phones to the smallest, and render atmospheric motion at device resolution within a UHD budget. Use a deliberate cut from exterior to interior behind an approaching octagonal portal. Move the projected structural ribs along the optical axis while the camera in the supplied 720p clip orbits the enclosure. This is a two-shot sequence. Never label the footage UHD. Do not crop the film with the old 1.35× zoom.

Restore a persistent header, accessible pause and skip, and the new hero copy. Keep the 0.075 s stagger. Wait for the visitor to start the film. The reverse path retraces the same portal. Keep the fixed 26° hardware camera and the original model poses, timings and damping. Use the full eight-step lifecycle. Reserve checkout for a worked example. The earlier brief below records the original direction.

## Earlier adaptations (superseded where the landing revision differs)

* The supplied film holds wide, moves around the enclosure, then jumps back out around 6 s. Use the stable wide section as a reversible idle plate and retime only the uninterrupted approach. Centre the camera framing through the move. Reverse exactly those frames for pull-out. This retains the real orbit, rather than manufacturing a straight dolly or joining the discontinuity. Reverse media includes a one-second handle for the specified cue. The post-dive overlay starts its .5 s delay relative to the endpoint reveal. Skip, fast-forward, reduced motion and media failure must all reach usable content.
* No 1080p, HEVC or UHD export from 720p. Provide a compatible alternate codec for browsers without H.264. Use the existing locked GSAP, Three and Lenis versions with the project’s React 19 dependencies, a custom decoder and a keyboard-aware spring carousel.
* Compact view is at most 990px. Prefer a natural reading stack for very short viewports and reduced motion. Keep desktop transitions scroll-linked, pause decorative rendering offscreen. Only the explicit entry and drag targets get a pointer caption.
* About the example means the opening explanation at the end of the film. It is independent of the About route. The boot labels and screen describe an illustrative checkout only.
# 6. PAGE LOAD AND INTRODUCTION ANIMATION

Use the supplied loader timing.

All times in this section are relative to initial page load unless explicitly stated otherwise.

## 6.1 Loader

| Time  | Action            | Specification                       |
| ----- | ----------------- | ----------------------------------- |
| 0.0 s | Loader content    | Fades in over 0.5 s                 |
| 0.3 s | Counter           | Animates from 0 to 100 over 2.2 s   |
| 0.6 s | Progress segments | 25 skewed segments, 0.075 s stagger |
| 1.6 s | Status line       | Scrambles into new text over 0.8 s  |
| 2.6 s | Loader block      | Scales to 0.5 over 1.4 s, power4.in |
| 3.0 s | Entire loader     | Fades out over 0.8 s, power2.inOut  |

Use 25 consistent skewed segments.

They must activate one at a time.

Counter progress should not drift from the actual timeline.

Coordinate the loader exit with page entry so there is no visible transform conflict.

## 6.2 Page entry

At 3.0 seconds, begin page entry.

- Set initial page scroll to zero only on a fresh page entry.
- Disable browser scroll restoration where the introduction requires it.
- Lock Lenis until the dive is completed or skipped.
- Begin revealing the hero.
- Make the entry state deterministic.

At 3.5 seconds, start text decoding.

For each character:

- Show the character.
- Briefly flicker through random binary `0` and `1`.
- Resolve to the actual character.
- Use a 0.2-second flicker duration.

Stagger:

| Element       | Stagger  |
| ------------- | -------- |
| Headline      | 0.075 s  |
| Logo and menu | 0.04 s   |
| Buttons       | 0.03 s   |
| Small copy    | 0.0125 s |

0.7 seconds after page entry, boot text starts.

Typing speed:

- One character per 34 ms.
- Pause 260 ms at every line break.
- Blinking underscore cursor.

Boot text should describe the Workflo execution environment, not a retro computer operating system.

Suggested illustrative labels:

`WORKFLO / EXECUTION SYSTEM`

`POLICY / LOADED`

`ENVIRONMENT / READY`

`VERIFICATION / INITIALIZED`

Do not portray these labels as actual live system states unless connected to live data.

## 6.3 Film grain

Use a restrained overlay.

- Position: `inset: -50%`.
- Opacity: 0.07.
- Six discrete jitter frames across a one-second loop.
- Return to zero position at the end.

Preserve these offsets:

1. `(-4%, 3%)`
2. `(3%, -5%)`
3. `(-6%, -2%)`
4. `(5%, 4%)`
5. Intermediate transition frame.
6. Return to `(0%, 0%)`.

Use steps rather than continuous movement.

Do not let the grain degrade text clarity.

---

# 7. HERO — CAMERA AND DIVE

## 7.1 Hero idle

The hero uses a locked-off wide camera.

Show a sophisticated Workflo execution environment.

Use the suspended glass enclosure as the primary visual reference.

The camera must be:

- Static.
- Wide.
- Architecturally composed.
- Stable.
- Straight-on or intentionally symmetrical.

Nothing should move unnecessarily.

Environmental lighting can vary subtly.

The idle loop should be approximately 10 seconds.

The first frame of the dive must match the idle scene.

Cursor interaction:

`Click to enter`

Support:

- Click.
- Enter.
- Space.
- Wheel.
- Touch swipe.
- Automatic dive 4.3 seconds after page entry begins.

## 7.2 Dive

The camera performs a direct physical dolly-in into the transparent execution environment.

Target duration: approximately 6.16 seconds.

Timeline:

| Event           | Timing                                                 |
| --------------- | ------------------------------------------------------ |
| Dive video      | Starts at 0 s                                          |
| Wrapper fade-in | 0.45 s, sine.inOut                                     |
| Vignette shade  | From 1 to 0 over 1.8 s, delay 0.35 s                   |
| Boot text       | Fades out over 0.35 s                                  |
| Headline line 1 | xPercent 0 to -100, 1.5 s, power4.in                   |
| Headline line 2 | xPercent 0 to +100, 1.5 s, power4.in                   |
| Corner copy     | Fades out over 1.5 s, power4.in                        |
| Hairline        | Fades out over 1.5 s                                   |
| Skip link       | Fades out over 1.5 s                                   |
| Cursor bubble   | Scales to 0.8 and fades over 0.5 s                     |
| Idle loop       | Paused and hidden 0.6 s after wrapper fade-in finishes |
| About copy      | Begins fast decoding at 5.16 s                         |
| Hero overlay    | Fades out over 2 s, linear, 0.5 s delay                |
| Scroll unlock   | 1.5 s after dive completion                            |

## 7.3 Workflo-specific camera endpoint

Do not use the original CRT screen.

The endpoint should resolve into the execution enclosure and its internal visualization.

Use:

- Structural geometry.
- Glass reflections.
- Controlled amber pathways.
- Execution activity.
- A meaningful verification visual.

Orange glitch streaks should become restrained operational data or signal transitions.

The camera ends with a visually stable, immersive execution view.

Do not produce a flat orange screen or an arcade aesthetic.

If the original video assets do not exist, build the camera move with a continuous Three.js scene or an equivalent controlled composition.

Do not stitch visually unrelated clips and claim the movement is continuous.

## 7.4 Fast-forward

After the dive video passes 3.2 seconds, downward scrolling should fast-forward the transition.

- Reveal the about text immediately.
- Fade the overlay over 0.8 seconds.
- Use power2.inOut.
- Complete the state transition deterministically.
- Unlock scrolling at the correct state.

Repeated scroll input must not trigger duplicate completion handlers.

## 7.5 Skip introduction

Skip transition:

- Idle loop fades out.
- Headline disappears.
- Corner copy disappears.
- Skip control disappears.
- Cursor bubble disappears.
- About text fades in simultaneously.

Duration: 1 second.

Easing: power4.inOut.

Skipping must cancel the pending automatic dive.

---

# 8. RETURN TO HERO

At the top of the page, after 0.7 seconds of upward intent, treat upward input as a hero-return request.

Supported inputs:

- Wheel up.
- Swipe down.
- ArrowUp.
- PageUp.
- Home.
- Logo link.

## 8.1 Setup

- Stop normal scroll.
- Set position to zero.
- Fade overlay in over 0.5 seconds.
- Park headline line 1 at -100%.
- Park headline line 2 at +100%.
- Display return video at 1 second.
- Playback rate: 1.4×.
- Target total pull-out duration: approximately 3.7 seconds.

## 8.2 Return sequence

The camera pulls out along the reverse path from the execution chamber.

Timings:

- Vignette begins returning 1.7 seconds before the end.
- Vignette animation: 1.6 seconds, sine.inOut.
- 0.55 seconds before the end, reveal the idle loop.
- Restore headline position over 1.5 seconds, power4.out.
- Restore corner copy.
- Decode the corner copy.
- Retype boot text.
- 0.45 seconds before the end, fade the return wrapper out over 0.45 seconds.

The final camera frame must match the idle hero frame.

The transition must be repeatable indefinitely.

Scrolling down again should start the dive.

Do not restart the full page loader.

---

# 9. FIXED BACKGROUND STAGE

The main story uses a sticky, viewport-filling stage.

The camera stays fixed while the foreground content and product story move.

Use a restrained industrial background and a subtle scanline overlay.

## Scanlines

- Roll downward.
- Background position changes to `0 160px`.
- Duration: 7 seconds.
- Linear.
- Infinite.
- Multiply blending where appropriate.

## Flicker glow

Apply local flicker to selected light elements, not a full-page flash.

Preserve the timing:

- 3.2-second loop.
- Opacity: 0.85.
- At 47%: 1.0.
- At 49%: 0.7.
- At 52%: 1.0.
- Final: 0.85.

Do not create aggressive visual flashing.

The background should remain visually stable.

Disable grain, scanlines and flicker in reduced-motion mode.

---

# 10. DESKTOP SCROLL MASTER TIMELINE

Use a coordinated ScrollTrigger timeline.

Target:

- `scrub: 0`.
- No arbitrary time delay between scroll progress and movement.
- No competing animation systems.
- Continuous transitions.
- Stable reverse playback.

## 10.1 Opening transition

Across the first viewport of scroll:

- About text fades out.
- Blur reaches 0.5em.
- Scale reaches 0.8.
- Panel 01 slides in from the right, xPercent 110 to 0, power1.out.
- The 3D execution environment moves in from the left, xPercent -100 to 0, power1.out.

Both arrive in a coordinated final composition.

## 10.2 Panels

Panels 02, 03 and 04 rise vertically from below.

Each panel covers the previous panel in a sticky-sheet transition.

The transition must feel continuous.

Do not expose blank gaps between sections.

## 10.3 Seven visual scenes

The seven-scene visual narrative must live within the four principal panels.

Use seven meaningful visual states:

1. Connected systems.
2. Task and policy definition.
3. Environment preparation.
4. Agent execution.
5. Observation and evidence collection.
6. Verification and decision evaluation.
7. Decision and verification receipt.

Transitions between these states must reflect the actual product lifecycle.

## 10.4 Progress slash indicator

Use a progressive slash indicator.

Add one filled parallelogram for each major panel.

The indicator must respond to scrubbed timeline progress.

## 10.5 Text reveals

Text decodes once when the element reaches approximately 90% of viewport height.

Maintain state so that returning to the same section does not repeatedly trigger the decode.

## 10.6 Scroll button

Smooth-scroll to the next logical panel.

- Duration: 1 second.
- Easing: easeInOutQuart.

Formula:

`x < 0.5 ? 8*x**4 : 1 - Math.pow(-2*x + 2, 4)/2`

Use the same intended easing consistently.

---

# 11. THREE.JS — WORKFLO EXECUTION CHAMBER

Replace the original desktop computer with a custom reinforced transparent execution chamber.

Do not remove the technical precision of the original 3D specification.

## 11.1 Model

Build a highly detailed industrial enclosure using:

- Metal framing.
- Reinforced glass.
- Transparent panels.
- Internal supports.
- Precise joints.
- Execution platform.
- Light guides.
- Data pathways.
- Controlled signal indicators.

The model should look engineered and physically plausible.

Do not produce a generic floating cube.

Use actual geometry, believable thickness and correct perspective.

## 11.2 Camera

Preserve the original camera specification.

- Perspective camera.
- FOV: 26°.
- Distance: 3.05.
- Position: `(0, 0.34 × distance, distance)`.
- Look at: `(0, -0.03, 0)`.

For aspect ratio below 0.75:

- Distance: 3.45.

Mobile:

- Distance: 3.0.
- Landscape: 2.75.

The virtual camera remains fixed.

Scroll transforms the model, not the camera.

## 11.3 Scroll keyframes

Use the original progress coordinates.

| P   | Y rotation | X tilt | Y position | Scale |
| --- | ---------- | ------ | ---------- | ----- |
| 0   | -0.78      | 0.16   | 0          | 0.94  |
| 1   | -0.55      | 0.20   | 0          | 1.00  |
| 2   | +0.38      | 0.12   | 0          | 1.00  |
| 3   | -0.22      | 0.42   | -0.02      | 1.00  |
| 4.6 | -1.05      | 0.18   | +0.20      | 0.96  |

Use smoothstep interpolation between keyframes.

Preserve these semantic events:

- P0: task payload appears before entering the execution environment.
- P1: policy and environment boundaries become established.
- P2: execution state becomes visible.
- P3: verification activity and evidence converge.
- P4.6: the system resolves towards its final state as the stage moves away.

## 11.4 Damping and idle movement

Use:

`k = 1 - (1 - 0.085)^(dt / 16.7)`

For task and evidence payload objects, use 1.3× the damping responsiveness.

Idle float:

- Y: `0.012 * sin(1.4t)`.
- rotZ: `0.012 * sin(0.9t)`.

Keep this subtle.

## 11.5 Task payload

Replace the floppy animation with a meaningful execution payload.

The object begins above a defined entry slot.

- Slight hovering and tilt.
- Small sine-wave bob.
- Slides backward along Z into the slot.
- Insertion begins at P0.55.
- Reaches 50% at P1.
- Completes at P1.6.
- Disappears once fully inserted.

It should represent a task/run definition entering the execution environment, not an arbitrary floating token.

## 11.6 Evidence payload

Replace the coin with a small, engineered evidence-record module.

- Begins approximately 0.30 above the receiving slot.
- Drops between P2.35 and P3.
- Height follows progress squared.
- Spins through 6 radians down to zero.
- Disappears after insertion.

It should represent captured execution evidence becoming part of the verification record.

Do not turn it into an arcade coin.

## 11.7 Screen / telemetry rendering

Build an internal status display using CanvasTexture.

Preserve:

- 640 × 400 logical resolution.
- Approximately 24 redraws per second.
- Scanlines at 30 px/s.
- An orange point light at `0.45 + 0.1 * sin(7t)`.
- 10 glitch bars on mode change.
- Glitch strength decays by multiplication with 0.9 per frame.

Content states:

1. Environment ready.
2. Policy loaded.
3. Execution active.
4. Evidence collection.
5. Verification.
6. Decision.

Use precise text and visual signals.

Do not use meaningless decorative telemetry.

Pause the rendering loop when the stage is outside the viewport.

---

# 12. FOUR-AGENT EXPERIENCE

Preserve the four specialized Workflo agents.

## Analyst

Defines task intent, dependencies, acceptance criteria and expected outcomes.

## Explorer

Inspects environments and performs permitted work.

## Judge

Evaluates actual results against requirements and evidence.

## Reporter

Assembles findings, decisions and execution receipts.

The four-agent experience should be a coordinated story.

Use a single illustrative example across all four.

The user should see the transition from task definition to execution, verification and final evidence.

The experience must distinguish actual verification from agent-generated claims.

Do not create cartoon characters, floating bot heads or random avatar animations.

---

# 13. MARQUEE AND EVIDENCE CAROUSEL

Repurpose the original credits experience as an execution/evidence showcase.

Do not include meaningless credits posters.

## 13.1 Marquee

Use a duplicated content strip.

- Infinite linear movement.
- Plays only in view.
- Direction reverses when scroll direction changes.
- Scroll-scrubbed position from +10vw to -10vw.
- Scrub: 0.

Suitable content:

`CONNECT / DEFINE / EXECUTE / OBSERVE / VERIFY / DECIDE / PROVE`

## 13.2 Carousel

Present meaningful execution examples, product stages and illustrative evidence artifacts.

Preserve original behaviour:

- Initial index: 1.
- Friction: 0.25.
- Selected attraction: 0.015.
- Centre card: full size and flat.
- Side cards: scale from 1 down to 0.5.
- Side cards: rotate from 0° to ±45°.
- Perspective width: viewport width.
- Side metadata hidden.
- Selected metadata fades in over 0.4 seconds.

## 13.3 Wheel and drag

- Wheel advances one card per 0.5 seconds.
- Queue one additional step if the wheel moves mid-transition.
- At either end, wheel events pass through to the page.
- Clicking side cards selects them.
- Cursor says `DRAG`.
- Cursor follows drag movement with speed factor 0.75.

Do not trap normal page scrolling.

If Flickity is incompatible with the project or accessibility requirements, implement an equivalent custom carousel.

---

# 14. TEXT, CURSOR AND MENU MOTION

## 14.1 Binary decode

Preserve the original character decoding behaviour.

- Characters settle individually.
- Binary flicker.
- Normal duration: 0.2 seconds per character.
- Fast duration: 0.15 seconds.
- Fast stagger: 0.015.
- Headline stagger: 0.075.
- Menu/logo stagger: 0.04.
- Button stagger: 0.03.
- Small copy stagger: 0.0125.

A custom decoder is acceptable if licensed GSAP ScrambleTextPlugin is unavailable.

Do not use excessive random character sequences.

## 14.2 Hover

Links can redecode on hover.

- 20 ms stagger per character.
- No layout movement.
- No delayed click.
- No loss of keyboard accessibility.

## 14.3 Cursor

- Lerp factor: 0.15 per frame, normalized through delta time.
- Scale from 0.6 to 1.
- Cubic-bezier `(.2,.9,.25,1.2)`.
- Text scramble duration: 0.8 seconds.
- Hide on touch devices and below 991px.
- Keep native cursor visible.

## 14.4 Menu

Open on hover or click.

- Row characters first transition to zero opacity.
- Decode begins after 400 ms.
- Stagger: 20 ms.

Support Enter, Space, Escape, touch and visible focus indicators.

---

# 15. MOBILE MOTION

Breakpoint: 990px.

Do not simply scale the desktop layout down.

## 15.1 Mobile composition

- Execution chamber occupies the top half where practical.
- Text and panels use the lower visual area.
- A dark track rises from below.
- About text blurs away.
- Panels transition horizontally.
- One panel per viewport of scroll.

## 15.2 Position equation

Preserve:

`position = seg + smoothstep(clamp((f - 0.18) / 0.64))`

Use damping:

`1 - 0.88^(dt / 16.7)`

Do not overload mobile hardware with unnecessary full-resolution WebGL effects.

Adapt camera distance, texture resolution and pixel ratio.

Preserve smooth movement and readable content.

---

# 16. 4K AND ULTRA-HD MEDIA ENGINEERING

The website must be designed for 3840 × 2160 UHD displays while remaining performant on ordinary laptops and mobile devices.

## 16.1 Video

Hero source target:

- 3840 × 2160 UHD.
- 16:9.
- 25–30 fps.
- No audio.
- H.264 fallback.
- AV1 where supported.
- HEVC where appropriate.
- Separate 1920 × 1080 delivery.

The idle video, dive video and reverse video must have matching camera and lighting continuity.

Do not use a video that has a noticeably different first frame.

## 16.2 Still images

Use:

- 4K source images where genuinely available.
- AVIF/WebP delivery.
- Responsive `srcset`.
- Correct `sizes`.
- `object-fit: cover`.
- Natural image proportions.
- Blur-up placeholders.
- Lazy loading below the fold.

Do not upscale existing low-resolution assets and describe them as native 4K sources.

Native 4K detail matters where an image fills a large 4K screen.

Do not load 4K images for small mobile viewports.

## 16.3 Vector assets

Use SVG for:

- Logo.
- Interface icons.
- Diagrams.
- Lines.
- Geometric indicators.
- Technical symbols.

Do not rasterize simple graphics unnecessarily.

Use crisp rendering only for pixel art. Photographs must use normal image interpolation.

## 16.4 WebGL

- Pixel ratio: `Math.min(devicePixelRatio, 2)`.
- sRGB output.
- ACES Filmic tone mapping where appropriate.
- Efficient geometry and materials.
- Restrained post-processing.
- Proper disposal of GPU resources.

## 16.5 Fonts

- Use licensed fonts.
- Prefer self-hosted WOFF2.
- Preload only critical fonts.
- Avoid font-loading layout shifts.
- Use `font-display` appropriately.
- Preserve text readability and antialiasing.

## 16.6 4K layout

Support:

- 1440p.
- 4K UHD.
- Large high-density displays.

Use fluid sizing with `clamp()`, `rem` and container queries.

Cap text widths.

Do not allow content to become excessively wide on 4K.

The 4K resolution target applies to source media, visual fidelity and appropriate rendering quality. It does not mean every device must download 4K assets.

---

# 17. SMOOTH SCROLL ARCHITECTURE

Use Lenis integrated with GSAP ticker.

Target Lenis duration: 1 second.

Core integration:

- `lenis.raf(time * 1000)`.
- `gsap.ticker.lagSmoothing(0)`.
- `lenis.on("scroll", ScrollTrigger.update)`.
- `history.scrollRestoration = "manual"`.

Use one consistent scroll architecture.

The implementation must support:

- Locked intro scroll.
- Normal page scroll.
- Scrubbed timelines.
- Anchor movement.
- Upward return-to-hero.
- Backward scrolling.
- Section re-entry.
- Route navigation.
- Browser history.
- Mobile gestures.

Important safeguards:

1. No duplicate Lenis instances.
2. No duplicate ScrollTrigger timelines.
3. No duplicate event listeners.
4. No conflicting transform animations.
5. Clean up animations on component unmount.
6. Refresh ScrollTrigger after significant layout changes.
7. Handle resize and orientation changes.
8. Prevent scroll-position jumps when images load.
9. Preserve user control.
10. Avoid capturing wheel events unnecessarily.

Animate transforms and opacity wherever possible.

Use `will-change` selectively, not globally.

---

## Earlier implementation notes and exceptions

The current build omits the blocking loader, boot labels and idle movie. It uses the exterior still and motion layer described above. The software renderer now allows 960 px. Historical cut timings below refer to the encoded media.

* The three AV1 streams and H.264 fallbacks use the same 24 fps source. Idle is a 10 s retimed forward and reverse of the first 48 frames. The dive starts at frame 48, within the wide hold, and plays through 143 in 6.167 s. With only one wide take the cut can differ in mist and light. A 450 ms dissolve masks the handoff. The return includes a one-second head handle, then 5.167 s at 1.4×. The stop point is the real exterior close-up with an overlaid run explanation. The interactive chamber enters on first scroll. No separate interior dolly, HDR, HEVC, 1080p or UHD source was supplied. VP9 fallback idle is 896 × 504 at 18 fps. Rebuild the video cuts with qa/encode.sh and the original file.
* Wheel, touch, keyboard and the logo support repeat visits. Home at scroll zero and the logo request an immediate return. Continuous wheel, arrow or touch intent needs 700 ms. Escape skips the film. The auto transition does not interrupt an open menu. The mechanical text cue is hidden on compact screens for reading space. The loading counter represents choreography only.
* On screens at most 610px tall the sticky track changes to a reading stack so text remains accessible. Under reduced motion the intro is a still and all agents remain available without animation. Story copy and photos remain in the DOM if WebGL2 is unavailable. A missing decoder uses the poster and timed exit.
* The canvas pixel ratio is bounded by device pixel ratio, 2 on desktop or 1.25 compact and a drawing-buffer budget. SwiftShader and llvmpipe use direct lights, at most 560px and a 60ms minimum draw interval instead of the room environment. The fixed camera uses the upright mobile distance on the animated compact track. Landscape phones typically meet the short-screen reading rule. The 640×400 logical telemetry is updated at most 24 times a second, subject to active frame cadence. Motion is paused offstage. Full-rate GPU performance still requires real hardware.
* The four panel stops use 1, 2, 3 and 4 viewport heights. Model progress is the 0–4.6 interval after the opening, with a 0.6 viewport desktop exit. The compact track ends on the last panel without the extra exit travel. The two-state plates are offset from the horizontal hand-off to keep their labels readable. Decoding is limited to designated headers and controls and does not rerun when scrolling back.
* Proof browsing uses native pointer capture and button and keyboard equivalents instead of Flickity. High-contrast focus outlines are intentional. Transition physics use 60Hz-equivalent steps with a four-step catch-up limit.
