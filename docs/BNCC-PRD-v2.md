# BNCC Inc. Client Portal & Operations Platform

## Product Requirements Document and Technical Architecture Specification

**Version:** 2.0  
**Date:** December 11, 2026  
**Status:** Development baseline - payment activation requires legal approval  
**Owners:** BNCC Leadership, Product, Engineering, and Compliance Counsel

> This document defines product and engineering requirements. It is not legal advice. Qualified counsel must approve service classifications, contracts, disclosures, cancellation calculations, and payment eligibility before production payment collection is enabled.

## 1. Revision Summary

Version 2.0 preserves the original BNCC platform vision while replacing the advance package-payment model with compliance-led service classification and completion-based billing.

Key changes:

- The $100 consultation is treated as a standalone service with its own scope, receipt, and deliverable.
- Automatic application of the $100 consultation payment as a credit toward credit-repair services is disabled by default.
- Every service SKU must be classified before it can be quoted or sold.
- Consumer credit-repair services require disclosure, contract, cancellation-period, performance, and completion-evidence gates.
- Credit-repair payment eligibility occurs only after the contracted service is fully performed and documented, subject to counsel-approved policy.
- Telemarketing or video-sales channels trigger an additional Telemarketing Sales Rule review.
- BNPL is disabled for consumer credit-repair SKUs unless counsel explicitly approves a compliant use case.
- State-specific requirements are modeled as policy inputs, not hard-coded assumptions.

## 2. Executive Summary

BNCC Inc. provides personal and business credit consulting, credit restoration, tradeline-related services, and business funding preparation. The platform will unify consultation booking, intake, compliance, quoting, service delivery, document management, client communication, status reporting, and eligible billing.

The central product principle is **no work or payment outside an auditable policy gate**. Staff must not begin a regulated service, and the platform must not request or collect payment, until all applicable requirements have been satisfied.

The platform will support three connected experiences:

1. A premium public BNCC website and consultation funnel.
2. A secure client portal for disclosures, agreements, intake, documents, progress, messaging, and eligible invoices.
3. A staff workspace for classification, consultations, quotes, reviews, service evidence, invoices, and audit oversight.

## 3. Product Goals

- Create one secure system of record for every client interaction.
- Reduce manual follow-up through event-driven reminders and status notifications.
- Prevent premature service work or payment collection through enforceable workflow gates.
- Give clients clear visibility into required actions and verified progress.
- Separate consumer credit repair from consultation, business consulting, and other service categories.
- Produce a defensible audit trail for disclosures, contracts, cancellations, service delivery, and billing.
- Preserve BNCC's premium near-black, navy, gold, cool-blue, and ivory brand system across every surface.

## 4. Non-Goals for the Initial Release

- Automated submission of disputes to credit bureaus without staff review.
- Storage of raw SSNs or monitoring credentials without an approved encryption and retention design.
- Live BNPL for consumer credit-repair services.
- Automatic legal classification of a service without a counsel-approved ruleset.
- Guarantees of score increases, deletions, funding approvals, or completion dates.

## 5. Users and Permissions

### 5.1 Prospective Client

- Review services and required disclosures.
- Book and pay for a standalone consultation.
- Receive consultation reminders and account activation.
- View a post-consultation proposal.

### 5.2 Active Client

- Complete disclosures, agreements, identity verification, and intake.
- View cancellation deadlines and submit a cancellation request.
- Upload and retrieve documents through signed URLs.
- View service milestones and completion evidence.
- Receive and pay only eligible invoices.
- Message BNCC staff and request separately classified services.

### 5.3 Consultant

- Conduct consultations and record recommendations.
- Select only approved service SKUs.
- Prepare proposals without overriding compliance policy.
- Record service work and submit completion evidence.
- Communicate with assigned clients.

### 5.4 Compliance Reviewer

- Maintain service-classification and jurisdiction rules.
- Approve contract and disclosure versions.
- Review exceptions and payment eligibility.
- Audit sales-channel, cancellation, and performance records.

### 5.5 Administrator

- Manage users, assignments, templates, integrations, and reporting.
- Access sensitive data only when explicitly authorized.
- Never alter immutable audit events or completed legal records.

## 6. Service Classification Model

Every quote item must reference a versioned Service SKU with one of the following classifications.

| Classification | Typical examples | Default payment behavior |
|---|---|---|
| Standalone consultation | Paid assessment and consultation deliverable | May be prepaid only after counsel approves the standalone scope and customer-facing language |
| Consumer credit repair | Personal credit restoration, dispute-related assistance, advice intended to improve consumer credit | No advance payment; payment locked until the contracted service is fully performed and evidenced |
| Business consulting | Entity setup, business-credit education, business funding preparation | Separate contract and policy; eligibility depends on actual scope and jurisdiction |
| Tradeline or add-on | Authorized-user, primary tradeline, monitoring, or related add-on | Mandatory counsel and processor review before activation |
| Non-billable | Education, free resources, internal review, or complimentary follow-up | No checkout or invoice |

Each SKU must store:

- Version and effective dates.
- Plain-language scope and deliverable.
- Classification and approving reviewer.
- Applicable jurisdictions.
- Allowed sales channels.
- Required disclosures and contract template.
- Cancellation rule.
- Definition of full performance.
- Required completion evidence.
- Permitted payment methods.
- Whether consultation credit is allowed.

## 7. Required Client Journey

### Stage 1: Consultation Booking

1. Prospect selects a calendar slot.
2. Platform displays the standalone consultation scope and refund terms.
3. Prospect pays the $100 consultation fee through a dedicated Stripe price and ledger category.
4. Successful webhook creates the client account in `PENDING_CONSULTATION`.
5. Calendar invitation and 24-hour and 1-hour reminders are dispatched.

**Controls:**

- Consultation receipt must not describe the payment as a deposit for restoration.
- Consultation revenue and later service revenue use separate ledger categories.
- The consultation payment cannot automatically reduce a consumer credit-repair invoice.

### Stage 2: Consultation Delivery

1. Consultant conducts the session.
2. Consultant records notes and delivers the defined consultation output.
3. Platform records `consultation_completed_at` and the deliverable reference.
4. Consultant marks the prospect as fit, no-fit, or requiring compliance review.

### Stage 3: Proposal and Classification

1. Consultant selects approved, versioned SKUs.
2. Platform calculates pricing but does not create a payable invoice.
3. Rules engine evaluates classification, client state, sales channel, and jurisdiction.
4. Unclassified or unsupported items place the proposal in `COMPLIANCE_HOLD`.
5. Client may accept the commercial proposal, but acceptance does not authorize service or payment.

### Stage 4: Disclosure and Contract

For consumer credit-repair services:

1. Platform presents the required consumer-rights disclosure before contract execution.
2. Client acknowledges receipt; the exact rendered version and timestamp are archived.
3. Platform generates a detailed service contract containing scope, payment terms, estimated performance period, organization details, cancellation language, and required forms.
4. Client signs electronically.
5. Platform provides downloadable copies of every signed document.
6. Status becomes `COOLING_OFF` and a jurisdiction-aware cancellation deadline is calculated.

### Stage 5: Cooling-Off Period

- No regulated service work may begin before the applicable deadline.
- No credit-repair payment may be requested or collected.
- Client can cancel in the portal or through any permitted written channel.
- Cancellation immediately locks service tasks and records an immutable event.
- Business-day calculations must use a counsel-approved calendar policy.

### Stage 6: Intake and KYC

Intake may be collected only to the extent counsel and privacy review permit during each stage.

- Legal name, contact details, and address history.
- Government photo ID and proof of address.
- Credit-report upload or approved monitoring-vendor workflow.
- Consent and purpose records for each sensitive field.

Sensitive values are encrypted at field level. UI displays only masked values. Application logs must never contain SSNs, full identification numbers, report credentials, or document contents.

### Stage 7: Service Delivery

After all gates pass, status becomes `SERVICE_ACTIVE`.

- Staff work from defined service tasks tied to the contract version.
- Every material action records actor, time, client, service, and evidence.
- Milestones notify the client without promising a result.
- Dispute-related actions require staff review and confirmation that the disputed information is believed inaccurate, incomplete, or unverifiable.

### Stage 8: Completion and Payment Eligibility

1. Consultant submits the required completion evidence.
2. A separate reviewer verifies that the contracted service is fully performed.
3. Rules engine evaluates CROA, sales-channel, state, contract, cancellation, evidence, refund, and processor conditions.
4. Eligible services enter `PAYMENT_ELIGIBLE` and may generate an invoice.
5. Ineligible services remain locked with a human-readable reason.
6. Stripe checkout or payment collection is created only after eligibility is recorded.

For telemarketed credit-repair services, the rules engine must support the additional results-documentation and timing requirements approved by counsel. No developer or administrator may bypass this through the UI.

### Stage 9: Ongoing Service and Add-Ons

- Additional work requires a new or amended classified SKU and its applicable gates.
- A one-click request creates a lead for review, not an immediate charge.
- Recurring billing is disabled for consumer credit repair unless counsel approves a specific model.

## 8. State Machine

Primary states:

`LEAD -> CONSULTATION_PAYMENT_PENDING -> PENDING_CONSULTATION -> CONSULTATION_COMPLETE -> PROPOSAL_DRAFT -> COMPLIANCE_REVIEW -> PROPOSAL_READY -> DISCLOSURE_PENDING -> CONTRACT_PENDING -> COOLING_OFF -> INTAKE_PENDING -> SERVICE_ACTIVE -> COMPLETION_REVIEW -> PAYMENT_ELIGIBLE -> INVOICED -> PAID -> CLOSED`

Terminal and exception states:

- `CLOSED_NO_FIT`
- `CLIENT_CANCELLED`
- `COMPLIANCE_HOLD`
- `PAYMENT_BLOCKED`
- `REFUND_REVIEW`
- `SERVICE_SUSPENDED`

Every transition requires an actor, timestamp, reason, prior state, new state, and idempotency key. Transitions triggered by external systems must be safe to replay.

## 9. Client Portal Modules

### 9.1 Action Center

- Shows only tasks available in the current state.
- Explains why later stages are locked.
- Displays cancellation deadlines and payment eligibility without legal jargon.

### 9.2 Progress and Service Tracker

- Shows service phase, completed actions, current review state, and next expected update.
- Tracks bureau scores and account items only when data provenance is known.
- Clearly distinguishes client-reported, vendor-supplied, and BNCC-reviewed information.

### 9.3 Document Vault

- Stores disclosures, contracts, cancellation forms, IDs, bureau letters, reports, strategy documents, and completion evidence.
- Uses private object storage, signed URLs, malware scanning, and retention labels.
- Supports OCR metadata without sending restricted documents to unapproved services.

### 9.4 Messaging

- Persistent client/staff threads with delivery and read status.
- Approved email-to-portal synchronization.
- Sensitive data warnings and attachment controls.

### 9.5 Billing

- Separates consultation receipts, eligible service invoices, refunds, and adjustments.
- Never displays a payment button until policy returns `ALLOW`.
- Shows why an invoice exists and which completed service it covers.

### 9.6 Service Requests

- Catalog entries use approved copy and classification.
- Requesting a service creates a review task, not an immediate invoice.

## 10. Staff Workspace Modules

- Pipeline segmented by compliance state rather than sales status alone.
- Consultation scheduling and notes.
- Versioned SKU and proposal builder.
- Disclosure, contract, and cancellation monitoring.
- KYC and document review queues.
- Service task and evidence workspace.
- Completion review and payment-eligibility queue.
- Messaging, notification history, and audit viewer.
- Exception dashboard with no direct policy bypass.

## 11. Payment and Ledger Architecture

### 11.1 Stripe Separation

- Dedicated consultation products and prices.
- Separate post-performance service invoices.
- Webhook signature verification and durable idempotency.
- No client-supplied amount or SKU classification trusted from the browser.
- Server creates checkout only from an approved payment-eligibility record.

### 11.2 Consultation Credit

Default policy is `DISABLED` for consumer credit repair. If counsel later approves a credit:

- It must be represented as an explicit, versioned policy.
- It must not convert the consultation fee into an advance payment.
- Contract, invoice, receipt, and ledger treatment must be approved together.

### 11.3 BNPL

- Disabled for `CONSUMER_CREDIT_REPAIR` by default.
- Requires service classification approval, processor/MCC eligibility, and legal sign-off.
- Fallback is not an advance split-payment plan; fallback must also pass payment policy.

### 11.4 Ledger

Ledger entries are immutable and categorized as consultation payment, completed-service invoice, payment, refund, adjustment, or credit. Corrections use compensating entries rather than edits.

## 12. Compliance Decision Engine

Inputs:

- Service SKU and version.
- Classification.
- Client jurisdiction.
- Sales and communication channels.
- Disclosure and contract versions.
- Signature and cancellation timestamps.
- Service start and completion evidence.
- Telemarketing applicability decision.
- Processor and payment-method eligibility.

Outputs:

- `ALLOW_SERVICE_START`
- `BLOCK_SERVICE_START`
- `ALLOW_PAYMENT`
- `BLOCK_PAYMENT`
- `REQUIRE_HUMAN_REVIEW`

Every decision stores the ruleset version and human-readable reasons. Policy changes affect new decisions and never rewrite historical results.

## 13. Recommended Technical Architecture

| Layer | Selected direction | Responsibility |
|---|---|---|
| Web application | Next.js with TypeScript | Public site, client portal, staff workspace, server endpoints |
| Database | PostgreSQL with Prisma | Relational records, workflow state, policy decisions, audit metadata |
| Authentication | Clerk or Auth0 after vendor review | MFA, session management, identity lifecycle |
| Authorization | Application RBAC plus resource scopes | Client isolation, staff assignment, compliance and admin privileges |
| Payments | Stripe Billing, Checkout, and webhooks | Consultation payment and eligible post-performance invoices |
| Scheduling | Cal.com or Calendly | Consultation availability, booking, and reminders |
| E-signature | BoldSign or Dropbox Sign | Versioned agreements, signatures, and archived PDFs |
| Files | Private AWS S3 or GCP Cloud Storage | Encrypted documents and signed access URLs |
| Notifications | Resend/SendGrid and Twilio | Transactional email and SMS |
| Secrets and keys | Cloud KMS plus managed secrets | Field encryption and key rotation |
| Observability | Structured logs, metrics, and alerts | Operational monitoring without sensitive payloads |

## 14. Core Data Model

Required entities:

- `User`, `ClientProfile`, `StaffAssignment`, and `RoleGrant`.
- `ServiceSku`, `ServiceSkuVersion`, and `ServiceClassification`.
- `Consultation`, `Proposal`, `QuoteItem`, and `ContractedService`.
- `DisclosureReceipt`, `Agreement`, `CancellationWindow`, and `CancellationRequest`.
- `IntakeSubmission`, `Document`, and `DocumentReview`.
- `ServiceTask`, `Milestone`, `CompletionEvidence`, and `CompletionReview`.
- `PolicyRuleset`, `PolicyDecision`, and `ComplianceException`.
- `Invoice`, `Payment`, `Refund`, and immutable `LedgerEntry`.
- `Conversation`, `Message`, `Notification`, `WebhookEvent`, and `AuditEvent`.

## 15. Security and Privacy Requirements

- TLS 1.3 where supported and modern secure transport everywhere.
- AES-256 or equivalent managed encryption at rest.
- Field-level encryption for SSNs, identification numbers, and approved credentials.
- MFA for staff; step-up authentication for sensitive actions.
- Least-privilege RBAC and resource-level client isolation.
- Private storage with short-lived signed URLs.
- Malware scanning and MIME validation for uploads.
- No sensitive PII in logs, analytics, error messages, or webhook payload retention.
- Configurable retention and deletion schedules approved by counsel.
- Key rotation, encrypted backups, restore testing, and incident response procedures.
- Complete access audit for sensitive records.

## 16. Integration and Webhook Requirements

- Verify provider signatures before processing.
- Persist the external event ID before side effects.
- Enforce unique provider/event constraints.
- Return success for already-processed events.
- Queue retriable work and quarantine poison events.
- Reconcile provider state through scheduled jobs.
- Never advance compliance state solely from an unverified client callback.

## 17. Notifications

Required events include:

- Consultation confirmation and reminders.
- Proposal available.
- Disclosure and contract action required.
- Cooling-off period started and completed.
- Document approved or rejected.
- Service milestone posted.
- Completion under review.
- Invoice available after payment eligibility.
- Payment receipt, refund, or failed eligible payment.

Marketing consent and transactional messaging must be stored separately.

## 18. Reporting and Audit

Dashboards must show:

- Clients by compliance and service state.
- Upcoming cancellation deadlines.
- Service starts blocked by missing requirements.
- Completion reviews awaiting approval.
- Payment attempts blocked by policy.
- Webhook failures and reconciliation differences.
- Sensitive-data access and administrative changes.

Audit exports must exclude encrypted secrets and minimize PII.

## 19. MVP Delivery Plan

### Phase 1: Foundation

- Brand-aligned public, client, and staff shells.
- Authentication and role model.
- PostgreSQL schema and workflow engine.
- Versioned SKU classification and audit events.

### Phase 2: Consultation

- Scheduling integration.
- Standalone consultation checkout.
- Account activation, reminders, notes, and deliverable record.

### Phase 3: Compliance Onboarding

- Proposal builder.
- Disclosure and e-signature integration.
- Cancellation-period engine.
- Intake, KYC review, and private document storage.

### Phase 4: Service Operations

- Service tasks, milestones, client progress, and messaging.
- Completion evidence and independent review.

### Phase 5: Eligible Billing

- Policy decision engine.
- Post-performance invoice generation.
- Ledger, receipts, refunds, and reconciliation.
- Production payment activation only after written approval.

### Phase 6: Add-Ons and Optimization

- Approved service-request catalog.
- Reporting, OCR, email sync, and automation enhancements.
- BNPL only for approved classifications.

## 20. Acceptance Criteria

- A consumer credit-repair invoice cannot be created before an `ALLOW_PAYMENT` decision.
- A service task cannot start before all disclosure, contract, cancellation, and intake gates pass.
- A cancelled client cannot receive new service activity or payment requests for unperformed work.
- Duplicate webhooks cannot duplicate payments, credits, invoices, or state transitions.
- Every policy decision is reproducible from stored inputs and a versioned ruleset.
- Every signed document and disclosure is downloadable and tamper-evident.
- Sensitive values are encrypted, masked, and absent from logs.
- Client data is isolated from other clients.
- All user-facing screens follow the BNCC digital brand guidelines and accessibility requirements.

## 21. Decisions Required Before Production Payments

BNCC leadership and qualified counsel must approve:

1. The exact standalone $100 consultation scope and payment language.
2. Whether any consultation credit is permitted and how it is represented.
3. Classification of every initial SKU.
4. State-specific registration, bonding, contract, disclosure, cancellation, and billing requirements.
5. When phone, SMS, or videoconference activity triggers telemarketing rules.
6. The definition of full performance and required evidence for each contracted service.
7. Whether any recurring, installment, stored-payment-method, or BNPL structure is permitted.
8. Retention rules for credit reports, IDs, SSNs, credentials, messages, and audit evidence.

Until these decisions are represented in an approved ruleset, the production policy must return `BLOCK_PAYMENT` for consumer credit-repair services.

## 22. Authoritative Compliance References

- U.S. Code, 15 U.S.C. Section 1679a, definitions: https://uscode.house.gov/us/usc/119-118/t15/s1679a/
- U.S. Code, 15 U.S.C. Section 1679b, prohibited practices and payment in advance: https://uscode.house.gov/us/usc/119-118/t15/s1679b/
- U.S. Code, 15 U.S.C. Sections 1679c-1679e, disclosures, contracts, and cancellation: https://uscode.house.gov/us/usc/119-149/t15/chapter41-subchapterII-A.html
- Consumer Financial Protection Bureau, credit repair and telemarketing payment guidance: https://www.consumerfinance.gov/ask-cfpb/what-is-the-difference-between-credit-counseling-and-debt-settlement-debt-consolidation-or-credit-repair-en-1449/
- Consumer Financial Protection Bureau, Credit Repair Cloud enforcement action: https://www.consumerfinance.gov/enforcement/actions/daniel-a-rosen-inc-dba-credit-repair-cloud-and-daniel-rosen/

The compliance references establish a federal baseline. State law and the facts of BNCC's services, marketing, sales channels, and contracts may impose additional requirements.
