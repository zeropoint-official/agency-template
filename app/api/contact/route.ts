import { Resend } from "resend";
import {
  adminEmailHtml,
  adminEmailText,
  leadEmailHtml,
  leadEmailText,
  type ContactPayload,
} from "@/lib/email-templates";

/**
 * POST /api/contact — receives the lead form, notifies the admins and
 * sends the lead a branded confirmation. The admin email is the one that
 * must not fail; the confirmation is best-effort.
 */

const FROM = process.env.CONTACT_FROM_EMAIL ?? "VIVIA <info@viviaagency.com>";
const ADMIN_TO = (process.env.CONTACT_ADMIN_EMAILS ?? "teran@terangilmette.com,akyriakouu@gmail.com")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

const MAX = { short: 200, long: 4000 } as const;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(v: unknown, max: number) {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  let raw: Record<string, unknown>;
  try {
    raw = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  // Honeypot — bots fill it, humans never see it. Pretend success.
  if (clean(raw.website, MAX.short)) {
    return Response.json({ ok: true });
  }

  const payload: ContactPayload = {
    name: clean(raw.name, MAX.short),
    business: clean(raw.business, MAX.short),
    email: clean(raw.email, MAX.short),
    phone: clean(raw.phone, MAX.short),
    services: Array.isArray(raw.services)
      ? raw.services.map((s) => clean(s, MAX.short)).filter(Boolean).slice(0, 10)
      : [],
    budget: clean(raw.budget, MAX.short),
    message: clean(raw.message, MAX.long),
  };

  if (!payload.name || !EMAIL_RE.test(payload.email)) {
    return Response.json(
      { error: "A name and a valid email are required." },
      { status: 400 }
    );
  }

  if (!process.env.RESEND_API_KEY) {
    console.error("RESEND_API_KEY is not set");
    return Response.json({ error: "Email is not configured." }, { status: 500 });
  }
  const resend = new Resend(process.env.RESEND_API_KEY);

  const who = payload.business
    ? `${payload.name} (${payload.business})`
    : payload.name;

  const admin = await resend.emails.send({
    from: FROM,
    to: ADMIN_TO,
    replyTo: payload.email,
    subject: `New lead — ${who}${payload.budget ? ` · ${payload.budget}` : ""}`,
    html: adminEmailHtml(payload),
    text: adminEmailText(payload),
  });

  if (admin.error) {
    console.error("Resend admin notification failed:", JSON.stringify(admin.error));
    return Response.json(
      { error: "Something went wrong sending your message. Please try again." },
      { status: 502 }
    );
  }

  const confirmation = await resend.emails.send({
    from: FROM,
    to: [payload.email],
    subject: "We got your message — VIVIA",
    html: leadEmailHtml(payload),
    text: leadEmailText(payload),
  });
  if (confirmation.error) {
    // The lead is already captured; log and move on.
    console.error("Resend lead confirmation failed:", JSON.stringify(confirmation.error));
  }

  return Response.json({ ok: true });
}
