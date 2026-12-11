import Link from "next/link";
import { Brand } from "./brand";
import { Icon } from "./icons";

const clientLinks = [
  ["home", "Overview", "/portal"],
  ["tasks", "Onboarding", "/portal#onboarding"],
  ["chart", "Progress", "/portal#progress"],
  ["files", "Documents", "/portal#documents"],
  ["messages", "Messages", "/portal#messages"],
  ["billing", "Billing", "/portal#billing"],
] as const;

export function PortalShell({ children, mode = "client" }: { children: React.ReactNode; mode?: "client" | "admin" }) {
  const links = mode === "client" ? clientLinks : [
    ["home", "Pipeline", "/admin"],
    ["users", "Clients", "/admin#clients"],
    ["tasks", "Reviews", "/admin#reviews"],
    ["billing", "Quotes", "/admin#quotes"],
    ["messages", "Messages", "/admin#messages"],
    ["settings", "Settings", "/admin#settings"],
  ] as const;

  return (
    <div className="appShell">
      <aside className="sidebar">
        <Brand />
        <nav aria-label={`${mode} portal navigation`}>
          {links.map(([icon, label, href], index) => (
            <Link className={index === 0 ? "navLink active" : "navLink"} href={href} key={label}>
              <Icon name={icon} /><span>{label}</span>
            </Link>
          ))}
        </nav>
        <div className="sidebarFooter">
          <div className="avatar">JM</div>
          <div><strong>{mode === "client" ? "Jordan Miller" : "BNCC Consultant"}</strong><small>{mode === "client" ? "Client account" : "Administrator"}</small></div>
        </div>
      </aside>
      <main className="portalMain">{children}</main>
    </div>
  );
}
