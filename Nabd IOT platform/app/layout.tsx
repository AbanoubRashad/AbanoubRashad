import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Nabd · Every device has a pulse", template: "%s · Nabd" },
  description:
    "Nabd streams readings from ESP32 sensor nodes over MQTT, stores them in TimescaleDB and pushes them to a live dashboard in under a second, with WhatsApp alerts.",
};

export const viewport: Viewport = {
  themeColor: "#0A0E13",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
