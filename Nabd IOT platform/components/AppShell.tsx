import Link from "next/link";
import type { ReactNode } from "react";
import { LogoMark } from "./Logo";
import { SidebarNav } from "./SidebarNav";

/** Server Component: only <SidebarNav> hydrates on the client. */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none", color: "var(--text)", padding: "0 8px" }}>
          <LogoMark size={30} />
          <span className="display" style={{ fontSize: 20 }}>Nabd</span>
        </Link>
        <SidebarNav />
        <div className="demo-note card" style={{ marginTop: "auto", borderRadius: 12, padding: 14, display: "flex", flexDirection: "column", gap: 6, fontSize: 13 }}>
          <span className="muted">Demo mode</span>
          <span style={{ lineHeight: 1.5 }}>12 simulated nodes and 1 real board. Relays here are safe to flip.</span>
        </div>
      </aside>
      <main className="app-main">{children}</main>
    </div>
  );
}
