import { Frame } from "./Frame";
import { Link, useRouter } from "../lib/router";
import { RuleExample } from "../components/RuleExample";
import { agents, outcomes, records } from "../content/run";
import { RecordRows } from "../landing/Story";
import { useState } from "react";
const chapters = [
  [
    "start",
    "Getting started",
    "Choose one observable rule",
    "Start with a non-production target and synthetic input. Write the expected state in terms a second person can check. Decide who can authorize the run and who will inspect it.",
    "Example rule — two clicks on Pay for one order must settle one charge. A successful request alone cannot establish that.",
  ],
  [
    "integrations",
    "Integrations",
    "Identify the sources of truth",
    "List the repository, revision, target application, test gateway and ledger. Verify that the runner can reach only the approved targets and that the Judge can read settlement records.",
    "If a connection is unavailable, report the missing evidence. Keep live credentials out of task descriptions.",
  ],
  [
    "workflows",
    "Workflows",
    "Define dependencies",
    "Connect and define the task. Prepare the environment and execute it. Observe and verify the resulting state. Decide and assemble the receipt.",
    "Require an explicit review if a task exceeds its time or cost budget. Never widen a permission to keep a run moving.",
  ],
  [
    "agents",
    "Agents",
    "Separate responsibilities",
    "The four roles below describe one checkout run. Each role hands the next enough information to check its work.",
    "An agent’s own summary is an observation to investigate. The decision depends on independently checkable state.",
  ],
  [
    "runs",
    "Runs",
    "Identify each attempt",
    "Keep the revision, task definition, input, execution target and timestamps together. Give retries separate identifiers so they cannot overwrite the first result.",
    "Check the exit code and the business assertion separately. Compare replays against a control on equivalent inputs.",
  ],
  [
    "environments",
    "Environments",
    "Choose a boundary",
    "Use an isolated test fixture for payment checks. Confirm the selected runner, allowed services and reset procedure before submitting a task.",
    "Development, test, staging and production require separate authorization. This example uses only a disposable test environment.",
  ],
  [
    "policies",
    "Policies",
    "Declare limits before execution",
    "Specify permitted actions, denied destinations, a resource budget and approval conditions. Record which policy applied to the run.",
    "A missing prerequisite blocks the action. A blocked run cannot demonstrate that the target works.",
  ],
  [
    "verification",
    "Verification",
    "Check the actual state",
    "Compare the expected settlement count against the ledger for the same order. Reproduce twice with clean fixtures, then run a single-click control.",
    "In this example both replays settle two charges and the control settles one. If the ledger cannot be read, the success response cannot settle the question.",
  ],
  [
    "evidence",
    "Evidence",
    "Read a receipt",
    "Match the run identifier and revision first. Inspect each charge reference, then compare the replay results to the original rule and control.",
    "Use the selector below to trace the illustrative decision back to the recorded observations.",
  ],
  [
    "decisions",
    "Decisions",
    "Interpret the outcome",
    "A verdict applies to the declared rule and the available evidence. Release approval remains with the responsible team.",
    "Preserve unresolved checks and any omitted scope when sharing a decision.",
  ],
  [
    "api",
    "APIs and configuration",
    "Use the contract for your build",
    "Confirm the version, authentication method and enabled operations with your preview administrator. This public site does not publish a stable execution API or installation commands.",
    "For configuration review, record the target revision, runner, allowed tools, budget, acceptance rule and evidence location. Keep credentials in the approved secret store.",
  ],
];
export function Docs() {
  const { path } = useRouter();
  const [record, select] = useState(4);
  const [id, , title, text, note] = chapters.find((c) => path === "/docs/" + c[0]) ?? chapters[0];
  return (
    <Frame
      label="Documentation"
      title="Execution guide."
      lead="Early access concepts and an illustrative run for engineering teams."
    >
      <section className="catalog guide">
        <nav className="catalog-list" aria-label="Guide">
          {chapters.map(([slug, name]) => (
            <Link key={slug} to={"/docs/" + slug} aria-current={slug === id ? "page" : undefined}>
              {name}
            </Link>
          ))}
        </nav>
        <article className="example">
          <h2>{title}</h2>
          <p>{text}</p>
          <p>{note}</p>
          {(id === "verification" || id === "api") && <RuleExample />}
          {id === "evidence" && (
            <>
              <label>
                Example record
                <select value={record} onChange={(e) => select(Number(e.target.value))}>
                  {["Task", "Requests", "Ledger", "Control", "Receipt"].map((r, i) => (
                    <option key={r} value={i}>
                      {r}
                    </option>
                  ))}
                </select>
              </label>
              <RecordRows index={record} />
              <a
                className="sample-download"
                download="WF-042-example.json"
                href={
                  "data:application/json;charset=utf-8," +
                  encodeURIComponent(
                    JSON.stringify({ illustrative: true, run: "WF-042", records }, null, 2),
                  )
                }
              >
                Download sample evidence (JSON)
              </a>
            </>
          )}
          {id === "agents" &&
            agents.map(([a, , , body]) => (
              <p key={a}>
                <strong>{a}</strong> · {body}
              </p>
            ))}
          {id === "decisions" &&
            outcomes.map(([a, b]) => (
              <p key={a}>
                <strong>{a}</strong> · {b}
              </p>
            ))}
          <Link to="/how-it-works" className="action">
            Explore the example
          </Link>
        </article>
      </section>
    </Frame>
  );
}
