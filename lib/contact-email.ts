/** Send an enquiry via Resend. Credentials and sender are server-side only. */
export async function sendContactEmail({ apiKey, from, to, replyTo, text }: {
  apiKey: string;
  from: string;
  to: string;
  replyTo: string;
  text: string;
}): Promise<boolean> {
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], reply_to: replyTo, subject: "New enquiry from More Visible", text }),
      signal: AbortSignal.timeout(10000),
    });
    return response.ok;
  } catch {
    return false;
  }
}
