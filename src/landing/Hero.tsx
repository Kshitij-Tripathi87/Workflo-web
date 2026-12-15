import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import type Lenis from "lenis";
import { Arrow } from "./Brand";
import { decode } from "./decode";
import { Link } from "../lib/router";
import { gesture, wheelPixels } from "./pacing";
import { optics } from "./optics";
import { plateSrcSet } from "../scene/plates";

type Props = { engine: () => Lenis | null; reduced: boolean; onStage: (value: boolean) => void };
function Track({ name }: { name: string }) {
  return (
    <video
      className={name}
      playsInline
      muted
      preload={name === "return" ? "none" : "auto"}
      poster={name === "return" ? "/media/inside.webp" : "/media/entry.webp"}
      aria-hidden="true"
    >
      <source src={"/media/" + name + "-av1.mp4"} type='video/mp4; codecs="av01.0.05M.08"' />
      <source src={"/media/" + name + ".mp4"} type='video/mp4; codecs="avc1.64001f"' />
      <source src={"/media/" + name + ".webm"} type="video/webm" />
    </video>
  );
}
export function Hero({ engine, reduced, onStage }: Props) {
  const root = useRef<HTMLElement>(null);
  const [paused, pause] = useState(false);
  const toggle = useRef(() => {});
  const start = useRef(() => {});
  useLayoutEffect(() => {
    const hero = root.current!;
    const $ = <T extends HTMLElement = HTMLElement>(s: string) => hero.querySelector<T>(s)!;
    const idle = $(".exterior"),
      dive = $<HTMLVideoElement>(".dive"),
      back = $<HTMLVideoElement>(".return");
    const stage = document.querySelector<HTMLElement>(".story")!;
    const about = stage.querySelector<HTMLElement>(".opening")!;
    const intro = $(".intro"),
      lines = hero.querySelectorAll(".claim"),
      details = hero.querySelectorAll(".details");
    const cursor = document.querySelector<HTMLElement>(".pointer-note")!;
    const paint = reduced ? null : optics($<HTMLCanvasElement>(".optics"));
    const travel = { seconds: 0 };
    pause(false);
    let frozen = false,
      ambient = 0;
    const draw = (_: number, dt: number) => {
      if (!paint || document.hidden || (travel.seconds === 0 && frozen && mode === "idle")) return;
      if (!frozen) ambient += Math.min(100, dt) / 1000;
      paint(ambient, travel.seconds);
    };
    const frameIdle = () => {
      travel.seconds = 0;
      paint?.(ambient, 0, true);
    };
    const signal = new AbortController();
    const anim = new Set<gsap.core.Animation>();
    const track = <T extends gsap.core.Animation>(a: T) => {
      anim.add(a);
      return a;
    };
    const timeline = () => track(gsap.timeline());
    let mode = "",
      touch = 0,
      touchX = 0,
      swiped = false,
      upAt = 0,
      lastUp = 0;
    const wheel = gesture();
    let view: IntersectionObserver | undefined, seq: gsap.core.Timeline | undefined;
    const set = (name: string) => {
      mode = name;
      wheel.reset();
      hero.dataset.phase = name;
      anim.forEach((a) => {
        if (a.progress() === 1) anim.delete(a);
      });
    };
    const play = (v: HTMLVideoElement) => {
      v.muted = true;
      void v.play().catch(() => {});
    };
    function reset() {
      seq?.kill();
      gsap.ticker.remove(draw);
      [dive, back].forEach((v) => v?.pause());
      cursor.classList.remove("on");
    }
    function ready() {
      reset();
      set("story");
      hero.hidden = true;
      hero.inert = true;
      if (back && back.preload === "none") back.preload = "metadata";
      gsap.set(about, { opacity: 1 });
      engine()?.start();
      onStage(true);
      history.replaceState({ ...history.state, seen: true }, "");
      upAt = lastUp = 0;
    }
    function reveal() {
      about.querySelectorAll<HTMLElement>("[data-about]").forEach((el) => {
        const a = decode(el);
        if (a) track(a);
      });
    }
    function jump(fast = false) {
      if (!["idle", "dive", "return"].includes(mode)) return;
      if (mode === "idle") seq?.progress(1);
      reset();
      set("skip");
      hero.inert = true;
      if (fast) reveal();
      seq = timeline()
        .to(hero, { opacity: 0, duration: fast ? 0.8 : 1, ease: fast ? "power2.inOut" : "power4.inOut" })
        .to(
          about,
          { opacity: 1, duration: fast ? 0.8 : 1, ease: fast ? "power2.inOut" : "power4.inOut" },
          0,
        )
        .call(ready);
    }
    function enter() {
      if (mode !== "idle" || document.querySelector(".menu-rows")) return;
      gsap.ticker.add(draw);
      seq?.progress(1);
      set("dive");
      cursor.classList.remove("on");
      dive.currentTime = 0;
      // Let the title clear before the passage opens. Preserve the film's frame cadence.
      seq = timeline()
        .call(() => play(dive), [], 1)
        .fromTo(dive, { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "sine.inOut" }, 0)
        // The projection already eases the camera. A linear clock avoids double acceleration.
        .to(travel, { seconds: 6.16, duration: 7.45, ease: "none" }, 0.85)
        .to(idle, { opacity: 0, duration: 1, ease: "sine.inOut" }, 1.55)
        .to(".shade", { opacity: 0, duration: 2.4, ease: "sine.inOut" }, 0.55)
        .to(lines, { xPercent: (i) => (i === 0 ? -100 : 100), duration: 2.25, ease: "power3.in" }, 0)
        .to(details, { opacity: 0, duration: 1.45, ease: "power2.in" }, 0)
        .to(lines, { opacity: 0, duration: 0.8, ease: "sine.inOut" }, 1.04)
        .call(
          () => {
            intro.inert = true;
          },
          [],
          1.05,
        )
        .call(reveal, [], 6.3)
        .to(about, { opacity: 1, duration: 0.95 }, 6.3)
        .to(hero, { opacity: 0, duration: 2.35, ease: "sine.inOut" }, 6.65)
        .call(ready, [], 9);
    }
    function returnHome() {
      if (mode !== "story" || reduced) return;
      reset();
      set("return");
      travel.seconds = 6.16;
      gsap.ticker.add(draw);
      onStage(false);
      engine()?.scrollTo(0, { immediate: true, force: true });
      engine()?.stop();
      window.scrollTo(0, 0);
      hero.hidden = false;
      hero.inert = false;
      intro.inert = true;
      gsap.set([hero, idle, dive, ...hero.querySelectorAll(".details,.shade")], { opacity: 0 });
      gsap.set(lines, { opacity: 1, xPercent: (i) => (i === 0 ? -100 : 100) });
      gsap.set(".film-wrap", { xPercent: 0, scale: 1 });
      gsap.set(back, { opacity: 1 });
      back.currentTime = 1;
      back.playbackRate = 1;
      play(back);
      seq = timeline()
        .to(hero, { opacity: 1, duration: 0.5 }, 0)
        .to(travel, { seconds: 0, duration: 5.17, ease: "none" }, 0)
        .to(idle, { opacity: 1, duration: 0.95, ease: "sine.inOut" }, 3.45)
        .to(".shade", { opacity: 1, duration: 1.9, ease: "sine.inOut" }, 3.08)
        .to(lines, { xPercent: 0, duration: 1.65, ease: "power3.out" }, 4.25)
        .to(details, { opacity: 1, duration: 0.86 }, 4.28)
        .to(back, { opacity: 0, duration: 0.65 }, 4.52)
        .call(
          () => {
            back.pause();
            frameIdle();
            if (frozen) gsap.ticker.remove(draw);
            set("idle");
            intro.inert = false;
            gsap.set(about, { opacity: 0 });
          },
          [],
          5.17,
        );
    }
    function intent(down: boolean) {
      if (down) {
        upAt = 0;
        if (mode === "idle") {
          enter();
        } else if (
          mode === "dive" &&
          (dive.currentTime > 3.2 || (!dive.readyState && (seq?.time() ?? 0) > 4.2))
        )
          jump(true);
        return;
      }
      if (mode !== "story" || scrollY > 1 || reduced) {
        upAt = 0;
        return;
      }
      const now = performance.now();
      if (!upAt || now - lastUp > 700) upAt = now;
      lastUp = now;
      if (now - upAt >= 700) returnHome();
    }
    const opts = { signal: signal.signal, passive: true };
    window.addEventListener(
      "wheel",
      (e) => {
        if (e.ctrlKey || e.shiftKey || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
        const dy = wheelPixels(e);
        if (mode === "story") {
          if (Math.abs(dy) >= 4) intent(dy > 0);
          return;
        }
        if (wheel.push(dy, mode === "dive" ? 240 : 140, performance.now())) intent(dy > 0);
      },
      opts,
    );
    window.addEventListener(
      "touchstart",
      (e) => {
        swiped = e.touches.length !== 1;
        touchX = e.touches[0].clientX;
        touch = e.touches[0].clientY;
      },
      opts,
    );
    window.addEventListener(
      "touchmove",
      (e) => {
        if (swiped || e.touches.length !== 1) return;
        const { clientX, clientY } = e.touches[0];
        const distance = touch - clientY;
        if (Math.abs(distance) <= Math.abs(touchX - clientX)) return;
        if (mode === "story") {
          if (Math.abs(distance) < 12) return;
          touch = clientY;
        } else {
          if (Math.abs(distance) < (mode === "dive" ? 120 : 80)) return;
          swiped = true;
        }
        intent(distance > 0);
      },
      opts,
    );
    window.addEventListener(
      "keydown",
      (e) => {
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
        if (e.key === "Escape" && mode !== "story" && !document.querySelector(".menu-rows")) jump();
        if ((e.target as Element)?.closest("input,textarea,select")) return;
        if (["Enter", " "].includes(e.key) && (e.target as Element)?.closest("a,button")) return;
        if (["ArrowUp", "PageUp", "Home"].includes(e.key)) {
          if (e.key === "Home" && scrollY === 0) returnHome();
          else intent(false);
        } else if ([" ", "Enter", "ArrowDown", "PageDown"].includes(e.key)) {
          if (mode !== "story") {
            e.preventDefault();
            if (e.repeat) return;
          }
          intent(true);
        }
      },
      { signal: signal.signal },
    );
    window.addEventListener(
      "wf-home",
      () => {
        if (mode === "dive") {
          jump();
          return;
        }
        if (mode === "story") {
          if (reduced) window.scrollTo(0, 0);
          else returnHome();
        }
      },
      { signal: signal.signal },
    );
    document.addEventListener(
      "visibilitychange",
      () => {
        if (reduced) return;
        const v = mode === "dive" ? dive : mode === "return" ? back : null;
        if (!v) return;
        if (document.hidden) {
          seq?.pause();
          v.pause();
        } else {
          seq?.resume();
          if (!v.ended && (v === back || (seq?.time() ?? 0) >= 1)) play(v);
        }
      },
      opts,
    );
    window.addEventListener(
      "resize",
      () => {
        if (!reduced && mode === "idle") frameIdle();
      },
      opts,
    );
    toggle.current = () => {
      frozen = !frozen;
      pause(frozen);
      if (frozen) {
        gsap.ticker.remove(draw);
      } else {
        gsap.ticker.add(draw);
      }
    };
    start.current = () => (mode === "dive" ? jump() : enter());
    if (reduced) {
      intro.inert = false;
      gsap.set([$(".film-wrap"), ...lines, ...details, $(".shade")], { clearProps: "all" });
      set("story");
      hero.inert = false;
      hero.hidden = false;
      // A hero ending exactly at the viewport edge still counts as intersecting.
      view = new IntersectionObserver(([entry]) => onStage(entry.intersectionRatio < 0.01), {
        threshold: 0.01,
      });
      view.observe(hero);
      start.current = () => stage.scrollIntoView();
    } else if (history.state?.seen || location.hash) {
      ready();
    } else {
      set("idle");
      onStage(false);
      hero.hidden = false;
      hero.inert = false;
      intro.inert = false;
      engine()?.stop();
      gsap.set([idle, dive, back], { clearProps: "opacity" });
      frameIdle();
      gsap.set(about, { opacity: 0 });
      gsap.ticker.add(draw);
      seq = timeline().fromTo(
        [...lines, ...details],
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.075,
          ease: "power3.out",
          clearProps: "opacity,transform",
        },
      );
    }
    return () => {
      view?.disconnect();
      gsap.killTweensOf(travel);
      signal.abort();
      reset();
      anim.forEach((a) => a.kill());
      engine()?.start();
      gsap.set(about, { clearProps: "opacity" });
      gsap.set([hero, idle, ...lines, ...details, $(".shade")], { clearProps: "opacity,transform" });
      hero.hidden = false;
      hero.inert = false;
    };
  }, [reduced, engine, onStage]);
  return (
    <section ref={root} className={"cinema" + (reduced ? " still" : "")} onClick={() => start.current()}>
      <div className="film-wrap">
        {!reduced && (
          <>
            <Track name="dive" />
            <Track name="return" />
          </>
        )}
        <picture className="exterior">
          <source media="(max-width: 990px)" srcSet="/images/plate-execute.webp" />
          <img
            alt=""
            fetchPriority="high"
            src="/images/plate-execute.webp"
            srcSet={plateSrcSet("/images/plate-execute.webp")}
            sizes="(max-aspect-ratio: 16/9) 178vh, 100vw"
          />
        </picture>
        {!reduced && <canvas className="optics" aria-hidden="true" />}
      </div>
      <div className="shade" />
      <div className="intro">
        <div className="intro-core">
          <div className="kicker mono details">Execution assurance for intelligent systems</div>
          <h1 aria-label="Your agents can execute. Can you prove the outcome?">
            <span className="claim">
              Your agents <br />
              can execute.
            </span>{" "}
            <span className="claim">
              Can you prove <br />
              the outcome?
            </span>
          </h1>
          <p className="details">
            Workflo lets you define what AI agents can do, verify what changed and keep the evidence behind
            each decision.
          </p>
          <div className="hero-links details" onClick={(e) => e.stopPropagation()}>
            <Link to="/early-access" className="action">
              Request early access <Arrow angle={-45} />
            </Link>
            <button className="film-action" onClick={() => start.current()}>
              <svg width="25" height="25" viewBox="0 0 26 26" aria-hidden="true">
                <circle cx="13" cy="13" r="12" stroke="currentColor" fill="none" />
                <path d="M11 8.5l7 4.5-7 4.5z" fill="currentColor" />
              </svg>
              Explore how it works
            </button>
          </div>
        </div>
      </div>
      {!reduced && (
        <button
          className="motion-control"
          aria-pressed={paused}
          aria-label={paused ? "Resume motion" : "Pause motion"}
          onClick={(e) => {
            e.stopPropagation();
            toggle.current();
          }}
        >
          <svg viewBox="0 0 20 20" width="16" height="16" fill="currentColor" aria-hidden="true">
            <path d={paused ? "M5 3L17 10L5 17Z" : "M5 3H8V17H5ZM12 3H15V17H12Z"} />
          </svg>
        </button>
      )}
      {!reduced && (
        <button
          className="skip-shot"
          onClick={(e) => {
            e.stopPropagation();
            start.current();
          }}
        >
          Skip intro <Arrow angle={90} />
        </button>
      )}
    </section>
  );
}
