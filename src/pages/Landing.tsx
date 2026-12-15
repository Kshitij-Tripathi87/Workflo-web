import "@fontsource/readex-pro/400.css";
import "../landing/landing.css";
import "../landing/studio.css";
import { Assurance } from "../landing/Assurance";
import { useCallback, useLayoutEffect, useState, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { wheelGain } from "../landing/pacing";
import { useReducedMotion } from "../lib/hooks";
import { Navbar } from "../landing/Navbar";
import { Hero } from "../landing/Hero";
import { Story } from "../landing/Story";
import { Evidence } from "../landing/Evidence";
import { Cursor } from "../landing/Cursor";
import { Footer } from "../landing/Footer";
import { Link } from "../lib/router";
import { Arrow } from "../landing/Brand";
gsap.registerPlugin(ScrollTrigger);
export function Landing() {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const ref = useRef<Lenis | null>(null);
  const engine = useCallback(() => ref.current, []);
  useLayoutEffect(() => {
    const prev = history.scrollRestoration;
    history.scrollRestoration = "manual";
    if (reduced)
      return () => {
        history.scrollRestoration = prev;
      };
    const lenis: Lenis = new Lenis({
      autoRaf: false,
      duration: 1.35,
      easing: (t) => 1 - (1 - t) ** 4,
      wheelMultiplier: wheelGain,
      virtualScroll(input) {
        if (input.event.type !== "wheel") return true;
        // Bound momentum still in flight. Reversing immediately cancels that distance.
        const pending = lenis.targetScroll - lenis.animatedScroll;
        const limit = innerHeight * 0.8;
        const delta = input.deltaY;
        if (!delta) return true;
        const ahead = pending * delta < 0 ? 0 : pending;
        const next = Math.max(-limit, Math.min(limit, ahead + delta));
        // A zero delta is passed to the browser as a native wheel by Lenis.
        input.deltaY = next - pending || Math.sign(delta) * 0.01;
        return true;
      },
    });
    ref.current = lenis;
    if (!history.state?.seen && !location.hash) lenis.stop();
    const tick = (time: number) => lenis.raf(time * 1000);
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
      ref.current = null;
      history.scrollRestoration = prev;
    };
  }, [reduced]);
  return (
    <div className="wf home" data-entered={visible}>
      <Navbar home={() => window.dispatchEvent(new Event("wf-home"))} />
      <main>
        <Cursor />
        <Hero engine={engine} reduced={reduced} onStage={setVisible} />
        <div inert={!visible && !reduced}>
          <Story visible={visible} reduced={reduced} engine={engine} />
          <Assurance />
          <Evidence reduced={reduced} />
          <section className="finale">
            <h2>Who checks the next change?</h2>
            <p>
              One agent can change code, call a service and update a deployment in minutes. Give the people
              approving that work a record they can check. Bring a workflow to the early access programme.
            </p>
            <Link className="action" to="/early-access">
              Apply for early access <Arrow angle={-45} />
            </Link>
            <Link to="/docs" className="text-link">
              Read the documentation <Arrow />
            </Link>
          </section>
          <Footer compact />
        </div>
      </main>
    </div>
  );
}
