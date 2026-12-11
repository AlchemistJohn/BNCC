import "server-only";

const yes = (name: string) => Boolean(process.env[name]?.trim());
const on = (name: string) => process.env[name] === "true";

export function integrationStatus() {
  return {
    database: { configured: yes("DATABASE_URL"), mode: "PostgreSQL" },
    storage: { configured: yes("S3_ENDPOINT") && yes("S3_BUCKET") && yes("S3_ACCESS_KEY_ID") && yes("S3_SECRET_ACCESS_KEY"), mode: "private S3-compatible" },
    scheduling: { configured: (yes("CALCOM_API_KEY") && yes("CALCOM_EVENT_TYPE_ID")) || yes("NEXT_PUBLIC_CALCOM_BOOKING_URL"), provider: "Cal.com" },
    eSignature: { configured: yes("BOLDSIGN_API_KEY") && yes("BOLDSIGN_TEMPLATE_ID"), provider: "BoldSign" },
    email: { configured: yes("RESEND_API_KEY") && yes("EMAIL_FROM"), provider: "Resend" },
    sms: { configured: yes("TWILIO_ACCOUNT_SID") && yes("TWILIO_AUTH_TOKEN") && yes("TWILIO_FROM_NUMBER"), provider: "Twilio" },
    identity: { configured: yes("STRIPE_SECRET_KEY") && yes("STRIPE_IDENTITY_RETURN_URL"), provider: "Stripe Identity" },
    creditReport: { configured: yes("CREDIT_REPORT_REFERRAL_URL") || (yes("CREDIT_REPORT_API_URL") && yes("CREDIT_REPORT_API_KEY")), provider: process.env.CREDIT_REPORT_VENDOR_NAME || "unselected" },
    payments: { configured: on("PAYMENTS_ENABLED") && yes("STRIPE_SECRET_KEY") && yes("CONSULTATION_STRIPE_PRICE_ID"), provider: "Stripe Checkout", policy: "standalone consultation only" },
    bnpl: { configured: false, requested: on("BNPL_ENABLED"), policy: "blocked pending provider and legal approval" },
  };
}

export function requireEnv(...names: string[]) {
  const missing = names.filter((name) => !process.env[name]?.trim());
  if (missing.length) throw new Error(`Integration not configured: ${missing.join(", ")}`);
}
