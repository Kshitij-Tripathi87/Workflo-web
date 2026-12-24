// Editable homepage evidence illustration. No network requests or product claims.
const examples = {
  matched: { label: "Matched", digest: "sha256:8a2f…91ce", ready: "3 / 3", time: "4m 12s", check: "Met", reason: "The expected image rolled out within 15 minutes.", facts: "Digest matches · rollout complete", evidence: "Complete", digestCheck: "Same", windowCheck: "Met" },
  mismatched: { label: "Mismatched", digest: "sha256:bf31…0a72", ready: "3 / 3", time: "4m 12s", check: "Broken", reason: "The running image is different from the approved image.", facts: "Digest differs · rollout complete", evidence: "Complete", digestCheck: "Different", windowCheck: "Met" },
  inconclusive: { label: "Inconclusive", digest: "Not observed", ready: "Unknown", time: "Unknown", check: "Unknown", reason: "The observation is missing. No success is claimed.", facts: "No verified observation", evidence: "Incomplete", digestCheck: "Unknown", windowCheck: "Unknown" }
};

export function ProofSection({react, jsx}) {
  const h = jsx.jsx, H = jsx.jsxs;
  const [outcome, setOutcome] = react.useState("matched");
  const ref = react.useRef(null);
  const example = examples[outcome];
  react.useEffect(() => {
    const root = ref.current;
    if (!root || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add("proof-in");
        observer.unobserve(entry.target);
      }
    }, {threshold: 0.18});
    root.querySelectorAll("[data-proof-reveal]").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  const row = (name, value) => H("div", {className:"proof-field", children:[h("dt",{children:name}),h("dd",{children:value})]}, name);
  const source = (title, meta, rows, kind) => H("article", {className:"proof-source", children:[
    H("header",{children:[h("h3",{children:title}),h("span",{className:"proof-mono proof-source-meta",children:meta})]}),
    h("dl",{children:rows.map(([name,value])=>row(name,value))}),
    h("div",{className:"proof-source-foot",children:kind})
  ]});
  return H("section", {ref, className:"proof-section", "aria-labelledby":"proof-heading", children:[
    H("div",{className:"proof-heading",children:[
      H("h2",{id:"proof-heading",children:["From promise",h("em",{children:"to proof."})]}),
      H("div",{className:"proof-intro",children:[
        h("p",{children:"Your pipeline deploys. Workflo is designed to check the outcome."}),
        h("a",{href:"#how-it-works",className:"proof-link",children:"Explore the process ↗"})
      ]})
    ]}),
    H("figure",{className:"proof-figure",children:[
      H("figcaption",{className:"proof-caption proof-mono",children:[h("span",{children:"Illustrative deployment · payments-api"}),h("span",{children:"Planned workflow"})]}),
      H("div",{className:"proof-workbench","data-outcome":outcome,children:[
        H("div",{className:"proof-inputs","data-proof-reveal":true,children:[
          source("Approved contract", "Before deploy", [["Image","sha256:8a2f…91ce"],["Rollout","3 / 3 ready"],["Deadline","15 minutes"]],"Versioned agreement"),
          source("Observed deployment","After deploy",[["Image",example.digest],["Rollout",example.ready],["Elapsed",example.time]],outcome==="inconclusive"?"Observation missing":"Read-only observer")
        ]}),
        H("div",{className:"proof-evaluator","data-proof-reveal":true,children:[
          h("div",{className:"proof-join", "aria-hidden":true}),
          H("div",{className:"proof-rulebox",children:[
            h("span",{className:"proof-mono",children:"Fixed rule"}),
            h("h3",{children:"Compare"}),
            h("dl",{children:[row("Digest",example.digestCheck),row("Window",example.windowCheck),row("Contract",example.check)]}),
            h("p",{children:"Same inputs. Same answer."})
          ]}),
          h("div",{className:"proof-arrow","aria-hidden":true})
        ]}),
        H("article",{className:"proof-receipt","data-proof-reveal":true, "aria-live":"polite",children:[
          H("header",{children:[h("span",{className:"proof-wordmark",children:"Workflo"}),h("span",{className:"proof-mono",children:"Evidence receipt"})]}),
          H("div",{className:"proof-result",children:[
            h("span",{className:"proof-mono",children:"Decision"}),
            h("h3",{children:example.label}),h("p",{children:example.reason})
          ]}),
          H("dl",{className:"proof-receipt-fields",children:[row("Resource","payments-api"),row("Facts",example.facts),row("Evidence",example.evidence)]}),
          H("footer",{children:[h("span",{className:"proof-seal","aria-hidden":true,children:"W"}),H("div",{children:[h("strong",{children:"Designed for offline verification"}),h("p",{children:"Illustration only · not a signed receipt"})]})]})
        ]})
      ]}),
      H("div",{className:"proof-controls",children:[
        h("span",{className:"proof-control-label",children:"Try a different outcome"}),
        h("div",{className:"proof-options",role:"group","aria-label":"Example deployment outcome",children:Object.entries(examples).map(([key,value])=>h("button",{type:"button","aria-pressed":outcome===key,onClick:()=>setOutcome(key),children:value.label},key))})
      ]})
    ]})
  ]});
}
