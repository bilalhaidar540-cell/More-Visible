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
    if (!response.ok) return false;
    const result: unknown = await response.json();
    return typeof result === "object" && result !== null && "id" in result && typeof result.id === "string" && result.id.length > 0;
  } catch {
    return false;
  }
}
