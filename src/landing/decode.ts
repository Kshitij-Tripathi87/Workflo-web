import gsap from "gsap";
const active = new WeakMap<HTMLElement, gsap.core.Tween>();
// Each glyph keeps its natural advance, even while displaying a binary digit.
export function decode(el: HTMLElement, stagger = 0.015, duration = 0.15, delay = 0) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  active.get(el)?.progress(1);
  const text = el.textContent ?? "";
  const state = { t: 0 };
  const glyphs = Array.from(text, (c) => {
    const node = document.createElement("span");
    node.className = "glyph";
    node.textContent = c;
    node.dataset.bit = "";
    return node;
  });
  el.replaceChildren(...glyphs);
  const timer = gsap.to(state, {
    t: duration + stagger * text.length,
    duration: duration + stagger * text.length,
    delay,
    ease: "none",
    onUpdate() {
      glyphs.forEach((node, i) => {
        const dt = state.t - stagger * i;
        const bit =
          dt < 0 ? " " : dt < duration && text[i] !== " " ? (Math.random() > 0.5 ? "1" : "0") : "";
        if (node.dataset.bit !== bit) node.dataset.bit = bit;
      });
    },
    onComplete() {
      el.textContent = text;
      active.delete(el);
    },
  });
  active.set(el, timer);
  return timer;
}
