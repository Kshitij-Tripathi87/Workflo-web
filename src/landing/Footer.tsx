import { Brand } from "./Brand";
import { Link } from "../lib/router";
import { links } from "./Navbar";
export function Footer({ compact = false }: { compact?: boolean }) {
  if (compact)
    return (
      <footer className="wf-footer">
        <small>© {new Date().getFullYear()} Workflo</small>
      </footer>
    );
  return (
    <footer className="wf-footer">
      <Link to="/">
        <Brand />
      </Link>
      <nav aria-label="Footer">
        {[...links, ["Request access", "/early-access"]].map(([label, to]) => (
          <Link to={to} key={to}>
            {label}
          </Link>
        ))}
      </nav>
      <small>© {new Date().getFullYear()} Workflo</small>
    </footer>
  );
}
