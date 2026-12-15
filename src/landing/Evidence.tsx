import { useLayoutEffect, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
import { Arrow } from "./Brand";
import { records } from "../content/run";
import { RecordRows } from "./Story";
const strip = "Connect / Define / Prepare / Execute / Observe / Verify / Decide / Prove / ";
export function Evidence({ reduced }: { reduced: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const [index, set] = useState(1);
  const select = useRef((n: number) => {
    void n;
  });
  useLayoutEffect(() => {
    const el = ref.current!;
    const row = el.querySelector<HTMLElement>(".filmstrip")!;
    const items = Array.from(row.querySelectorAll<HTMLElement>("article"));
    const banner = el.querySelector<HTMLElement>(".marquee")!;
    let x = 1,
      goal = 1,
      v = 0,
      drag = false,
      down = 0,
      start = 0,
      last = 0,
      queued = 0,
      timer = 0;
    function paint() {
      const step = items[0].offsetWidth * 0.95;
      items.forEach((card, i) => {
        const d = i - x,
          abs = Math.min(Math.abs(d), 1);
        card.style.transform =
          "translateX(" +
          d * step +
          "px) rotateY(" +
          -45 * Math.sign(d) * abs +
          "deg) scale(" +
          (1 - 0.5 * abs) +
          ")";
        card.style.zIndex = String(10 - Math.round(Math.abs(d) * 2));
      });
    }
    function tick(_: number, dt: number) {
      for (let i = 0; i < Math.min(4, Math.round(dt / 16.67) || 1); i++) {
        v += (goal - x) * 0.015;
        x += v;
        v *= 0.75;
      }
      if (Math.abs(x - goal) < 0.001 && Math.abs(v) < 0.001) {
        x = goal;
        v = 0;
        gsap.ticker.remove(tick);
      }
      paint();
    }
    function move(n: number) {
      goal = Math.max(0, Math.min(items.length - 1, n));
      set(goal);
      if (reduced) {
        x = goal;
        paint();
      } else gsap.ticker.add(tick);
    }
    select.current = move;
    const sig = new AbortController(),
      options = { signal: sig.signal };
    row.addEventListener(
      "pointerdown",
      (e) => {
        if (e.button !== 0) return;
        drag = true;
        down = e.clientX;
        start = x;
        v = 0;
        gsap.ticker.remove(tick);
        row.setPointerCapture(e.pointerId);
      },
      options,
    );
    row.addEventListener(
      "pointermove",
      (e) => {
        if (!drag) return;
        x = Math.max(0, Math.min(items.length - 1, start + (down - e.clientX) / items[0].offsetWidth));
        paint();
      },
      options,
    );
    row.addEventListener(
      "pointerup",
      (e) => {
        if (!drag) return;
        drag = false;
        const card = document.elementFromPoint(e.clientX, e.clientY)?.closest("article");
        move(
          Math.abs(e.clientX - down) > 30
            ? goal + Math.sign(down - e.clientX)
            : card
              ? items.indexOf(card)
              : goal,
        );
      },
      options,
    );
    row.addEventListener(
      "pointercancel",
      () => {
        drag = false;
        move(goal);
      },
      options,
    );
    function advance(dir: number) {
      last = performance.now();
      move(goal + dir);
      queued = 0;
      timer = window.setTimeout(() => {
        if (queued) advance(queued);
      }, 500);
    }
    row.addEventListener(
      "wheel",
      (e) => {
        if (e.ctrlKey || drag) return;
        const d = Math.sign(Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY);
        if (goal + d < 0 || goal + d >= items.length || !d) return;
        e.preventDefault();
        e.stopPropagation();
        if (performance.now() - last < 500) {
          queued = d;
          return;
        }
        clearTimeout(timer);
        advance(d);
      },
      { ...options, passive: false },
    );
    const tween = reduced
      ? null
      : gsap.to(banner.firstElementChild, {
          xPercent: -50,
          duration: 38,
          ease: "none",
          repeat: -1,
          paused: true,
          onReverseComplete(this: gsap.core.Tween) {
            this.totalTime(this.duration() * 100);
          },
        });
    const trig = reduced
      ? null
      : ScrollTrigger.create({
          trigger: banner,
          start: "top bottom",
          end: "bottom top",
          scrub: 0,
          onToggle: (t) => tween?.paused(!t.isActive),
          onUpdate: (t) => {
            banner.style.transform = "translateX(" + (10 - 20 * t.progress) + "vw)";
            tween?.timeScale(t.direction);
          },
        });
    const resize = new ResizeObserver(paint);
    resize.observe(row);
    paint();
    return () => {
      clearTimeout(timer);
      resize.disconnect();
      tween?.kill();
      trig?.kill();
      gsap.ticker.remove(tick);
      sig.abort();
    };
  }, [reduced]);
  return (
    <section
      className="evidence"
      ref={ref}
      aria-label="Illustrative evidence carousel"
      aria-roledescription="carousel"
    >
      <div className="marquee" aria-hidden="true">
        <div>
          <span>{strip}</span>
          <span>{strip}</span>
        </div>
      </div>
      <div className="ev-head">
        <h2>Inspect the evidence.</h2>
        <div className="arrows">
          {[-1, 1].map((d) => (
            <button
              key={d}
              aria-label={d < 0 ? "Previous record" : "Next record"}
              disabled={!records[index + d]}
              onClick={() => select.current(index + d)}
            >
              <Arrow angle={d < 0 ? 180 : 0} />
            </button>
          ))}
        </div>
      </div>
      <div
        className="filmstrip"
        data-pointer="DRAG"
        role="group"
        tabIndex={0}
        aria-label="Use left and right arrows to browse records"
        onKeyDown={(e) => {
          if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
            e.preventDefault();
            select.current(index + (e.key === "ArrowLeft" ? -1 : 1));
          }
        }}
      >
        {records.map(([title, agent], i) => (
          <article key={title} aria-hidden={index !== i}>
            <div className="mono">WF–042 &nbsp; / &nbsp; {agent}</div>
            <h3>{title}</h3>
            <RecordRows index={i} />
            <small>Illustrative record &nbsp; / &nbsp; 0{i + 1} of 05</small>
          </article>
        ))}
      </div>
      <div className="dots" aria-live="polite">
        <span className="sr-only">{records[index][0]}</span>
        {records.map(([title], i) => (
          <button
            key={title}
            aria-label={title}
            aria-pressed={index === i}
            onClick={() => select.current(i)}
          />
        ))}
      </div>
    </section>
  );
}
