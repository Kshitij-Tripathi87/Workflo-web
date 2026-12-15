import { useEffect, useRef, useState } from "react";
import { Link, useRouter } from "../lib/router";
import { Brand, Arrow } from "./Brand";
import { decode } from "./decode";

export const links = [
  ["Product", "/product"],
  ["How it works", "/how-it-works"],
  ["Pricing", "/pricing"],
  ["Docs", "/docs"],
  ["Security", "/security"],
  ["About", "/about"],
];
export function Navbar({ home }: { home?: () => void }) {
  const { path } = useRouter();
  const [open, toggle] = useState(false);
  const root = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const anim = Array.from(root.current!.querySelectorAll<HTMLElement>(".menu-rows span"), (el) =>
      decode(el, 0.02, 0.2, 0.4),
    );
    const dismiss = (e: Event) => {
      if (!root.current?.contains(e.target as Node)) toggle(false);
    };
    function key(e: KeyboardEvent) {
      if (e.key === "Escape") {
        toggle(false);
        trigger.current?.focus();
      }
    }
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      anim.forEach((a) => a?.kill());
      document.removeEventListener("keydown", key);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [open]);
  const rows = links.map(([label, to]) => (
    <Link
      key={to}
      to={to}
      aria-current={path === to ? "page" : undefined}
      onClick={() => toggle(false)}
      onMouseEnter={(e) => decode(e.currentTarget.firstElementChild as HTMLElement, 0.02, 0.2)}
    >
      <span data-decode="">{label}</span>
    </Link>
  ));
  return (
    <header ref={root} className="mast">
      <Link
        to="/"
        aria-label="Workflo home"
        onClick={(e) => {
          toggle(false);
          if (home && !e.ctrlKey && !e.metaKey) {
            e.preventDefault();
            home();
          }
        }}
      >
        <Brand />
      </Link>
      <nav aria-label="Primary" className="wide-links">
        {rows}
      </nav>
      <Link to="/early-access" className="access">
        <span data-decode="button">
          Request <span className="nav-early">early </span>access
        </span>
        <Arrow angle={-45} />
      </Link>
      <button
        ref={trigger}
        className="menu-switch"
        aria-expanded={open}
        aria-controls={open ? "mobile-nav" : undefined}
        aria-label={open ? "Close menu" : "Open menu"}
        onMouseEnter={(e) => {
          if (matchMedia("(hover:hover)").matches && !e.buttons) {
            const node = e.currentTarget;
            window.setTimeout(() => {
              if (node.matches(":hover") && node.isConnected && !node.matches(":focus")) toggle(true);
            }, 250);
          }
        }}
        onClick={() => toggle(!open)}
      >
        {open ? (
          "×"
        ) : (
          <svg width="24" height="18" stroke="currentColor" aria-hidden="true">
            <path d="M1 5h22M1 13h22" />
          </svg>
        )}
      </button>
      {open && (
        <nav className="menu-rows" aria-label="Mobile" id="mobile-nav">
          {rows}
        </nav>
      )}
    </header>
  );
}
