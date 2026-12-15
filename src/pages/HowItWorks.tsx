import { Frame } from "./Frame";
import { steps, agents } from "../content/run";
import { useState } from "react";
import { RecordRows } from "../landing/Story";
export function HowItWorks() {
  const [step, set] = useState(0);
  return (
    <Frame
      label="How it works"
      title="Follow a single order."
      lead="The checkout process returns success. Did it charge the customer just once? Inspect each step of this illustrative run."
      photo={2}
    >
      <section className="catalog">
        <div className="catalog-list">
          {steps.map(([name], i) => (
            <button key={name} aria-pressed={step === i} onClick={() => set(i)}>
              <span className="mono">0{i + 1}</span>
              {name}
            </button>
          ))}
        </div>
        <div className="example" aria-live="polite">
          <div className="mono accent">WF–042 &nbsp; / &nbsp; {agents[Math.floor(step / 2)][0]}</div>
          <h2>{steps[step][0]}</h2>
          <p>{steps[step][1]}</p>
          <RecordRows index={[0, 0, 0, 1, 2, 3, 4, 4][step]} />
          <button className="action" onClick={() => set((step + 1) % 8)}>
            {step === 7 ? "Start again" : "Next · " + steps[step + 1][0]}
          </button>
        </div>
      </section>
    </Frame>
  );
}
