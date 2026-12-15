import { Frame } from "./Frame";
import { useState } from "react";
import { outcomes } from "../content/run";
import { RuleExample } from "../components/RuleExample";
import { Photo } from "../landing/Story";
const components = [
  [
    "Workflow orchestration",
    "Sequence the work and make the next step depend on its result.",
    "Connect → Run → Check → Review",
    "Release review waits for the ledger check.",
  ],
  [
    "Workflow Agent Builder",
    "Define the role, permitted tools and stop conditions for a task.",
    "Explorer  /  test checkout",
    "Stop after two clicks. No live payments.",
  ],
  [
    "Workflow Agents",
    "Give the work and the verdict to different roles.",
    "Analyst → Explorer → Judge → Reporter",
    "The Judge reads the ledger independently.",
  ],
  [
    "Runs and Executions",
    "Tie each attempt to a revision, input and observed result.",
    "WF–042  /  c84f2a1",
    "Process exit 0 · two charges observed",
  ],
  [
    "Sandboxing and Verification",
    "Isolate approved actions, then inspect the resulting state.",
    "Test order 42  /  test gateway",
    "Expected 1 charge · observed 2",
  ],
  [
    "Decision Engine",
    "Apply the acceptance rule to the observed evidence.",
    "2 ≠ 1  /  Failed",
    "The process succeeded. The one-charge rule failed.",
  ],
  [
    "Intelligence",
    "Use the task and change context to prioritize useful probes.",
    "Changed behavior  /  retries",
    "Probe the second click before testing the happy path.",
  ],
  [
    "Memory",
    "Use approved prior findings to plan the next check.",
    "Prior case  /  double click",
    "Recheck on the new revision with fresh evidence.",
  ],
  [
    "Runner",
    "Select the authorized host where the task should execute.",
    "Test runner  /  checkout",
    "Synthetic data only · 180 seconds",
  ],
  [
    "Environments and Policies",
    "Set allowed targets, limits and approval conditions separately for each environment.",
    "Development → staging → production",
    "This example allows staging only. Production needs separate approval.",
  ],
  [
    "Evidence and Receipts",
    "Package the rule, source and observations so a reviewer can retrace the decision.",
    "WF–042  /  Failed",
    "Ledger C-81 and C-82 · two replays · one control",
  ],
];
export function Product() {
  const [selected, set] = useState(0);
  const [status, choose] = useState(2);
  const [name, desc, example, detail] = components[selected];
  return (
    <Frame
      label="Product"
      title="From a task to a decision."
      lead="Workflo is an execution assurance platform in early access. Explore the intended workflow through a sample checkout run. Availability depends on the preview."
      photo={3}
    >
      <section className="catalog">
        <div className="catalog-list">
          {components.map(([title], i) => (
            <button key={title} aria-pressed={selected === i} onClick={() => set(i)}>
              <span className="mono">{String(i + 1).padStart(2, "0")}</span>
              {title}
            </button>
          ))}
        </div>
        <div className="example" aria-live="polite">
          {selected !== 5 && <Photo index={[0, 1, 2, 4, 3, 5, 5, 6, 4, 1, 6][selected]} />}
          <div className="mono accent">Example / {name}</div>
          <h2>{example}</h2>
          <p>{desc}</p>
          <p>{detail}</p>
          {selected === 5 && <RuleExample />}
        </div>
      </section>
      <section className="verdict">
        <h2>Five possible outcomes.</h2>
        <div>
          {outcomes.map(([title], i) => (
            <button key={title} aria-pressed={i === status} onClick={() => choose(i)}>
              {title}
            </button>
          ))}
        </div>
        <p aria-live="polite">{outcomes[status][1]}</p>
      </section>
    </Frame>
  );
}
