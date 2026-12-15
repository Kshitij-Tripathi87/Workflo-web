import { Frame } from "./Frame";
import { useState } from "react";
import { outcomes } from "../content/run";
import { RuleExample } from "../components/RuleExample";
import { Photo } from "../landing/Story";
const components = [
  [
    "Workflow orchestration",
    "Give each step a prerequisite and a stop condition. Preserve the original intent when a task needs another attempt.",
    "Plan the handoffs.",
    "A release waits for the build and test results before it requests a staging slot.",
  ],
  [
    "Workflow Agent Builder",
    "Specify the tools, inputs and limits for each role. A role definition gives reviewers a way to check permissions before work begins.",
    "Define a narrow role.",
    "A code change agent may edit a feature branch. It cannot approve or merge its own patch.",
  ],
  [
    "Workflow Agents",
    "The Analyst defines the criteria. The Explorer performs approved work. The Judge checks the resulting state. The Reporter assembles the record.",
    "Separate action and review.",
    "The reviewer can see which role supplied each observation.",
  ],
  [
    "Runs and executions",
    "Keep each attempt, its target revision and its events together. Compare the requested change with the result.",
    "Trace a single attempt.",
    "A retry gets its own record so the failed attempt remains available.",
  ],
  [
    "Environment adapters",
    "The adapter model is designed to connect a runner to an approved execution provider. Confirm which isolation and network controls are available in your build.",
    "Choose a boundary.",
    "A disposable test workspace can reach a synthetic gateway while production access stays closed.",
  ],
  [
    "Verification and decisions",
    "Test the expected state and apply the evidence rule. Change one observation below to see how the outcome changes.",
    "Check the result.",
    "This local example evaluates the number of settled charges after two clicks.",
  ],
  [
    "Intelligence",
    "The proposed analysis view would group repeated failures and missing checks across runs. A pattern gives the team a question to investigate.",
    "Find recurring gaps.",
    "Three runs lack the same health check. Investigate the observation source before blaming the release.",
  ],
  [
    "Memory",
    "The design keeps prior findings within project permissions and retention limits. Treat history as a reason to repeat a check.",
    "Carry context forward.",
    "An earlier retry failure suggests a regression test. A new revision still needs fresh evidence.",
  ],
  [
    "Runner",
    "The runner connects task submission, environment preparation, execution status and result collection.",
    "Locate the work.",
    "Before starting a build, confirm the runner can reach the permitted repository and write to the test workspace.",
  ],
  [
    "Verification policies",
    "Define approvals, allowed tools, resource ceilings and acceptance criteria up front. Keep each environment’s authorization separate.",
    "Set the release rule.",
    "A staging rollout requires all replicas to serve the same approved revision.",
  ],
  [
    "Evidence and receipts",
    "Link the rule, source and observations to a conclusion. Inspect a sample failed checkout and the records supporting it.",
    "WF–042  /  Failed",
    "Two charges settled for one order. Two replays reproduced the failure.",
  ],
];
export function Product() {
  const [selected, set] = useState(0);
  const [status, choose] = useState(2);
  const [name, desc, example, detail] = components[selected];
  return (
    <Frame
      label="Product"
      title="The assurance layer for intelligent execution."
      lead="Workflo connects the agents doing the work with the rules and evidence used to evaluate it. Explore the platform design below. These examples illustrate intended behaviour. Confirm feature and provider availability before a pilot."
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
        <div className="example" aria-live="polite" data-current={selected} key={selected}>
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
