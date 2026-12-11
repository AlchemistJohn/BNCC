import { currentUser } from "@/lib/server/auth";
import { stripeClient } from "@/lib/server/providers";
import { assertSameOrigin, errorResponse } from "@/lib/server/request";
import { requireEnv } from "@/lib/server/integrations";

export async function POST(request: Request) {
  try {
    assertSameOrigin(request); const user = await currentUser(); if (!user) throw new Error("Unauthorized");
    if (process.env.PAYMENTS_ENABLED !== "true") throw new Error("Payments are not configured");
    if (process.env.BNPL_ENABLED === "true") throw new Error("BNPL is blocked pending provider and legal approval");
    requireEnv("CONSULTATION_STRIPE_PRICE_ID", "APP_URL");
    const checkout = await stripeClient().checkout.sessions.create({ mode: "payment", customer_email: user.email, line_items: [{ price: process.env.CONSULTATION_STRIPE_PRICE_ID, quantity: 1 }], success_url: `${process.env.APP_URL}/portal?payment=success`, cancel_url: `${process.env.APP_URL}/portal?payment=cancelled`, metadata: { userId: user.id, classification: "STANDALONE_CONSULTATION" } });
    return Response.json({ url: checkout.url });
  } catch (error) { return errorResponse(error); }
}
