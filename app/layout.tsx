import "./globals.css";
import type { Metadata, Viewport } from "next";
import { MobileCallBar } from "@/components/layout/MobileCallBar";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteScripts } from "@/components/layout/SiteScripts";
import { TopBar } from "@/components/layout/TopBar";

export const metadata: Metadata = {
  title: "We Buy Houses In St Petersburg FL | Cash Offer in 24 Hours",
  description:
    "Sell your St Petersburg house fast for cash. No repairs, no fees, no commissions.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="no-js">
        <TopBar />
        <SiteHeader />
        {children}
        <SiteFooter />
        <MobileCallBar />
        <SiteScripts />
      </body>
    </html>
  );
}
