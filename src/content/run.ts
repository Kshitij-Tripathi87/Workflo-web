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
export const agents = [
  [
    "Analyst",
    "Connect & define",
    "What must hold?",
    "A customer clicks Pay twice. The Analyst sets the rule for checkout and limits the run to a test ledger.",
  ],
  [
    "Explorer",
    "Prepare & execute",
    "What actually ran?",
    "The Explorer sends two clicks from a sandbox. Both requests succeed. Neither response tells us how many charges settled.",
  ],
  [
    "Judge",
    "Observe & verify",
    "What changed?",
    "The Judge checks the ledger. Both replays show two charges. A single click in the control creates just one.",
  ],
  [
    "Reporter",
    "Decide & prove",
    "What can we prove?",
    "The Reporter ties the failed rule to the revision, charge IDs and control. A reviewer can trace the decision back to the ledger.",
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
