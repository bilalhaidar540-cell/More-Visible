/** Server-only email formatting and delivery. Never include provider credentials in client code. */
export interface ContactEmailDetails {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service: string;
  budget?: string;
  subject?: string;
  message: string;
  submittedAt: string;
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]!);
}

export function formatContactEmail(details: ContactEmailDetails): { text: string; html: string } {
  const fields: [string, string][] = [
    ["Name", details.name], ["Email", details.email], ["Phone", details.phone || "Not provided"],
    ["Company", details.company || "Not provided"], ["Service", details.service],
    ["Budget", details.budget || "Not provided"], ["Subject", details.subject || "Not provided"],
    ["Submitted (UTC)", details.submittedAt],
  ];
  const text = `${fields.map(([label, value]) => `${label}: ${value}`).join("\n")}\n\nEnquiry message:\n${details.message}`;
  const rows = fields.map(([label, value]) => `<tr><td style="padding:8px 12px;color:#666;font-weight:600;vertical-align:top">${escapeHtml(label)}</td><td style="padding:8px 12px;color:#171717;overflow-wrap:anywhere">${escapeHtml(value)}</td></tr>`).join("");
  const html = `<div style="font-family:Arial,sans-serif;color:#171717;max-width:640px;margin:auto"><div style="background:#171717;color:#fff;padding:24px"><strong style="font-size:20px">More <span style="color:#ff3548">Visible</span></strong><p style="margin:8px 0 0">New website enquiry</p></div><div style="padding:20px;border:1px solid #e8e8e8"><table style="border-collapse:collapse;width:100%;font-size:14px">${rows}</table><h2 style="font-size:16px;margin:24px 0 8px">Enquiry message</h2><p style="white-space:pre-wrap;line-height:1.6;overflow-wrap:anywhere">${escapeHtml(details.message)}</p></div></div>`;
  return { text, html };
}

export async function sendContactEmail({ apiKey, from, to, replyTo, text, html }: {
  apiKey: string;
  from: string;
  to: string;
  replyTo: string;
  text: string;
  html: string;
}): Promise<boolean> {
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], reply_to: replyTo, subject: "New enquiry from More Visible", text, html }),
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) {
      // Resend error responses normally include a name and message. Do not log
      // submitted content, addresses, or credentials from an untrusted response.
      let code = "unknown";
      let message = "No provider error details available.";
      try {
        const error: unknown = await response.json();
        if (typeof error === "object" && error !== null) {
          if ("name" in error && typeof error.name === "string" && /^[a-z0-9_]{1,80}$/i.test(error.name)) code = error.name;
          if ("message" in error && typeof error.message === "string") {
            message = error.message
              .split(apiKey).join("[redacted]")
              .split(from).join("[redacted]")
              .split(text).join("[redacted]")
              .split(html).join("[redacted]")
              .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, "[email]")
              .replace(/re_[A-Za-z0-9_-]+/g, "[redacted]")
              .replace(/[\r\n\t\x00-\x1f]/g, " ")
              .slice(0, 300);
          }
        }
      } catch {
        // A non-JSON rejection still carries a useful HTTP status.
      }
      console.error("[contact] Resend rejected enquiry", { status: response.status, code, message });
      return false;
    }
    const result: unknown = await response.json();
    const accepted = typeof result === "object" && result !== null && "id" in result && typeof result.id === "string" && result.id.length > 0;
    if (!accepted) console.error("[contact] Resend returned success without an acceptance ID", { status: response.status });
    return accepted;
  } catch (error) {
    // Keep network/timeout diagnostics, but do not log request data or tokens.
    const kind = error instanceof Error && (error.name === "TimeoutError" || error.name === "AbortError") ? "timeout" : "network_or_invalid_response";
    console.error("[contact] Resend request failed", { kind });
    return false;
  }
}
