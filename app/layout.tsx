import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hirsch's · Connected Commerce Analytics",
  description: "Operational analytics across digital, WhatsApp, branches, and service",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
