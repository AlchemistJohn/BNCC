import { currentUser } from "@/lib/server/auth";
import { stripeClient } from "@/lib/server/providers";
import { assertSameOrigin, errorResponse } from "@/lib/server/request";
import { requireEnv } from "@/lib/server/integrations";

export async function POST(request: Request) {
  try {
    assertSameOrigin(request); const user = await currentUser(); if (!user) throw new Error("Unauthorized");
    requireEnv("STRIPE_IDENTITY_RETURN_URL");
    const session = await stripeClient().identity.verificationSessions.create({ type: "document", metadata: { userId: user.id }, return_url: process.env.STRIPE_IDENTITY_RETURN_URL });
    return Response.json({ url: session.url });
  } catch (error) { return errorResponse(error); }
}
