import { PortalShell } from "@/components/portal-shell";

const tasks = [
  { title: "Personal information", detail: "Contact and address details", state: "Complete" },
  { title: "Identity verification", detail: "Photo ID and proof of address", state: "In review" },
  { title: "Service agreement", detail: "Waiting for compliance-approved sequence", state: "Pending" },
  { title: "Credit report", detail: "Secure report upload", state: "Pending" },
];

export default function ClientPortalPage() {
  return (
    <PortalShell>
      <header className="portalHeader">
        <div><p className="eyebrow dark"><span /> Client portal</p><h1>Good morning, Jordan.</h1><p>Here is what needs your attention today.</p></div>
        <button className="notification" aria-label="Notifications">2</button>
      </header>

      <section className="statusBanner">
        <div><small>CURRENT STATUS</small><strong>Onboarding in progress</strong></div>
        <p>Complete the remaining steps to unlock your restoration workspace.</p>
        <span>2 of 4 complete</span>
      </section>

      <div className="portalGrid">
        <section className="card taskCard" id="onboarding">
          <div className="cardHeading"><div><p className="cardKicker">GET STARTED</p><h2>Your onboarding checklist</h2></div><b>50%</b></div>
          <div className="progressBar"><i style={{ width: "50%" }} /></div>
          <div className="taskList">
            {tasks.map((task, index) => (
              <div className="task" key={task.title}>
                <span className={index === 0 ? "taskIcon done" : index === 1 ? "taskIcon review" : "taskIcon"}>{index === 0 ? "✓" : index + 1}</span>
                <div><strong>{task.title}</strong><small>{task.detail}</small></div>
                <em className={`pill ${task.state.toLowerCase().replace(" ", "-")}`}>{task.state}</em>
              </div>
            ))}
          </div>
        </section>

        <aside className="card consultantCard">
          <p className="cardKicker">YOUR CONSULTANT</p>
          <div className="consultantProfile"><div className="avatar large">BK</div><div><h2>BNCC Care Team</h2><p>Credit consultant</p></div></div>
          <blockquote>“I’ll review each onboarding item and keep you updated here.”</blockquote>
          <button className="button buttonNavy">Send a message</button>
        </aside>

        <section className="card" id="progress">
          <div className="cardHeading"><div><p className="cardKicker">RESTORATION</p><h2>Progress snapshot</h2></div><span className="pill locked">Locked</span></div>
          <div className="lockedContent"><div className="lock">⌁</div><p>Your score history and dispute rounds will appear after onboarding is verified.</p></div>
        </section>

        <section className="card activityCard">
          <div className="cardHeading"><div><p className="cardKicker">RECENT</p><h2>Account activity</h2></div></div>
          <div className="activity"><i/><div><strong>Identity documents submitted</strong><small>Today, 9:42 AM</small></div></div>
          <div className="activity"><i/><div><strong>Consultation payment received</strong><small>December 9, 4:18 PM</small></div></div>
        </section>
      </div>
    </PortalShell>
  );
}
