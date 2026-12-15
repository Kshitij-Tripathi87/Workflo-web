import { Intake } from "./EarlyAccess";
import { Frame } from "./Frame";
export function About() {
  return (
    <Frame
      label="About"
      title="Who checks an agent’s work?"
      lead="A process can finish cleanly while the application does the wrong thing. We’re building Workflo to make that gap visible to the team responsible for the outcome."
      photo={1}
    >
      <section className="essay">
        <h2>From action to accountability.</h2>
        <div>
          <p>
            An agent can edit code, call a service and trigger a release. The team responsible for that
            change still needs to know which permissions it used, what changed and what remains uncertain.
          </p>
          <p>
            That’s why we separate the agent performing the work from the check that judges it. The team
            defines the rule before a run and decides which systems the agent may touch.
          </p>
          <p>
            A receipt should let another engineer retrace the conclusion. If a service cannot report its
            version, the team should see that gap before approving a release.
          </p>
        </div>
      </section>
      <section className="essay">
        <h2>Questions from engineering teams</h2>
        <div>
          {[
            [
              "Is Workflo just for testing?",
              "Testing is one way to verify an outcome. The broader model connects a task, its permissions and evidence across development, staging and authorized operations.",
            ],
            [
              "How does this differ from code review?",
              "A review examines a proposed change. Execution assurance asks what happened when that change actually ran.",
            ],
            [
              "Does Workflo require a particular sandbox?",
              "The design uses provider adapters. Confirm the supported runner, environment and isolation requirements for your pilot.",
            ],
            [
              "Does verification guarantee correctness?",
              "A verified outcome covers only the agreed criteria and available observations. A release still needs the responsible team’s approval.",
            ],
            [
              "Can we use it in production?",
              "Production is a design target. Confirm qualification, approvals and rollback safeguards for your workflow before granting access.",
            ],
            [
              "How do we participate?",
              "Request early access with a representative workflow, your environment and the outcome you need to verify. We’ll discuss scope and terms directly.",
            ],
          ].map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="contact" id="contact">
        <h2>Contact Workflo.</h2>
        <Intake contact />
      </section>
    </Frame>
  );
}
