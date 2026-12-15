export function Brand({ className = "" }: { className?: string }) {
  return (
    <span className={"wf-brand " + className}>
      <svg viewBox="0 0 43 30" aria-hidden="true" fill="currentColor">
        <path d="M0 2h8l5 17 4-12 4 12-4 9H9zm15 0h8l5 17 6-17h8l-10 26h-8z" />
      </svg>
      <span data-decode="">Workflo</span>
    </span>
  );
}
export function Arrow({ angle = 0 }: { angle?: number }) {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      style={{ transform: "rotate(" + angle + "deg)" }}
    >
      <path d="M3 12h17m-7-7 7 7-7 7" />
    </svg>
  );
}
