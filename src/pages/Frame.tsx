import type { ReactNode } from "react";
import { Navbar } from "../landing/Navbar";
import { Footer } from "../landing/Footer";
import { Link } from "../lib/router";
import { Arrow } from "../landing/Brand";
import { Photo } from "../landing/Story";
export function Frame({
  label,
  title,
  lead,
  photo,
  children,
}: {
  label: string;
  title: string;
  lead: string;
  photo?: number;
  children: ReactNode;
}) {
  return (
    <div className="wf inner">
      <Navbar />
      <main>
        <header className="page-heading">
          <div>
            <div className="mono accent">{label}</div>
            <h1>{title}</h1>
            <p>{lead}</p>
          </div>
          {photo !== undefined && <Photo index={photo} />}
        </header>
        {children}
        {label !== "Request access" && (
          <div className="inner-cta">
            <Link className="action" to="/early-access">
              Request access <Arrow angle={-45} />
            </Link>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
