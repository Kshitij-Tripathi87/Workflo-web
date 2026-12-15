import { useState } from "react";
import { outcomes } from "../content/run";

// A local illustration, deliberately independent of preview API credentials.
export function RuleExample() {
  const [allowed, allow] = useState(true);
  const [count, observe] = useState("2");
  const [complete, include] = useState(true);
  const result = !allowed ? 3 : count === "missing" ? 4 : count === "2" ? 2 : complete ? 0 : 1;
  return (
    <fieldset className="rule-example">
      <legend className="mono">Try the one-charge rule</legend>
      <label>
        Sandbox permission
        <select value={allowed ? "allow" : "deny"} onChange={(e) => allow(e.target.value === "allow")}>
          <option value="allow">Allow</option>
          <option value="deny">Deny</option>
        </select>
      </label>
      <label>
        Ledger after two clicks
        <select value={count} disabled={!allowed} onChange={(e) => observe(e.target.value)}>
          <option value="1">One charge</option>
          <option value="2">Two charges</option>
          <option value="missing">Ledger unavailable</option>
        </select>
      </label>
      <label>
        Control check
        <select
          disabled={!allowed}
          value={complete ? "pass" : "omit"}
          onChange={(e) => include(e.target.value === "pass")}
        >
          <option value="pass">Passed</option>
          <option value="omit">Omitted</option>
        </select>
      </label>
      <output aria-live="polite">
        <strong>{outcomes[result][0]}</strong> · {outcomes[result][1]}
      </output>
      <small>Illustration only · No requests sent</small>
    </fieldset>
  );
}
