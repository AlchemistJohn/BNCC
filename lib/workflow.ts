export const clientStages = [
  "LEAD",
  "PENDING_CONSULTATION",
  "CONSULTATION_COMPLETE",
  "QUOTE_READY",
  "QUOTE_ACCEPTED",
  "DISCLOSURE_PENDING",
  "AGREEMENT_PENDING",
  "PAYMENT_PENDING",
  "ONBOARDING_INCOMPLETE",
  "ACTIVE_RESTORATION",
  "CLOSED_NO_FIT",
] as const;

export type ClientStage = (typeof clientStages)[number];

export type WorkflowFacts = {
  consultationPaid: boolean;
  consultationCompleted: boolean;
  isFit: boolean | null;
  quotePublished: boolean;
  quoteAccepted: boolean;
  disclosureAcknowledged: boolean;
  agreementSigned: boolean;
  waitingPeriodSatisfied: boolean;
  packagePaymentConfirmed: boolean;
  intakeComplete: boolean;
  identityApproved: boolean;
  creditReportReceived: boolean;
};

export type PaymentPolicy = "DISCLOSURE_AND_AGREEMENT_BEFORE_PAYMENT";

export const paymentPolicy: PaymentPolicy = "DISCLOSURE_AND_AGREEMENT_BEFORE_PAYMENT";

export function nextStage(current: ClientStage, facts: WorkflowFacts): ClientStage {
  if (facts.isFit === false && ["CONSULTATION_COMPLETE", "QUOTE_READY"].includes(current)) return "CLOSED_NO_FIT";

  switch (current) {
    case "LEAD":
      return facts.consultationPaid ? "PENDING_CONSULTATION" : current;
    case "PENDING_CONSULTATION":
      return facts.consultationCompleted ? "CONSULTATION_COMPLETE" : current;
    case "CONSULTATION_COMPLETE":
      return facts.isFit && facts.quotePublished ? "QUOTE_READY" : current;
    case "QUOTE_READY":
      return facts.quoteAccepted ? "QUOTE_ACCEPTED" : current;
    case "QUOTE_ACCEPTED":
      return "DISCLOSURE_PENDING";
    case "DISCLOSURE_PENDING":
      return facts.disclosureAcknowledged ? "AGREEMENT_PENDING" : current;
    case "AGREEMENT_PENDING":
      return facts.agreementSigned && facts.waitingPeriodSatisfied ? "PAYMENT_PENDING" : current;
    case "PAYMENT_PENDING":
      return facts.packagePaymentConfirmed ? "ONBOARDING_INCOMPLETE" : current;
    case "ONBOARDING_INCOMPLETE":
      return facts.intakeComplete && facts.identityApproved && facts.creditReportReceived
        ? "ACTIVE_RESTORATION"
        : current;
    default:
      return current;
  }
}

export function advanceUntilBlocked(initial: ClientStage, facts: WorkflowFacts): ClientStage {
  let stage = initial;
  for (let count = 0; count < clientStages.length; count += 1) {
    const next = nextStage(stage, facts);
    if (next === stage) return stage;
    stage = next;
  }
  return stage;
}
