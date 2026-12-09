import { NextResponse } from "next/server";
import { siteConfig } from "@/data/site-config";
import { sendContactEmail } from "@/lib/contact-email";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request body." }, { status: 400 });
  }

  if (body === null || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ ok: false, message: "Invalid request body." }, { status: 400 });
  }

  const payload = body as Record<string, unknown>;
  const errors: string[] = [];
  if (typeof payload.name !== "string" || payload.name.trim().length < 2) errors.push("Name is required.");
  if (typeof payload.email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email.trim()))
    errors.push("A valid email is required.");
  if (typeof payload.service !== "string" || !payload.service.trim()) errors.push("Please select a service.");
  if (typeof payload.message !== "string" || payload.message.trim().length < 12)
    errors.push("Please provide a short project description.");
  if (payload.consent !== true) errors.push("Privacy policy consent is required.");
  if (payload.phone !== undefined && (typeof payload.phone !== "string" || (payload.phone.trim() && !/^[+\d][\d\s\-()]{6,}$/.test(payload.phone.trim()))))
    errors.push("Please enter a valid phone number.");
  if (payload.company !== undefined && typeof payload.company !== "string") errors.push("Invalid company.");
  if (payload.budget !== undefined && typeof payload.budget !== "string") errors.push("Invalid budget.");

  for (const [key, limit] of Object.entries({ name: 100, email: 254, phone: 50, company: 200, service: 200, budget: 200, message: 5000 })) {
    const value = payload[key];
    if (typeof value === "string" && value.length > limit) errors.push(`${key} is too long.`);
  }

  if (errors.length > 0) {
    return NextResponse.json({ ok: false, message: errors.join(" ") }, { status: 422 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const unavailable = `We couldn't send your enquiry. Please email us directly at ${siteConfig.email}.`;
  if (!apiKey || !from) {
    return NextResponse.json({ ok: false, message: unavailable }, { status: 503 });
  }

  const text = [
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    `Phone: ${payload.phone || "Not provided"}`,
    `Company: ${payload.company || "Not provided"}`,
    `Service: ${payload.service}`,
    `Budget: ${payload.budget || "Not provided"}`,
    "",
    "Project description:",
    payload.message,
  ].join("\n");
  const sent = await sendContactEmail({ apiKey, from, to: siteConfig.email, replyTo: (payload.email as string).trim(), text });
  if (!sent) return NextResponse.json({ ok: false, message: unavailable }, { status: 502 });

  return NextResponse.json({ ok: true, message: "Your enquiry has been sent. Thank you for contacting us." });
}

export async function GET() {
  return NextResponse.json({
    ok: true,
    message: "More Visible contact endpoint. Use POST to submit enquiries.",
  });
}
