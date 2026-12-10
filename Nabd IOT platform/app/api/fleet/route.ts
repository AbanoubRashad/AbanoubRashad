import { NextResponse } from "next/server";
import { fleetDevices } from "@/lib/sim";

// Route handlers are uncached by default in Next 15; the explicit opt-out is kept
// so this keeps reading fresh data once it is backed by TimescaleDB.
export const dynamic = "force-dynamic";

/** Snapshot of the demo fleet. In production this reads the latest rows from TimescaleDB. */
export function GET() {
  const t = Math.floor(Date.now() / 1000);
  return NextResponse.json(
    { updatedAt: new Date().toISOString(), devices: fleetDevices(t) },
    {
      // The data changes at most once a second: let a CDN/proxy absorb polling
      // bursts and serve a slightly stale copy while it refreshes.
      headers: { "Cache-Control": "public, max-age=0, s-maxage=1, stale-while-revalidate=5" },
    },
  );
}
