import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import type Lenis from "lenis";
import { Arrow } from "./Brand";
import { decode } from "./decode";

type Props = { engine: () => Lenis | null; reduced: boolean; onStage: (value: boolean) => void };
function Track({ name }: { name: string }) {
  return (
    <video
      className={name}
      playsInline
      muted
      preload={name === "return" ? "none" : "auto"}
      poster={name === "return" ? "/media/inside.webp" : "/media/entry.webp"}
      loop={name === "idle"}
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
  const start = useRef(() => {});
  useLayoutEffect(() => {
    const hero = root.current!;
    const $ = <T extends HTMLElement = HTMLElement>(s: string) => hero.querySelector<T>(s)!;
    const idle = $<HTMLVideoElement>(".idle"),
      dive = $<HTMLVideoElement>(".dive"),
      back = $<HTMLVideoElement>(".return");
    const stage = document.querySelector<HTMLElement>(".story")!;
    const about = stage.querySelector<HTMLElement>(".opening")!;
    const intro = $(".intro"),
      lines = hero.querySelectorAll(".claim"),
      details = hero.querySelectorAll(".details");
    const cursor = document.querySelector<HTMLElement>(".pointer-note")!;
    const frameIdle = () =>
      gsap.set($(".film-wrap"), {
        xPercent: innerWidth > 990 ? 17 : 0,
        scale: innerWidth > 990 ? 1.35 : 1,
      });
    const signal = new AbortController();
    const anim = new Set<gsap.core.Animation>();
    const track = <T extends gsap.core.Animation>(a: T) => {
      anim.add(a);
      return a;
    };
    const timeline = () => track(gsap.timeline());
    let mode = "",
      touch = 0,
      upAt = 0,
      lastUp = 0;
    let auto: gsap.core.Tween | undefined,
      view: IntersectionObserver | undefined,
      seq: gsap.core.Timeline | undefined;
    const set = (name: string) => {
      mode = name;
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
      auto?.kill();
      seq?.kill();
      [idle, dive, back].forEach((v) => v?.pause());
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
      seq?.progress(1);
      auto?.kill();
      set("dive");
      cursor.classList.remove("on");
      dive.currentTime = 0;
      play(dive);
      seq = timeline()
        .fromTo(dive, { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "sine.inOut" }, 0)
        .to(".film-wrap", { xPercent: 0, scale: 1, duration: 5.9, ease: "power2.inOut" }, 0)
        .to(".shade", { opacity: 0, duration: 1.8, ease: "sine.inOut" }, 0.35)
        .to(lines, { xPercent: (i) => (i === 0 ? -100 : 100), duration: 1.5, ease: "power4.in" }, 0)
        .to(details, { opacity: 0, duration: 1.5, ease: "power4.in" }, 0)
        .call(
          () => {
            idle.pause();
            idle.style.opacity = "0";
            intro.inert = true;
          },
          [],
          1.05,
        )
        .call(reveal, [], 5.16)
        .to(about, { opacity: 1, duration: 0.55 }, 5.16)
        .to(hero, { opacity: 0, duration: 2, ease: "none" }, 5.66)
        .call(ready, [], 7.66);
    }
    function returnHome() {
      if (mode !== "story" || reduced) return;
      reset();
      set("return");
      onStage(false);
      engine()?.scrollTo(0, { immediate: true, force: true });
      engine()?.stop();
      window.scrollTo(0, 0);
      hero.hidden = false;
      hero.inert = false;
      intro.inert = true;
      gsap.set([hero, idle, dive, ...hero.querySelectorAll(".details,.shade")], { opacity: 0 });
      gsap.set(lines, { xPercent: (i) => (i === 0 ? -100 : 100) });
      gsap.set(".film-wrap", { xPercent: 0, scale: 1 });
      gsap.set(back, { opacity: 1 });
      back.currentTime = 1;
      back.playbackRate = 1.4;
      play(back);
      seq = timeline()
        .to(hero, { opacity: 1, duration: 0.5 }, 0)
        .to(
          ".film-wrap",
          {
            xPercent: () => (innerWidth > 990 ? 17 : 0),
            scale: () => (innerWidth > 990 ? 1.35 : 1),
            duration: 3.7,
            ease: "power2.inOut",
          },
          0,
        )
        .to(".shade", { opacity: 1, duration: 1.6, ease: "sine.inOut" }, 2)
        .call(
          () => {
            idle.currentTime = 0;
            play(idle);
            idle.style.opacity = "1";
          },
          [],
          3.15,
        )
        .to(lines, { xPercent: 0, duration: 1.5, ease: "power4.out" }, 3.15)
        .to(details, { opacity: 1, duration: 0.6 }, 3.15)
        .to(back, { opacity: 0, duration: 0.45 }, 3.25)
        .call(
          () => {
            back.pause();
            set("idle");
            intro.inert = false;
            gsap.set(about, { opacity: 0 });
          },
          [],
          3.7,
        );
    }
    function intent(down: boolean) {
      if (down) {
        upAt = 0;
        if (mode === "idle") {
          enter();
        } else if (
          mode === "dive" &&
          (dive.currentTime > 3.2 || (!dive.readyState && (seq?.time() ?? 0) > 3.2))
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
        if (e.deltaY && !e.ctrlKey) intent(e.deltaY > 0);
      },
      opts,
    );
    window.addEventListener(
      "touchstart",
      (e) => {
        touch = e.touches[0].clientY;
      },
      opts,
    );
    window.addEventListener(
      "touchmove",
      (e) => {
        const y = e.touches[0].clientY;
        if (Math.abs(y - touch) > 12) {
          intent(y < touch);
          touch = y;
        }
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
          if (mode !== "story") e.preventDefault();
          intent(true);
        }
      },
      { signal: signal.signal },
    );
    window.addEventListener(
      "wf-home",
      () => {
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
        const v = mode === "idle" ? idle : mode === "dive" ? dive : mode === "return" ? back : null;
        if (v) document.hidden ? v.pause() : play(v);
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
    start.current = enter;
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
      play(idle);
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
      auto = track(gsap.delayedCall(7.3, enter));
    }
    return () => {
      view?.disconnect();
      signal.abort();
      reset();
      anim.forEach((a) => a.kill());
      engine()?.start();
      gsap.set(about, { clearProps: "opacity" });
      gsap.set([hero, ...lines, ...details, $(".shade")], { clearProps: "opacity,transform" });
      hero.hidden = false;
      hero.inert = false;
    };
  }, [reduced, engine, onStage]);
  return (
    <section ref={root} className={"cinema" + (reduced ? " still" : "")} onClick={() => start.current()}>
      <div className="film-wrap">
        {reduced ? (
          <img alt="" src="/media/entry.webp" />
        ) : (
          <>
            <Track name="idle" />
            <Track name="dive" />
            <Track name="return" />
          </>
        )}
      </div>
      <div className="shade" />
      <div className="intro">
        <div className="intro-core">
          <h1 aria-label="Execution with proof">
            <span className="claim">Execution</span> <span className="claim">with proof</span>
          </h1>
          <p className="details">
            Workflo coordinates AI agents, checks their work against your rules and shows the evidence
            behind each decision.
          </p>
          <button
            className="action details"
            onClick={(e) => {
              e.stopPropagation();
              start.current();
            }}
          >
            Enter Workflo <Arrow angle={reduced ? 90 : 0} />
          </button>
        </div>
      </div>
    </section>
  );
}
