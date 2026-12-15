import { Intake } from "./EarlyAccess";
import { Frame } from "./Frame";
export function About() {
  return (
    <Frame
      label="About"
      title="Why the result matters."
      lead="A process can finish cleanly while the application does the wrong thing. We’re building Workflo to make that gap visible to the team responsible for the outcome."
      photo={1}
    >
      <section className="essay">
        <h2>Who checks the work?</h2>
        <div>
          <p>
            Consider a payment retry. The request succeeds. The agent reports that checkout works. Only the
            ledger can tell you whether the customer paid once.
          </p>
          <p>
            That’s why we separate the agent performing the work from the check that judges it. The team
            defines the rule before a run and decides which systems the agent may touch.
          </p>
          <p>
            A useful receipt should let another engineer inspect the same evidence. When the ledger is
            missing, the answer is inconclusive. A human still owns the decision to release.
          </p>
        </div>
      </section>
      <section className="contact" id="contact">
        <h2>Contact Workflo.</h2>
        <Intake contact />
      </section>
    </Frame>
  );
}
