export const steps = [
  [
    "Connect",
    "Select the checkout service, its revision and a test payment ledger.",
    "Revision",
    "checkout · c84f2a1",
  ],
  [
    "Define",
    "One order may create one charge. Permit two clicks in a sandbox with a three-minute budget.",
    "Rule",
    "1 order → 1 charge",
  ],
  [
    "Prepare",
    "Start a disposable runner with synthetic orders. Allow the test gateway only.",
    "Boundary",
    "Sandbox only",
  ],
  [
    "Execute",
    "Click Pay twice on one order. Both requests return 200. The test process exits successfully.",
    "Process",
    "Exit code 0",
  ],
  [
    "Observe",
    "Read the ledger independently. Two different charge IDs point to the same order.",
    "Order 42",
    "C-81  /  C-82",
  ],
  [
    "Verify",
    "Repeat the double click twice and compare it with a single click. Only the double click creates two charges.",
    "Replays / control",
    "2, 2  /  1",
  ],
  [
    "Decide",
    "The one-charge rule failed. Hold the release for review, even though the process exited cleanly.",
    "Decision",
    "Failed",
  ],
  [
    "Prove",
    "Keep the revision, rule, request log, ledger extracts and replay results together so a reviewer can check the finding.",
    "Receipt",
    "WF-042",
  ],
];
export const lifecycle = [
  [
    "Connect",
    "Identify the repository, tools and target service. Confirm which account can access each resource.",
    "Resources",
    "Revision and target",
  ],
  [
    "Define",
    "Write down the expected state, the checks that will prove it and the limits on time, cost and permissions.",
    "Policy",
    "Scope and success criteria",
  ],
  [
    "Prepare",
    "Select an approved runner, check dependencies and isolate the workspace. Stop if any prerequisite is missing.",
    "Environment",
    "Authorized runner",
  ],
  [
    "Execute",
    "Assign the steps to agents. Enforce the policy on each action and record any retries as separate attempts.",
    "Activity",
    "Operations and outputs",
  ],
  [
    "Observe",
    "Collect events, artifacts and a fresh observation of the target. Associate each one with this attempt.",
    "Observation",
    "Actual system state",
  ],
  [
    "Verify",
    "Compare the observations with the agreed rule. Keep failures, untested scope and missing evidence distinct.",
    "Assessment",
    "Expected vs. observed",
  ],
  [
    "Decide",
    "Use the evidence and policy to classify the outcome. Leave the release decision with the authorized reviewer.",
    "Outcome",
    "Decision and reason",
  ],
  [
    "Prove",
    "Keep the policy, inputs, actions, observations and verification results together so a reviewer can trace the outcome.",
    "Record",
    "Reviewable receipt",
  ],
] as const;
export const agents = [
  [
    "Analyst",
    "Connect & define",
    "What should change?",
    "The Analyst maps dependencies and defines success before work starts. For a release, that could mean every replica serving the approved revision.",
  ],
  [
    "Explorer",
    "Prepare & execute",
    "What can run?",
    "The Explorer carries out the permitted steps in the chosen environment. It records tool calls, outputs and any action a policy prevents.",
  ],
  [
    "Judge",
    "Observe & verify",
    "What changed?",
    "The Judge checks the target independently. A finished deployment still fails its rule if a replica serves the wrong revision.",
  ],
  [
    "Reporter",
    "Decide & prove",
    "What supports the decision?",
    "The Reporter links the policy, activity, checks and missing evidence in a receipt. A reviewer can trace each finding to its source.",
  ],
];
export const outcomes = [
  ["Verified", "Every required check passed and the evidence supports it."],
  ["Partially verified", "Some checks passed. Other requirements remain unverified."],
  ["Failed", "An observed result contradicts a required condition."],
  ["Blocked", "A policy, approval or missing prerequisite prevented execution."],
  ["Inconclusive", "The available evidence cannot settle the question."],
];
export const records = [
  [
    "Task definition",
    "Analyst",
    [
      ["Revision", "checkout · c84f2a1"],
      ["Input", "Order 42 × 2 clicks"],
      ["Expected", "One charge"],
      ["Limit", "Sandbox · 180 s"],
    ],
  ],
  [
    "Request log",
    "Explorer",
    [
      ["00.000 s", "Click Pay"],
      ["00.081 s", "Click Pay again"],
      ["Response A / B", "200 / 200"],
      ["Process exit", "0"],
    ],
  ],
  [
    "Ledger extract",
    "Judge",
    [
      ["Order", "42"],
      ["First charge", "C-81"],
      ["Second charge", "C-82"],
      ["Settled", "2 charges"],
    ],
  ],
  [
    "Control & replays",
    "Judge",
    [
      ["Control · 1 click", "1 charge"],
      ["Replay A · 2 clicks", "2 charges"],
      ["Replay B · 2 clicks", "2 charges"],
      ["Assertion", "2 ≠ 1"],
    ],
  ],
  [
    "Decision receipt",
    "Reporter",
    [
      ["Revision", "c84f2a1"],
      ["Rule", "One charge per order"],
      ["Evidence", "C-81 / C-82 + replays"],
      ["Decision", "Failed"],
    ],
  ],
] as const;
