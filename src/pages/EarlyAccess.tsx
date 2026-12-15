import { useRef, useState, type FormEvent } from "react";
import { Frame } from "./Frame";
import { Arrow } from "../landing/Brand";
export function Intake({ contact = false }: { contact?: boolean }) {
  const [status, set] = useState<"idle" | "pending" | "success" | "error">("idle");
  const [message, write] = useState("");
  const note = useRef<HTMLDivElement>(null);
  const kind = contact ? "contact" : "early-access";
  function report(result: "success" | "error", msg: string) {
    set(result);
    write(msg);
    requestAnimationFrame(() => note.current?.focus());
  }
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "pending") return;
    const fields = new FormData(e.currentTarget);
    const data = Object.fromEntries(Array.from(fields, ([key, v]) => [key, String(v).trim()]));
    if (data.name.length < 2 || (!contact && data.company.length < 2))
      return report("error", "Enter at least two characters for each required name.");
    if (contact ? data.message.length < 10 : data.useCase.length < 20)
      return report(
        "error",
        contact
          ? "Write at least 10 characters in your message."
          : "Describe your use case in at least 20 characters.",
      );
    set("pending");
    write("");
    try {
      const response = await fetch("/api/v1/" + kind, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, consentToReply: fields.has("consentToReply") }),
        signal: AbortSignal.timeout(15000),
      });
      if (response.status === 400 || response.status === 413)
        return report("error", "Check your email, field lengths and consent, then try again.");
      if (response.status === 429)
        return report("error", "Too many requests. Please wait a few minutes before trying again.");
      if (response.status !== 202) throw Error();
      const received = await response.json();
      if (
        received.accepted !== true ||
        typeof received.reference !== "string" ||
        !received.reference.trim()
      )
        throw Error();
      report(
        "success",
        (contact ? "Message received." : "Request received.") + " Reference " + received.reference,
      );
    } catch {
      report("error", "We couldn’t confirm delivery. Your entries are still here. Please try again later.");
    }
  }
  return (
    <div className="intake">
      <div ref={note} role={status === "error" ? "alert" : "status"} tabIndex={-1}>
        {message}
      </div>
      {status !== "success" ? (
        <form onSubmit={submit} aria-busy={status === "pending"}>
          <input name="website" tabIndex={-1} hidden autoComplete="off" />
          <label>
            Full name
            <input name="name" autoComplete="name" minLength={2} maxLength={120} required />
          </label>
          <label>
            Work email
            <input name="email" type="email" autoComplete="email" maxLength={254} required />
          </label>
          <label>
            Organization{contact ? " (optional)" : ""}
            <input
              name="company"
              autoComplete="organization"
              minLength={contact ? 0 : 2}
              maxLength={160}
              required={!contact}
            />
          </label>
          <label>
            Role (optional)
            <input name="role" autoComplete="organization-title" maxLength={120} />
          </label>
          {contact ? (
            <>
              <label className="full">
                Topic
                <select name="inquiryType">
                  {["product", "security", "partnership", "privacy", "other"].map((v) => (
                    <option key={v} value={v}>
                      {v[0].toUpperCase() + v.slice(1)}
                    </option>
                  ))}
                </select>
              </label>
              <label className="full">
                Message · 10 characters minimum
                <textarea name="message" minLength={10} maxLength={5000} required />
              </label>
            </>
          ) : (
            <>
              <label>
                Engineering team size
                <select name="teamSize" defaultValue="" required>
                  <option disabled value="">
                    Choose size
                  </option>
                  {["1", "2-5", "6-20", "21-50", "51-200", "200+"].map((n) => (
                    <option key={n}>{n}</option>
                  ))}
                </select>
              </label>
              <label>
                Current tools (optional)
                <input name="workflow" maxLength={2000} />
              </label>
              <label className="full">
                What should Workflo verify? · 20 characters minimum
                <textarea name="useCase" minLength={20} maxLength={3000} required />
              </label>
            </>
          )}
          <label className="full consent">
            <input type="checkbox" name="consentToReply" required />I agree that Workflo may contact me
            about this {contact ? "message" : "request"}.
          </label>
          <p className="full">Please leave out credentials, source code and customer data.</p>
          <button className="action" disabled={status === "pending"}>
            {status === "pending" ? "Sending…" : contact ? "Send message" : "Request access"}
            <Arrow angle={-45} />
          </button>
        </form>
      ) : (
        <button
          className="action"
          onClick={() => {
            write("");
            set("idle");
          }}
        >
          Start another {contact ? "message" : "request"}
        </button>
      )}
    </div>
  );
}
export function EarlyAccess() {
  return (
    <Frame
      label="Request access"
      title="Bring a run to review."
      lead="Tell us what your team needs to verify and where the work runs. We’ll use these details to assess your early access request."
    >
      <Intake />
    </Frame>
  );
}
