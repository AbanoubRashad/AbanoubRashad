import Link from "next/link";
import { SITES } from "@/lib/sim";

/*
 * Static parts of the fleet overview. These are Server Components: they render
 * once to HTML, ship no JavaScript, and are passed into the client dashboard as
 * props so they never re-render on a live tick.
 */

export function EventsPanel() {
  return (
    <section aria-labelledby="ev-h" className="card pad stack" style={{ flex: "1 1 320px", minWidth: 0, gap: 14 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2 id="ev-h" style={{ margin: 0, fontSize: 17, fontWeight: 600 }}>Events</h2>
        <Link href="/alerts" style={{ fontSize: 14 }}>All alerts</Link>
      </div>
      <ul className="stack" style={{ listStyle: "none", margin: 0, padding: 0, gap: 10 }}>
        <li className="event" style={{ background: "rgba(255,116,104,.08)", border: "1px solid rgba(255,116,104,.3)" }}>
          <span className="tag" style={{ color: "var(--red)" }}>CRITICAL</span>
          <span>Door sensor nabd-11 stopped reporting · cold room, 10th of Ramadan<br /><span className="muted">14 min ago</span></span>
        </li>
        <li className="event" style={{ background: "rgba(245,177,61,.08)", border: "1px solid rgba(245,177,61,.3)" }}>
          <span className="tag" style={{ color: "var(--amber)" }}>WARN</span>
          <span>Clinic fridge at 7.9 °C and rising · Heliopolis<br /><span className="muted">3 min ago · WhatsApp sent</span></span>
        </li>
        <li className="event">
          <span className="tag" style={{ color: "var(--blue)" }}>CMD</span>
          <span>Irrigation pump ON · Fayoum greenhouse<br /><span className="muted">acknowledged in 640 ms</span></span>
        </li>
        <li className="event">
          <span className="tag" style={{ color: "var(--green)" }}>OTA</span>
          <span>nabd-04 updated to firmware 1.4.2<br /><span className="muted">2 h ago · health check passed</span></span>
        </li>
      </ul>
    </section>
  );
}

export function SitesSection() {
  return (
    <section id="sites" aria-labelledby="st-h" className="stack" style={{ gap: 12 }}>
      <h2 id="st-h" className="kicker">Sites</h2>
      <div className="grid-auto" style={{ ["--min" as string]: "240px" }}>
        {SITES.map((s) => {
          const warn = s.status === "Warning";
          return (
            <div key={s.name} className={`card stack${warn ? " warn" : ""}`} style={{ padding: 18, gap: 6 }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                <span style={{ fontWeight: 600 }}>{s.name}</span>
                <span style={{ fontSize: 12, color: warn ? "var(--amber)" : "var(--green)" }}>{warn ? "▲ Warning" : "● Normal"}</span>
              </div>
              <span className="muted" style={{ fontSize: 13 }}>{s.place}</span>
              <span className="mono" style={{ fontSize: 20, color: warn ? "var(--amber)" : undefined }}>{s.value}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
