import { Frame } from "./Frame";
import { steps, agents, lifecycle } from "../content/run";
import { useState } from "react";
import { RecordRows } from "../landing/Story";
export function HowItWorks() {
  const [step, set] = useState(0);
  const [example, show] = useState(false);
  const [name, body, output, value] = lifecycle[step];
  return (
    <Frame
      label="How it works"
      title="From intention to evidence."
      lead="Decide what should happen, put limits on the work and check the actual outcome. Follow each step or switch to a sample checkout to see the evidence it produces."
      photo={2}
    >
      <div className="switches" aria-label="View">
        <button aria-pressed={!example} onClick={() => show(false)}>
          Execution lifecycle
        </button>
        <button aria-pressed={example} onClick={() => show(true)}>
          Checkout example
        </button>
      </div>
      <section className="catalog">
        <div className="catalog-list">
          {lifecycle.map(([name], i) => (
            <button key={name} aria-pressed={step === i} onClick={() => set(i)}>
              <span className="mono">0{i + 1}</span>
              {name}
            </button>
          ))}
        </div>
        <div className="example" aria-live="polite">
          <div key={name + example} className="decision-copy">
            <div className="mono accent">
              {example ? "Example WF–042" : "Step 0" + (step + 1)} &nbsp; / &nbsp;{" "}
              {agents[Math.floor(step / 2)][0]}
            </div>
            <h2>{name}</h2>
            <p>{example ? steps[step][1] : body}</p>
            {example ? (
              <RecordRows index={[0, 0, 0, 1, 2, 3, 4, 4][step]} />
            ) : (
              <dl>
                <div>
                  <dt>{output}</dt>
                  <dd>{value}</dd>
                </div>
              </dl>
            )}
          </div>
          <button className="action" onClick={() => set((step + 1) % 8)}>
            {step === 7 ? "Start again" : "Next · " + lifecycle[step + 1][0]}
          </button>
        </div>
      </section>
    </Frame>
  );
}
