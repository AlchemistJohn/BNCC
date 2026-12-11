import { db } from "@/lib/server/db";
import { stripeClient } from "@/lib/server/providers";
import { requireEnv } from "@/lib/server/integrations";

export async function POST(request: Request) {
  requireEnv("STRIPE_WEBHOOK_SECRET");
  const signature = request.headers.get("stripe-signature");
  if (!signature) return Response.json({ error: "Missing signature" }, { status: 400 });
  try {
    const event = stripeClient().webhooks.constructEvent(await request.text(), signature, process.env.STRIPE_WEBHOOK_SECRET!);
    await db.webhookEvent.upsert({ where: { provider_externalId: { provider: "stripe", externalId: event.id } }, create: { provider: "stripe", externalId: event.id, eventType: event.type, processedAt: new Date() }, update: {} });
    return Response.json({ received: true });
  } catch { return Response.json({ error: "Invalid webhook" }, { status: 400 }); }
}
