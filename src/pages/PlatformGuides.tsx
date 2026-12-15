import { Frame } from "./Frame";
import { Link } from "../lib/router";
import { Arrow } from "../landing/Brand";
const plans = [
  ["Developer", "Free", "25", "One developer exploring a first project."],
  ["Builder", "$29", "150", "Small projects with repeatable checks and retained evidence."],
  ["Team", "$99", "750", "Shared workflows, verification policies and team review."],
  ["Business", "$299", "3,000", "Multiple teams with approval rules and usage limits."],
  ["Enterprise", "Custom", "Negotiated", "Capacity, deployment and retention agreed individually."],
];
export function Pricing() {
  return (
    <Frame
      label="Proposed pricing"
      title="One workflow, one run."
      lead="The proposed monthly fee covers a workspace. Compute and model usage are separate. These prices and allowances are under evaluation and may change before launch."
    >
      <section className="plans" aria-label="Proposed monthly plans">
        <div aria-hidden="true">
          <span>Plan</span>
          <span>Monthly fee</span>
          <span>Runs per month</span>
          <span>Intended use</span>
        </div>
        {plans.map(([name, price, limit, who]) => (
          <div key={name}>
            <h2>{name}</h2>
            <strong>
              {price}
              <small> per month</small>
            </strong>
            <span>
              {limit} <small>runs</small>
            </span>
            <p>{who}</p>
          </div>
        ))}
      </section>
      <section className="essay">
        <h2>What counts as a run?</h2>
        <div>
          <p>
            A workflow that uses four agents counts once. A failed check carries no extra penalty. Compute
            time and model usage still count when the result is inconclusive.
          </p>
          <p>
            For example, 120 runs would fit within Builder’s proposed allowance. Its $29 platform fee would
            exclude the runner and model costs.
          </p>
        </div>
      </section>
      <section className="essay">
        <h2>Before you commit</h2>
        <div>
          <p>
            Our plan is to show estimated costs when available, let teams set budgets and require approval
            for additional usage. Overage rates and provider options are still being evaluated.
          </p>
          <p>
            You can apply without an annual commitment. We’ll confirm availability and terms before you
            join. Applying starts no subscription.
          </p>
          <Link className="text-link" to="/about#contact">
            Discuss a custom deployment <Arrow />
          </Link>
        </div>
      </section>
    </Frame>
  );
}
const controls = [
  [
    "Scope the task",
    "Name the target, revision, tools and permitted actions. Give the runner only the permissions needed for that attempt. A missing approval should block the action.",
  ],
  [
    "Choose the environment",
    "Check the provider’s actual isolation, network access, resource limits and cleanup behaviour. Each environment needs its own approval. Confirm provider support with the preview team.",
  ],
  [
    "Limit sensitive data",
    "Use test data where possible. Resolve credentials through an approved secret store. Review logs and artifacts for sensitive values before sharing them. Agree on access and retention before a pilot.",
  ],
  [
    "Verify independently",
    "Compare the actual target state with the agreed rule. Record missing observations and conflicting results. A verified check alone never grants production approval.",
  ],
  [
    "Review production access",
    "Start with a read-only observation. Before any change, require an authorized operator, a defined rollback procedure and a qualified integration. General production support is still under evaluation.",
  ],
];
export function Security() {
  return (
    <Frame
      label="Security and trust"
      title="Decide what an agent can touch."
      lead="Use this checklist to review an early access workflow with your team. The controls available depend on the runner, provider and build."
      photo={1}
    >
      {controls.map(([name, detail]) => (
        <section className="essay" key={name}>
          <h2>{name}</h2>
          <div>
            <p>{detail}</p>
          </div>
        </section>
      ))}
      <Link className="text-link" to="/docs/policies">
        Read the policy guide <Arrow />
      </Link>
    </Frame>
  );
}
