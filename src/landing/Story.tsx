import { useRef, useLayoutEffect, useState, lazy, Suspense } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { agents, steps, records } from "../content/run";
import { plateSrcSet } from "../scene/plates";
import { Arrow } from "./Brand";
import { decode } from "./decode";
import { useMediaQuery } from "../lib/hooks";
import type Lenis from "lenis";
const Chamber = lazy(() => import("./Machine"));
const images = ["build", "box", "hallway", "enclosure", "facility", "verify", "prove"];
const clamp = (x: number) => Math.max(0, Math.min(1, x));
const smooth = (x: number) => x * x * (3 - 2 * x);
export const ease = (x: number) => (x < 0.5 ? 8 * x ** 4 : 1 - Math.pow(-2 * x + 2, 4) / 2);
export function Photo({ index }: { index: number }) {
  const id = images[index];
  const src = index < 5 ? "/media/" + id + ".webp" : "/images/plate-" + id + ".webp";
  const size = index < 3 ? 2048 : 1672;
  return (
    <img
      alt=""
      loading="lazy"
      decoding="async"
      src={src}
      srcSet={index < 5 ? "/media/" + id + "-800.webp 800w, " + src + " " + size + "w" : plateSrcSet(src)}
      sizes="(max-width:990px) 100vw, 55vw"
    />
  );
}
function Sheet({ i }: { i: number }) {
  const [name, label, title, copy] = agents[i];
  return (
    <article className="sheet">
      <div className="mono sheet-label">
        <span>
          0{i + 1} / {label}
        </span>
        <b>{name}</b>
      </div>
      <h3>{title}</h3>
      <p>{copy}</p>
      <dl>
        {steps.slice(i * 2, i * 2 + 2).map(([step, , key, value]) => (
          <div key={step}>
            <dt>{key}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}
export function Story({
  engine,
  reduced,
  visible,
}: {
  engine: () => Lenis | null;
  reduced: boolean;
  visible: boolean;
}) {
  const ref = useRef<HTMLElement>(null),
    progress = useRef(0);
  const compact = useMediaQuery("(max-width:990px)");
  const short = useMediaQuery("(max-height:610px)");
  const stacked = reduced || short;
  const [chapter, setChapter] = useState(0);
  const [panel, setPanel] = useState(-1);
  const [near, setNear] = useState(false);
  const [inFrame, setInFrame] = useState(false);

  const target = useRef(0);
  const seen = useRef(new Set<number>());
  useLayoutEffect(() => {
    const root = ref.current!;
    const io = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting));
    io.observe(root);
    if (stacked) return () => io.disconnect();
    const sheets = Array.from(root.querySelectorAll<HTMLElement>(".sheet"));
    const photos = root.querySelectorAll<HTMLElement>(".scene-photo");
    const opening = root.querySelector<HTMLElement>(".opening-inner")!;
    const stage = root.querySelector<HTMLElement>(".hardware")!;
    let pos = 0,
      goal = 0;
    function render(p: number) {
      const initial = 1 - (1 - clamp(p)) ** 2;
      setInFrame(initial > 0);
      opening.style.opacity = String(1 - clamp(p * 1.6));
      opening.style.filter = "blur(" + 0.5 * clamp(p) + "em)";
      opening.style.transform = "scale(" + (1 - 0.2 * clamp(p)) + ")";
      stage.style.transform = compact
        ? "translateY(" + (1 - initial) * 100 + "%)"
        : "translateX(" + (initial - 1) * 100 + "%)";
      stage.style.opacity = String(initial);
      let current = -1;
      sheets.forEach((s, i) => {
        const f = i === 0 ? initial : compact ? clamp(p - i) : smooth(clamp((p - i - 0.5) / 0.5));
        s.style.transform = compact
          ? "translate3d(" +
            (i === 0 ? 0 : (i + 1 - Math.max(1, p)) * 100) +
            "%," +
            (i === 0 ? 100 * (1 - initial) : 0) +
            "%,0)"
          : i === 0
            ? "translateX(" + 110 * (1 - f) + "%)"
            : "translateY(" + 100 * (1 - f) + "%)";
        if (f > 0.55) current = i;
        if (f > 0.1 && !seen.current.has(i)) {
          seen.current.add(i);
          decode(s.querySelector("h3")!);
        }
      });
      setPanel(current);
      // On phones give the second scene a reading interval before each sheet moves.
      const raw = compact ? target.current : p;
      const ch = compact
        ? Math.min(6, Math.max(0, (Math.floor(raw) - 1) * 2 + clamp((raw % 1) / 0.36)))
        : clamp((p - 1) / 3) * 6;
      const nearest = Math.round(ch);
      photos.forEach((ph, i) => {
        ph.style.opacity = String(
          i < nearest - 1 ? 0 : i === 0 ? 1 : smooth(clamp((ch - i + 0.68) / 0.36)),
        );
      });
      setChapter(nearest);
      progress.current = clamp((raw - 1) / 3.6) * 4.6;
    }
    const update = (_: number, dt: number) => {
      pos += (goal - pos) * (1 - 0.88 ** (dt / 16.7));
      if (Math.abs(goal - pos) < 0.001) {
        pos = goal;
        gsap.ticker.remove(update);
      }
      render(pos);
    };
    const sync = (t: ScrollTrigger) => {
      const p = t.progress * (compact ? 4 : 4.6);
      target.current = p;

      if (compact) {
        const seg = Math.floor(p);
        goal = seg + smooth(clamp((p - seg - 0.18) / 0.64));
        gsap.ticker.add(update);
      } else render(p);
    };
    const trigger = ScrollTrigger.create({
      trigger: root,
      start: "top top",
      end: "bottom bottom",
      scrub: 0,
      onUpdate: sync,
      onRefresh: sync,
    });
    sync(trigger);
    return () => {
      io.disconnect();
      trigger.kill();
      gsap.ticker.remove(update);
      [...sheets, opening, stage, ...photos].forEach((el) => el.removeAttribute("style"));
    };
  }, [compact, stacked]);
  function next() {
    const el = ref.current!;
    const destination =
      el.offsetTop +
      (panel >= 3 ? el.offsetHeight : (panel + 2) * el.querySelector<HTMLElement>(".stage")!.offsetHeight);
    engine()?.scrollTo(destination, { duration: 1, easing: ease });
  }
  return (
    <section
      className={"story" + (stacked ? " stacked" : "")}
      ref={ref}
      aria-label="Illustrative checkout run"
      inert={!visible && !reduced}
    >
      <div className="stage" data-visible={visible && near}>
        <div className="opening">
          <div className="opening-inner">
            <div className="mono">Illustrative run &nbsp; / &nbsp; WF–042</div>
            <h2 data-about="">One order. Two charges.</h2>
            <p>
              A checkout test exits successfully. The customer pays twice. Follow four agents as they check
              what happened.
            </p>
          </div>
        </div>
        {!stacked && (
          <div className="hardware">
            {images.map((id, i) => (
              <div className="scene-photo" key={id}>
                {(visible || i === 0) && <Photo index={i} />}
              </div>
            ))}
            <div className="scan" />
            {visible && (
              <Suspense fallback={null}>
                <Chamber active={near && inFrame} compact={compact} progress={progress} />
              </Suspense>
            )}
            <div className="readout mono">
              <i /> WF–042 &nbsp; / &nbsp; {steps[chapter][0]} {chapter === 6 ? " + Prove" : ""} &nbsp; ·
              &nbsp; 0{chapter + 1} / 07
            </div>
          </div>
        )}
        <div className="sheets">
          {agents.map(([name], i) =>
            stacked ? (
              <div className="static-sheet" key={name}>
                <Photo index={i * 2} />
                <Sheet i={i} />
              </div>
            ) : (
              <Sheet i={i} key={name} />
            ),
          )}
        </div>
        {!stacked && (
          <div className="stage-rail">
            <div aria-hidden="true" className="slashes">
              {agents.map(([name], i) => (
                <i key={name} className={panel >= i ? "lit" : ""} />
              ))}
            </div>
            <button className="mono" onClick={next}>
              {panel === 3 ? "Inspect evidence" : panel < 0 ? "Follow the run" : "Next agent"}{" "}
              <Arrow angle={90} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
export function RecordRows({ index }: { index: number }) {
  return (
    <dl>
      {records[index][2].map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}
