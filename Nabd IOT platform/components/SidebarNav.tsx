"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/fleet", label: "Overview" },
  { href: "/fleet#sites", label: "Sites" },
  { href: "/devices/nabd-01", label: "Devices" },
  { href: "/alerts", label: "Alerts", badge: "2" },
  { href: "/alerts#rules", label: "Rules" },
  { href: "/devices/nabd-01#firmware", label: "Firmware" },
  { href: "/architecture", label: "Architecture" },
  { href: "/ar", label: "العربية" },
];

const section = (href: string) => href.split(/[/#]/)[1];

/** The only part of the shell that needs the pathname (for aria-current). */
export function SidebarNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="App" className="sidebar-nav">
      {NAV.map((item) => {
        const current = !item.href.includes("#") && section(pathname) === section(item.href);
        return (
          <Link key={item.href} href={item.href} aria-current={current ? "page" : undefined}>
            {item.label}
            {item.badge ? <span className="badge">{item.badge}</span> : null}
          </Link>
        );
      })}
    </nav>
  );
}
