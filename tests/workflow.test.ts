import assert from "node:assert/strict";
import test from "node:test";
import { advanceUntilBlocked, nextStage, type WorkflowFacts } from "../lib/workflow";

const emptyFacts: WorkflowFacts = {
  consultationPaid: false,
  consultationCompleted: false,
  isFit: null,
  quotePublished: false,
  quoteAccepted: false,
  disclosureAcknowledged: false,
  agreementSigned: false,
  waitingPeriodSatisfied: false,
  packagePaymentConfirmed: false,
  intakeComplete: false,
  identityApproved: false,
  creditReportReceived: false,
};

test("a lead cannot advance before the consultation payment", () => {
  assert.equal(nextStage("LEAD", emptyFacts), "LEAD");
});

test("the paid consultation remains separate from the package payment", () => {
  assert.equal(nextStage("LEAD", { ...emptyFacts, consultationPaid: true }), "PENDING_CONSULTATION");
});

test("an accepted quote advances to the disclosure gate", () => {
  assert.equal(nextStage("QUOTE_ACCEPTED", emptyFacts), "DISCLOSURE_PENDING");
});

test("package payment cannot bypass an unacknowledged disclosure", () => {
  const facts = {
    ...emptyFacts,
    agreementSigned: true,
    waitingPeriodSatisfied: true,
    packagePaymentConfirmed: true,
  };
  assert.equal(nextStage("DISCLOSURE_PENDING", facts), "DISCLOSURE_PENDING");
});

test("an acknowledged disclosure advances to the agreement gate", () => {
  assert.equal(
    nextStage("DISCLOSURE_PENDING", { ...emptyFacts, disclosureAcknowledged: true }),
    "AGREEMENT_PENDING",
  );
});

test("package payment is blocked until agreement and waiting period are satisfied", () => {
  const facts = { ...emptyFacts, agreementSigned: true, packagePaymentConfirmed: true };
  assert.equal(nextStage("AGREEMENT_PENDING", facts), "AGREEMENT_PENDING");
});

test("a fully satisfied client reaches active restoration", () => {
  const facts: WorkflowFacts = {
    consultationPaid: true,
    consultationCompleted: true,
    isFit: true,
    quotePublished: true,
    quoteAccepted: true,
    disclosureAcknowledged: true,
    agreementSigned: true,
    waitingPeriodSatisfied: true,
    packagePaymentConfirmed: true,
    intakeComplete: true,
    identityApproved: true,
    creditReportReceived: true,
  };
  assert.equal(advanceUntilBlocked("LEAD", facts), "ACTIVE_RESTORATION");
});

test("a no-fit consultation closes without creating a package payment step", () => {
  assert.equal(nextStage("CONSULTATION_COMPLETE", { ...emptyFacts, isFit: false }), "CLOSED_NO_FIT");
});
