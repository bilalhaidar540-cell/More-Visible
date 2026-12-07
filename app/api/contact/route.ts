/**
 * Contact form endpoint — validation-ready API route.
 *
 * ─────────────────────────────────────────────────────────────
 *  DEMO MODE: this route validates the payload and responds,
 *  but does NOT transmit the message anywhere. Wire up your
 *  email provider (Resend, SendGrid, Postmark), CRM, or webhook
 *  below, then set formDemoMode: false in data/site-config.ts.
 * ─────────────────────────────────────────────────────────────
 */
import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  service?: string;
  budget?: string;
  message?: string;
  consent?: boolean;
}

export async function POST(request: Request) {
  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request body." }, { status: 400 });
  }

  const errors: string[] = [];
  if (!payload.name || payload.name.trim().length < 2) errors.push("Name is required.");
  if (!payload.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email.trim()))
    errors.push("A valid email is required.");
  if (!payload.service) errors.push("Please select a service.");
  if (!payload.message || payload.message.trim().length < 12)
    errors.push("Please provide a short project description.");
  if (!payload.consent) errors.push("Privacy policy consent is required.");

  if (errors.length > 0) {
    return NextResponse.json({ ok: false, message: errors.join(" ") }, { status: 422 });
  }

  // ── Integration point ─────────────────────────────────────
  // Example (Resend):
  //   const resend = new Resend(process.env.RESEND_API_KEY);
  //   await resend.emails.send({ from: "…", to: "…", subject: …, text: … });
  //
  // Example (webhook / CRM):
  //   await fetch(process.env.CRM_WEBHOOK_URL!, { method: "POST", body: JSON.stringify(payload) });
  // ──────────────────────────────────────────────────────────

  return NextResponse.json({
    ok: true,
    message:
      "Form validated successfully. Note: this demo endpoint does not deliver messages yet — connect an email/CRM integration to start receiving enquiries.",
    received: {
      name: payload.name,
      email: payload.email,
      service: payload.service,
    },
  });
}

export async function GET() {
  return NextResponse.json({
    ok: true,
    message: "More Visible contact endpoint. Use POST to submit enquiries.",
  });
}
