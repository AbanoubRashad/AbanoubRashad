import type { Metadata } from "next";
import { FleetDashboard } from "./FleetDashboard";
import { EventsPanel, SitesSection } from "./StaticPanels";

export const metadata: Metadata = { title: "Fleet overview" };

export default function FleetPage() {
  return <FleetDashboard events={<EventsPanel />} sites={<SitesSection />} />;
}
