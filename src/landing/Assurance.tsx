import { useState } from "react";
import { outcomes } from "../content/run";
import { Link } from "../lib/router";
import { Arrow } from "./Brand";
const locations = [
  [
    "Development",
    "Check an agent’s patch against a failing test. Keep the revision, test result and diff together.",
  ],
  [
    "Testing",
    "Exercise a critical flow with synthetic inputs. Compare the response with a separate record of the resulting state.",
  ],
  [
    "Staging",
    "Check that the release candidate actually serves the intended version before a reviewer promotes it.",
  ],
  [
    "Production",
    "Start with an approved observation. Any change needs a qualified integration, explicit permission, operational safeguards and a separate approval.",
  ],
];
const examples = [
  "All replicas report the approved revision.",
  "The revision matches. One regional health check is still pending.",
  "One replica is serving the previous revision.",
  "The account lacks permission to start the rollout.",
  "The status source returned conflicting revision numbers.",
];
export function Assurance() {
  const [verdict, choose] = useState(2),
    [target, set] = useState(2);
  return (
    <section className="assurance">
      <div className="essay">
        <h2>What does the evidence support?</h2>
        <div>
          <p>Consider a release. The deployment job finished. Which decision can the reviewer defend?</p>
          <div className="switches">
            {outcomes.map(([name], i) => (
              <button key={name} aria-pressed={verdict === i} onClick={() => choose(i)}>
                {name}
              </button>
            ))}
          </div>
          <div className="decision-copy" aria-live="polite" key={verdict}>
            <p>{examples[verdict]}</p>
            <p>{outcomes[verdict][1]}</p>
          </div>
          <Link className="text-link" to="/how-it-works">
            Follow the eight steps <Arrow />
          </Link>
        </div>
      </div>
      <div className="essay">
        <h2>Where can the work run?</h2>
        <div>
          <div className="switches">
            {locations.map(([name], i) => (
              <button key={name} aria-pressed={target === i} onClick={() => set(i)}>
                {name}
              </button>
            ))}
          </div>
          <p key={target} aria-live="polite">
            {locations[target][1]}
          </p>
          <Link className="text-link" to="/security">
            Review the boundaries <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}
