import { useEffect, useRef } from "react";
import gsap from "gsap";
import { decode } from "./decode";
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    let x = 0,
      y = 0,
      tx = 0,
      ty = 0,
      drag = false;
    let tween: ReturnType<typeof decode>;
    const tick = (_: number, dt: number) => {
      const a = 1 - Math.pow(0.85, dt / 16.7);
      x += (tx - x) * a;
      y += (ty - y) * a;
      el.style.transform = "translate3d(" + x + "px," + y + "px,0)";
      if (Math.abs(x - tx) + Math.abs(y - ty) < 0.4) gsap.ticker.remove(tick);
    };
    function move(e: PointerEvent) {
      const caption = (e.target as HTMLElement).closest<HTMLElement>("[data-pointer]")?.dataset.pointer;
      if (
        !caption ||
        e.pointerType !== "mouse" ||
        innerWidth <= 990 ||
        matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        hide();
        return;
      }
      if (!el.classList.contains("on") || caption !== el.getAttribute("data-mode")) {
        tween?.kill();
        el.firstElementChild!.textContent = caption;
        el.setAttribute("data-mode", caption);
        tween = decode(el.firstElementChild as HTMLElement, 0.025, 0.8 - caption.length * 0.025);
        x = e.clientX;
        y = e.clientY;
        el.classList.add("on");
      }
      drag = !!e.buttons && caption === "DRAG";
      tx = drag ? tx + e.movementX * 0.75 : e.clientX;
      ty = drag ? ty + e.movementY * 0.75 : e.clientY;
      gsap.ticker.add(tick);
    }
    function hide() {
      el.classList.remove("on");
    }
    window.addEventListener("pointermove", move);
    window.addEventListener("scroll", hide);
    document.addEventListener("pointerleave", hide);
    return () => {
      tween?.kill();
      gsap.ticker.remove(tick);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", hide);
      document.removeEventListener("pointerleave", hide);
    };
  }, []);
  return (
    <div className="pointer-note" ref={ref} aria-hidden="true">
      <span />
    </div>
  );
}
