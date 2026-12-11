"use client";

import { useMemo, useState } from "react";
import { PortalShell } from "@/components/portal-shell";
import { createDemoId, useDemoStore } from "@/lib/demo-store";

type TaskKey = "personal" | "identity" | "agreement" | "report";

export default function ClientPortalPage() {
  const { state, update } = useDemoStore();
  const client = state.clients.find((item) => item.id === "jordan-miller") ?? state.clients[0];
  const [activeTask, setActiveTask] = useState<TaskKey | null>(null);
  const [message, setMessage] = useState("");
  const [notice, setNotice] = useState("");
  const tasks = useMemo(() => [
    { key: "personal" as const, title: "Personal information", detail: "Contact and address details", complete: client.onboarding.personalInfo, state: client.onboarding.personalInfo ? "Complete" : "Required" },
    { key: "identity" as const, title: "Identity verification", detail: "Photo ID and proof of address", complete: client.onboarding.identityApproved, state: client.onboarding.identityApproved ? "Approved" : client.onboarding.identitySubmitted ? "In review" : "Required" },
    { key: "agreement" as const, title: "Service agreement", detail: "Review and sign the demonstration agreement", complete: client.onboarding.agreementSigned, state: client.onboarding.agreementSigned ? "Complete" : "Required" },
    { key: "report" as const, title: "Credit report", detail: "Upload a current report for review", complete: client.onboarding.creditReportUploaded, state: client.onboarding.creditReportUploaded ? "Complete" : "Required" },
  ], [client]);
  const completeCount = tasks.filter((task) => task.complete).length;
  const progress = completeCount * 25;

  const updateClient = (transform: (current: typeof client) => typeof client) => update((current) => ({ ...current, clients: current.clients.map((item) => item.id === client.id ? transform(item) : item) }));
  const savePersonalInfo = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    updateClient((current) => ({ ...current, email: String(data.get("email")), phone: String(data.get("phone")), updatedAt: "Just now", onboarding: { ...current.onboarding, personalInfo: true } }));
    setNotice("Personal information saved."); setActiveTask(null);
  };
  const addDocument = (file: File, category: string) => ({ id: createDemoId("document"), name: file.name, category, addedAt: "Just now", status: "Pending review" as const });
  const uploadIdentity = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const file = (event.currentTarget.elements.namedItem("identityFile") as HTMLInputElement).files?.[0];
    if (!file) return;
    updateClient((current) => ({ ...current, updatedAt: "Just now", documents: [addDocument(file, "Identity"), ...current.documents], onboarding: { ...current.onboarding, identitySubmitted: true, identityApproved: false } }));
    setNotice("Identity document added for staff review."); setActiveTask(null);
  };
  const signAgreement = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (!data.get("consent") || !String(data.get("signature")).trim()) return;
    updateClient((current) => ({ ...current, updatedAt: "Just now", onboarding: { ...current.onboarding, agreementSigned: true }, documents: [{ id: createDemoId("agreement"), name: "BNCC-demo-service-agreement.pdf", category: "Agreement", addedAt: "Just now", status: "Approved" }, ...current.documents] }));
    setNotice("Demonstration agreement signed and archived."); setActiveTask(null);
  };
  const uploadReport = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const file = (event.currentTarget.elements.namedItem("reportFile") as HTMLInputElement).files?.[0];
    if (!file) return;
    updateClient((current) => ({ ...current, updatedAt: "Just now", documents: [addDocument(file, "Credit report"), ...current.documents], onboarding: { ...current.onboarding, creditReportUploaded: true } }));
    setNotice("Credit report added to the local document list."); setActiveTask(null);
  };
  const sendMessage = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!message.trim()) return;
    updateClient((current) => ({ ...current, updatedAt: "Just now", messages: [...current.messages, { id: createDemoId("message"), author: "client", body: message.trim(), sentAt: "Just now" }] }));
    setMessage("");
  };

  return (
    <PortalShell>
      <div className="demoBanner"><strong>Local demonstration</strong><span>Changes are stored only in this browser. Payment and external delivery are disabled.</span></div>
      <header className="portalHeader"><div><p className="eyebrow dark"><span /> Client portal</p><h1>Good morning, Jordan.</h1><p>Complete your secure checklist and follow every verified update.</p></div><button className="notification" aria-label="Notifications">{client.messages.filter((item) => item.author === "staff").length}</button></header>
      {notice && <div className="inlineNotice" role="status"><span>{notice}</span><button onClick={() => setNotice("")}>Close</button></div>}
      <section className="statusBanner"><div><small>CURRENT STATUS</small><strong>{client.stage}</strong></div><p>{client.stage === "Active restoration" ? "Your workspace is active. New milestones will appear below." : "Complete the checklist. Identity approval is completed by BNCC staff."}</p><span>{completeCount} of 4 complete</span></section>

      <div className="portalGrid">
        <section className="card taskCard" id="onboarding">
          <div className="cardHeading"><div><p className="cardKicker">GET STARTED</p><h2>Your onboarding checklist</h2></div><b>{progress}%</b></div>
          <div className="progressBar"><i style={{ width: `${progress}%` }} /></div>
          <div className="taskList">{tasks.map((task, index) => <button className="task taskButton" key={task.key} onClick={() => setActiveTask(task.key)}><span className={task.complete ? "taskIcon done" : task.state === "In review" ? "taskIcon review" : "taskIcon"}>{task.complete ? "✓" : index + 1}</span><span className="taskCopy"><strong>{task.title}</strong><small>{task.detail}</small></span><em className={`pill ${task.state.toLowerCase().replace(" ", "-")}`}>{task.state}</em></button>)}</div>
          {activeTask && <div className="taskPanel"><button className="panelClose" onClick={() => setActiveTask(null)}>Close</button>
            {activeTask === "personal" && <form onSubmit={savePersonalInfo}><h3>Personal information</h3><label>Email<input name="email" type="email" defaultValue={client.email} required /></label><label>Phone<input name="phone" defaultValue={client.phone} required /></label><label>Current address<input name="address" placeholder="123 Main Street, Atlanta, GA" required /></label><button type="submit" className="button buttonGold">Save information</button></form>}
            {activeTask === "identity" && <form onSubmit={uploadIdentity}><h3>Identity verification</h3><p>Choose a demonstration file. Only its name and metadata are stored locally.</p><label>Photo ID or proof of address<input name="identityFile" type="file" accept="image/*,.pdf" required /></label><button type="submit" className="button buttonGold">Submit for review</button></form>}
            {activeTask === "agreement" && <form onSubmit={signAgreement}><h3>Demonstration agreement</h3><div className="agreementPreview">This preview records consent locally and does not replace a counsel-approved production agreement. Production services remain gated.</div><label>Type your full name<input name="signature" required /></label><label className="checkboxLabel"><input name="consent" type="checkbox" required /> I have reviewed this demonstration agreement.</label><button type="submit" className="button buttonGold">Sign demonstration agreement</button></form>}
            {activeTask === "report" && <form onSubmit={uploadReport}><h3>Credit report</h3><p>Upload a PDF or image. The local demo stores metadata only.</p><label>Report file<input name="reportFile" type="file" accept="image/*,.pdf" required /></label><button type="submit" className="button buttonGold">Add report</button></form>}
          </div>}
        </section>

        <aside className="card consultantCard"><p className="cardKicker">YOUR CONSULTANT</p><div className="consultantProfile"><div className="avatar large">BK</div><div><h2>BNCC Care Team</h2><p>Credit consultant</p></div></div><blockquote>“I’ll review each onboarding item and keep you updated here.”</blockquote><a className="button buttonNavy" href="#messages">Send a message</a></aside>
        <section className="card" id="progress"><div className="cardHeading"><div><p className="cardKicker">RESTORATION</p><h2>Progress snapshot</h2></div><span className={`pill ${client.stage === "Active restoration" ? "complete" : "locked"}`}>{client.stage === "Active restoration" ? "Active" : "Locked"}</span></div>{client.stage === "Active restoration" ? <div className="milestoneList"><div><b>Profile review</b><span>Complete</span></div><div><b>Current cycle</b><span>Strategy review</span></div><div><b>Next update</b><span>Within 7 days</span></div></div> : <div className="lockedContent"><div className="lock">⌁</div><p>Your progress workspace unlocks after onboarding is complete and identity is approved.</p></div>}</section>
        <section className="card activityCard"><div className="cardHeading"><div><p className="cardKicker">RECENT</p><h2>Account activity</h2></div></div><div className="activity"><i/><div><strong>Profile updated</strong><small>{client.updatedAt}</small></div></div><div className="activity"><i/><div><strong>Consultation recorded</strong><small>December 9, 4:18 PM</small></div></div></section>
        <section className="card wideCard" id="documents"><div className="cardHeading"><div><p className="cardKicker">DOCUMENT VAULT</p><h2>Your documents</h2></div><span className="pill">{client.documents.length} files</span></div><div className="dataList">{client.documents.length ? client.documents.map((document) => <div key={document.id}><span><strong>{document.name}</strong><small>{document.category} · {document.addedAt}</small></span><em className={`pill ${document.status === "Approved" ? "complete" : "in-review"}`}>{document.status}</em></div>) : <p>No documents added yet.</p>}</div></section>
        <section className="card messageCard" id="messages"><div className="cardHeading"><div><p className="cardKicker">MESSAGES</p><h2>BNCC support thread</h2></div></div><div className="messageThread">{client.messages.map((item) => <div className={`messageBubble ${item.author}`} key={item.id}><strong>{item.author === "client" ? "You" : "BNCC Care Team"}</strong><p>{item.body}</p><small>{item.sentAt}</small></div>)}</div><form className="messageComposer" onSubmit={sendMessage}><label className="srOnly" htmlFor="portal-message">Message</label><textarea id="portal-message" value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Write a message..." rows={3} required /><button type="submit" className="button buttonGold">Send locally</button></form></section>
        <section className="card" id="billing"><div className="cardHeading"><div><p className="cardKicker">BILLING</p><h2>Payments and invoices</h2></div><span className="pill locked">Disabled</span></div><div className="emptyState"><p>No payable invoice is available. Payment collection remains disabled until the required service and compliance data are configured.</p></div></section>
      </div>
    </PortalShell>
  );
}
