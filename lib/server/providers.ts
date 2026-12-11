import "server-only";
import Stripe from "stripe";
import { requireEnv } from "@/lib/server/integrations";

export async function createCalBooking(input: { start: string; name: string; email: string; timeZone: string }) {
  requireEnv("CALCOM_API_KEY", "CALCOM_EVENT_TYPE_ID");
  const response = await fetch("https://api.cal.com/v2/bookings", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.CALCOM_API_KEY}`, "cal-api-version": "2024-08-13", "content-type": "application/json" },
    body: JSON.stringify({ start: input.start, attendee: { name: input.name, email: input.email, timeZone: input.timeZone, language: "en" }, eventTypeId: Number(process.env.CALCOM_EVENT_TYPE_ID) }),
  });
  if (!response.ok) throw new Error(`Scheduling provider rejected the booking (${response.status})`);
  return response.json();
}

export async function sendEmail(input: { to: string; subject: string; html: string }) {
  requireEnv("RESEND_API_KEY", "EMAIL_FROM");
  const response = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "content-type": "application/json" }, body: JSON.stringify({ from: process.env.EMAIL_FROM, ...input }) });
  if (!response.ok) throw new Error(`Email provider rejected the message (${response.status})`);
  return response.json();
}

export async function sendSms(input: { to: string; body: string }) {
  requireEnv("TWILIO_ACCOUNT_SID", "TWILIO_AUTH_TOKEN", "TWILIO_FROM_NUMBER");
  const sid = process.env.TWILIO_ACCOUNT_SID!;
  const body = new URLSearchParams({ To: input.to, From: process.env.TWILIO_FROM_NUMBER!, Body: input.body });
  const response = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`, { method: "POST", headers: { Authorization: `Basic ${Buffer.from(`${sid}:${process.env.TWILIO_AUTH_TOKEN}`).toString("base64")}`, "content-type": "application/x-www-form-urlencoded" }, body });
  if (!response.ok) throw new Error(`SMS provider rejected the message (${response.status})`);
  return response.json();
}

export async function createSignatureRequest(input: { name: string; email: string }) {
  requireEnv("BOLDSIGN_API_KEY", "BOLDSIGN_TEMPLATE_ID");
  const response = await fetch("https://api.boldsign.com/v1/template/send", { method: "POST", headers: { "X-API-KEY": process.env.BOLDSIGN_API_KEY!, "content-type": "application/json" }, body: JSON.stringify({ templateId: process.env.BOLDSIGN_TEMPLATE_ID, roles: [{ roleIndex: 1, signerName: input.name, signerEmail: input.email }], title: "BNCC service agreement", message: "Please review and sign your BNCC service agreement." }) });
  if (!response.ok) throw new Error(`E-signature provider rejected the request (${response.status})`);
  return response.json();
}

export function stripeClient() {
  requireEnv("STRIPE_SECRET_KEY");
  return new Stripe(process.env.STRIPE_SECRET_KEY!);
}
