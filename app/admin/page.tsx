import { PortalShell } from "@/components/portal-shell";

const columns = [
  { title: "Consultations", count: 6, clients: ["Amelia Reed", "Marcus Cole"] },
  { title: "Quote review", count: 3, clients: ["Diana Lewis", "Taylor Ford"] },
  { title: "Onboarding", count: 8, clients: ["Jordan Miller", "Sam Patel"] },
  { title: "Active restoration", count: 24, clients: ["Nina Brooks", "Chris Young"] },
];

export default function AdminPage() {
  return (
    <PortalShell mode="admin">
      <header className="portalHeader adminHeader">
        <div><p className="eyebrow dark"><span /> Staff workspace</p><h1>Client pipeline</h1><p>Prioritize reviews and keep every client moving safely.</p></div>
        <button className="button buttonGold">Create quote</button>
      </header>
      <section className="metricGrid">
        <div className="metric"><small>ACTIVE CLIENTS</small><strong>41</strong><span>+6 this month</span></div>
        <div className="metric"><small>AWAITING REVIEW</small><strong>8</strong><span className="warning">3 due today</span></div>
        <div className="metric"><small>OPEN QUOTES</small><strong>$18,400</strong><span>7 proposals</span></div>
        <div className="metric"><small>MESSAGES</small><strong>12</strong><span className="warning">4 unread</span></div>
      </section>
      <section className="pipeline" id="clients">
        {columns.map((column) => (
          <div className="pipelineColumn" key={column.title}>
            <header><h2>{column.title}</h2><span>{column.count}</span></header>
            {column.clients.map((name, index) => (
              <article className="clientCard" key={name}>
                <div className="clientTop"><div className="avatar small">{name.split(" ").map((part) => part[0]).join("")}</div><div><strong>{name}</strong><small>{index ? "Updated yesterday" : "Updated 2h ago"}</small></div></div>
                <div className="clientMeta"><span>{column.title === "Onboarding" ? "2/4 tasks" : "Standard priority"}</span><b>Open</b></div>
              </article>
            ))}
            <button className="columnAction">View all {column.count}</button>
          </div>
        ))}
      </section>
    </PortalShell>
  );
}
