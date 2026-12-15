import { Frame } from "./Frame";
import { Link, useRouter } from "../lib/router";
import { RuleExample } from "../components/RuleExample";
import { agents, lifecycle, outcomes, records } from "../content/run";
import { RecordRows } from "../landing/Story";
import { useState } from "react";
const chapters = [
  [
    "start",
    "Getting started",
    "Your first verified execution",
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
    "Four roles share responsibility for a run. Each role hands the next enough information to check its work.",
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
  [
    "architecture",
    "Architecture",
    "Follow the evidence path",
    "A workspace sets the team boundary. A project groups the target, workflows and policies. Each run references a particular workflow and an execution environment.",
    "Trace a single attempt from the runner to the event record. The verification rule consumes observations and the receipt links the result to those inputs.",
  ],
  [
    "security",
    "Security and reliability",
    "Review permissions before a run",
    "List who may submit work, approve the target and read the evidence. Use separate identities for test and production where supported. Confirm how long records are retained.",
    "Keep secrets out of exports. When an approval is missing, request it through your team’s normal process and start a fresh attempt.",
  ],
  [
    "troubleshooting",
    "Troubleshooting",
    "Locate the first missing observation",
    "Check the target revision, runner readiness, policy limits and observation timestamps. If an event is missing, establish whether the task was blocked or the evidence source failed.",
    "For a timeout, preserve the partial record. Confirm the target state and the safety of a retry before running the action again.",
  ],
  [
    "reference",
    "Reference",
    "Read the sample record",
    "The JSON download under Evidence uses an illustrative flag, a run identifier and a list of records. Each record contains a title, the responsible agent and pairs of field names and values.",
    "This is the file format used by the website example. Check the exact contract in your own build before integrating.",
  ],
];
export function Docs() {
  const { path } = useRouter();
  const [record, select] = useState(4);
  const [id, , title, text, note] = chapters.find((c) => path === "/docs/" + c[0]) ?? chapters[0];
  return (
    <Frame
      label="Documentation"
      title="Understand Workflo."
      lead="Follow a sample workflow in your browser. Review the execution model, run an example check and inspect the evidence without connecting a repository."
    >
      <div className="switches">
        <Link className="text-link" to="/docs/start#guide">
          Get started
        </Link>
        <Link className="text-link" to="/docs/api#guide">
          CLI and API availability <span>↗</span>
        </Link>
      </div>
      <section id="guide" className="catalog guide">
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
          {id === "start" && (
            <>
              <ol className="quickstart">
                {lifecycle.map(([name, body]) => (
                  <li key={name}>
                    <strong>{name}</strong> {body}
                  </li>
                ))}
              </ol>
              <h3>Try a decision locally</h3>
              <p>
                Leave the sandbox allowed. Choose one charge and a passed control to produce Verified.
                Change the ledger to unavailable to see Inconclusive. If a check is blocked, inspect the
                permission first.
              </p>
              <RuleExample />
            </>
          )}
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
          <details className="scope-note">
            <summary>Prerequisites and scope</summary>
            <p>
              This guide uses the WF–042 browser example. It requires JavaScript and no account, credentials
              or runner. For a real workflow, confirm the supported version, project access, provider and
              policy with your administrator. Use synthetic data in the examples.
            </p>
          </details>
          <div className="switches">
            <Link to="/how-it-works" className="text-link">
              Explore the lifecycle
            </Link>
            <Link to={id === "evidence" ? "/docs/decisions" : "/docs/evidence"} className="text-link">
              {id === "evidence" ? "Interpret decisions" : "Inspect a receipt"}
            </Link>
          </div>
        </article>
      </section>
    </Frame>
  );
}
