import { currentUser } from "@/lib/server/auth";
import { errorResponse } from "@/lib/server/request";
import { requireEnv } from "@/lib/server/integrations";

export async function GET() {
  try {
    const user = await currentUser(); if (!user) throw new Error("Unauthorized");
    if (process.env.CREDIT_REPORT_REFERRAL_URL) return Response.json({ mode: "consumer-referral", provider: process.env.CREDIT_REPORT_VENDOR_NAME, url: process.env.CREDIT_REPORT_REFERRAL_URL });
    requireEnv("CREDIT_REPORT_API_URL", "CREDIT_REPORT_API_KEY");
    return Response.json({ mode: "api", provider: process.env.CREDIT_REPORT_VENDOR_NAME, configured: true });
  } catch (error) { return errorResponse(error); }
}
