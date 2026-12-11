"use client";

import { useMemo, useState } from "react";
import { PortalShell } from "@/components/portal-shell";
import { createDemoId, type PipelineStage, useDemoStore } from "@/lib/demo-store";

const stages: PipelineStage[] = ["Consultations", "Quote review", "Onboarding", "Active restoration"];

export default function AdminPage() {
  const { state, update, reset } = useDemoStore();
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState("jordan-miller");
  const [showQuote, setShowQuote] = useState(false);
  const [staffMessage, setStaffMessage] = useState("");
  const selected = state.clients.find((client) => client.id === selectedId) ?? state.clients[0];
  const visibleClients = useMemo(() => state.clients.filter((client) => client.name.toLowerCase().includes(query.toLowerCase())), [state.clients, query]);
  const activeCount = state.clients.filter((client) => client.stage === "Active restoration").length;
  const reviewCount = state.clients.filter((client) => client.onboarding.identitySubmitted && !client.onboarding.identityApproved).length;
  const openQuoteTotal = state.clients.reduce((sum, client) => sum + (client.quote && client.quote.status !== "Accepted" ? client.quote.amount : 0), 0);

  const updateSelected = (transform: (client: typeof selected) => typeof selected) => update((current) => ({ ...current, clients: current.clients.map((client) => client.id === selected.id ? transform(client) : client) }));
  const approveIdentity = () => updateSelected((client) => ({ ...client, updatedAt: "Just now", onboarding: { ...client.onboarding, identityApproved: true }, documents: client.documents.map((document) => document.category === "Identity" ? { ...document, status: "Approved" } : document) }));
  const advanceClient = () => {
    const currentIndex = stages.indexOf(selected.stage);
    if (currentIndex >= stages.length - 1) return;
    if (selected.stage === "Onboarding") {
      const ready = selected.onboarding.personalInfo && selected.onboarding.identityApproved && selected.onboarding.agreementSigned && selected.onboarding.creditReportUploaded;
      if (!ready) return;
    }
    updateSelected((client) => ({ ...client, stage: stages[currentIndex + 1], updatedAt: "Just now" }));
  };
  const saveQuote = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    updateSelected((client) => ({ ...client, stage: "Quote review", updatedAt: "Just now", quote: { service: String(data.get("service")), amount: Number(data.get("amount")), status: "Ready" } }));
    setShowQuote(false);
  };
  const sendStaffMessage = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!staffMessage.trim()) return;
    updateSelected((client) => ({ ...client, updatedAt: "Just now", messages: [...client.messages, { id: createDemoId("message"), author: "staff", body: staffMessage.trim(), sentAt: "Just now" }] }));
    setStaffMessage("");
  };
  const addRequestToPipeline = (requestId: string) => {
    const request = state.consultationRequests.find((item) => item.id === requestId);
    if (!request) return;
    const clientId = createDemoId("client");
    update((current) => ({
      consultationRequests: current.consultationRequests.filter((item) => item.id !== requestId),
      clients: [{ id: clientId, name: request.name, email: request.email, phone: request.phone, stage: "Consultations", updatedAt: "Just now", onboarding: { personalInfo: false, identitySubmitted: false, identityApproved: false, agreementSigned: false, creditReportUploaded: false }, documents: [], messages: [{ id: createDemoId("message"), author: "staff", body: `Consultation request received for ${request.service}.`, sentAt: "Just now" }] }, ...current.clients],
    }));
    setSelectedId(clientId);
  };

  const readyToActivate = selected.onboarding.personalInfo && selected.onboarding.identityApproved && selected.onboarding.agreementSigned && selected.onboarding.creditReportUploaded;

  return (
    <PortalShell mode="admin">
      <div className="demoBanner" id="settings"><strong>Local operations demo</strong><span>Actions update browser data shared with the client portal. External services and payments are disabled.</span><button onClick={reset}>Reset demo</button></div>
      <header className="portalHeader adminHeader"><div><p className="eyebrow dark"><span /> Staff workspace</p><h1>Client operations</h1><p>Review intake, move work safely, and keep clients informed.</p></div><button className="button buttonGold" onClick={() => setShowQuote(true)}>Create quote</button></header>

      <section className="metricGrid" id="quotes">
        <div className="metric"><small>ACTIVE CLIENTS</small><strong>{activeCount}</strong><span>Local records</span></div>
        <div className="metric"><small>AWAITING REVIEW</small><strong>{reviewCount}</strong><span className="warning">Identity checks</span></div>
        <div className="metric"><small>OPEN QUOTES</small><strong>${openQuoteTotal.toLocaleString()}</strong><span>Not payable</span></div>
        <div className="metric"><small>NEW REQUESTS</small><strong>{state.consultationRequests.length}</strong><span className="warning">From public site</span></div>
      </section>

      {state.consultationRequests.length > 0 && <section className="card requestQueue"><div className="cardHeading"><div><p className="cardKicker">INBOX</p><h2>Consultation requests</h2></div></div><div className="dataList">{state.consultationRequests.map((request) => <div key={request.id}><span><strong>{request.name}</strong><small>{request.service} · {request.preferredDate || "Flexible date"}</small></span><button className="smallAction" onClick={() => addRequestToPipeline(request.id)}>Add to pipeline</button></div>)}</div></section>}

      <div className="workspaceToolbar"><label><span className="srOnly">Search clients</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search clients" /></label><span>{visibleClients.length} client records</span></div>
      <section className="pipeline" id="clients">
        {stages.map((stage) => { const clients = visibleClients.filter((client) => client.stage === stage); return <div className="pipelineColumn" key={stage}><header><h2>{stage}</h2><span>{clients.length}</span></header>{clients.map((client) => <button className={`clientCard clientCardButton ${selected.id === client.id ? "selected" : ""}`} key={client.id} onClick={() => setSelectedId(client.id)}><span className="clientTop"><span className="avatar small">{client.name.split(" ").map((part) => part[0]).join("")}</span><span><strong>{client.name}</strong><small>{client.updatedAt}</small></span></span><span className="clientMeta"><span>{client.stage === "Onboarding" ? `${[client.onboarding.personalInfo, client.onboarding.identityApproved, client.onboarding.agreementSigned, client.onboarding.creditReportUploaded].filter(Boolean).length}/4 approved` : "Standard priority"}</span><b>Open</b></span></button>)}{clients.length === 0 && <p className="columnEmpty">No matching clients</p>}</div>; })}
      </section>

      <section className="adminDetail">
        <div className="card detailCard" id="reviews"><div className="cardHeading"><div><p className="cardKicker">SELECTED CLIENT</p><h2>{selected.name}</h2><p>{selected.email} · {selected.phone}</p></div><span className="pill">{selected.stage}</span></div>
          <div className="reviewGrid"><div><small>Personal information</small><strong>{selected.onboarding.personalInfo ? "Complete" : "Missing"}</strong></div><div><small>Identity</small><strong>{selected.onboarding.identityApproved ? "Approved" : selected.onboarding.identitySubmitted ? "Review required" : "Missing"}</strong></div><div><small>Agreement</small><strong>{selected.onboarding.agreementSigned ? "Signed" : "Pending"}</strong></div><div><small>Credit report</small><strong>{selected.onboarding.creditReportUploaded ? "Received" : "Missing"}</strong></div></div>
          <div className="detailActions">{selected.onboarding.identitySubmitted && !selected.onboarding.identityApproved && <button className="button buttonGold" onClick={approveIdentity}>Approve identity</button>}<button className="button buttonNavy" onClick={advanceClient} disabled={selected.stage === "Active restoration" || (selected.stage === "Onboarding" && !readyToActivate)}>Advance to next stage</button></div>
          {selected.stage === "Onboarding" && !readyToActivate && <p className="helperText">Activation remains locked until all four onboarding requirements are complete and identity is approved.</p>}
        </div>
        <div className="card" id="messages"><div className="cardHeading"><div><p className="cardKicker">CLIENT MESSAGE</p><h2>Send an update</h2></div></div><div className="messageThread compact">{selected.messages.slice(-3).map((item) => <div className={`messageBubble ${item.author}`} key={item.id}><strong>{item.author === "staff" ? "BNCC" : selected.name}</strong><p>{item.body}</p><small>{item.sentAt}</small></div>)}</div><form className="messageComposer" onSubmit={sendStaffMessage}><textarea rows={3} value={staffMessage} onChange={(event) => setStaffMessage(event.target.value)} placeholder="Write a client update..." required /><button className="button buttonGold" type="submit">Send locally</button></form></div>
      </section>

      {showQuote && <div className="modalBackdrop" role="presentation"><div className="modal" role="dialog" aria-modal="true" aria-labelledby="quote-title"><button className="panelClose" onClick={() => setShowQuote(false)}>Close</button><p className="cardKicker">PROPOSAL</p><h2 id="quote-title">Create a non-payable quote</h2><p>Quotes are for workflow demonstration only. They do not create a payment link.</p><form onSubmit={saveQuote}><label>Client<select value={selectedId} onChange={(event) => setSelectedId(event.target.value)}>{state.clients.map((client) => <option key={client.id} value={client.id}>{client.name}</option>)}</select></label><label>Service<select name="service" required><option>Personal credit assessment</option><option>Business credit preparation</option><option>Funding readiness consultation</option></select></label><label>Quoted amount<input name="amount" type="number" min="0" step="1" required /></label><button className="button buttonGold" type="submit">Save quote</button></form></div></div>}
    </PortalShell>
  );
}
