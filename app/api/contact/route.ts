import { NextResponse } from "next/server";
import { siteConfig } from "@/data/site-config";
import { formatContactEmail, sendContactEmail } from "@/lib/contact-email";
import { allowContactAttempt } from "@/lib/contact-rate-limit";

export async function POST(request: Request) {
  // Read a bounded body even if the caller omits Content-Length.
  const maxBytes = 16 * 1024;
  const declaredLength = Number(request.headers.get("content-length") || 0);
  if (declaredLength > maxBytes) return NextResponse.json({ ok: false, message: "Request is too large." }, { status: 413 });
  let body: unknown;
  try {
    const reader = request.body?.getReader();
    if (!reader) throw new Error("Missing body");
    const decoder = new TextDecoder();
    let raw = "";
    let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxBytes) {
        await reader.cancel();
        return NextResponse.json({ ok: false, message: "Request is too large." }, { status: 413 });
      }
      raw += decoder.decode(value, { stream: true });
    }
    body = JSON.parse(raw + decoder.decode()) as unknown;
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request body." }, { status: 400 });
  }

  if (body === null || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ ok: false, message: "Invalid request body." }, { status: 400 });
  }

  const payload = body as Record<string, unknown>;
  // Hidden field should remain empty; reject bots rather than reporting a false success.
  if (payload.website !== undefined && payload.website !== "") {
    return NextResponse.json({ ok: false, message: "Unable to submit this enquiry." }, { status: 422 });
  }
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
  if (payload.subject !== undefined && typeof payload.subject !== "string") errors.push("Invalid subject.");

  for (const [key, limit] of Object.entries({ name: 100, email: 254, phone: 50, company: 200, service: 200, budget: 200, subject: 200, message: 5000 })) {
    const value = payload[key];
    if (typeof value === "string" && value.length > limit) errors.push(`${key} is too long.`);
  }

  if (errors.length > 0) {
    return NextResponse.json({ ok: false, message: errors.join(" ") }, { status: 422 });
  }

  // Only apply per-IP throttling when the hosting proxy supplies an address.
  // In-memory limits are best effort and do not replace a shared production WAF.
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (forwarded && forwarded.length <= 64 && !allowContactAttempt(forwarded)) {
    return NextResponse.json({ ok: false, message: "Too many enquiries. Please wait a few minutes and try again." }, { status: 429 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const unavailable = `We couldn't send your enquiry. Please email us directly at ${siteConfig.email}.`;
  if (!apiKey?.trim() || !from?.trim()) {
    console.error("[contact] Email delivery is not configured", {
      resendKeyConfigured: Boolean(apiKey?.trim()),
      senderConfigured: Boolean(from?.trim()),
    });
    return NextResponse.json({ ok: false, message: unavailable }, { status: 503 });
  }

  const { text, html } = formatContactEmail({
    name: (payload.name as string).trim(),
    email: (payload.email as string).trim(),
    phone: (payload.phone as string | undefined)?.trim(),
    company: (payload.company as string | undefined)?.trim(),
    service: (payload.service as string).trim(),
    budget: (payload.budget as string | undefined)?.trim(),
    subject: (payload.subject as string | undefined)?.trim(),
    message: (payload.message as string).trim(),
    submittedAt: new Date().toISOString(),
  });
  const sent = await sendContactEmail({ apiKey: apiKey.trim(), from: from.trim(), to: siteConfig.email, replyTo: (payload.email as string).trim(), text, html });
  if (!sent) return NextResponse.json({ ok: false, message: unavailable }, { status: 502 });

  return NextResponse.json({ ok: true, message: "Your enquiry has been accepted for delivery. Thank you for contacting us." });
}

export async function GET() {
  return NextResponse.json({
    ok: true,
    message: "More Visible contact endpoint. Use POST to submit enquiries.",
  });
}
