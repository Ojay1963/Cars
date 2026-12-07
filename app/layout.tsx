import type { ReactNode } from "react";
import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Ojay Motors | Premium Automotive Marketplace",
    template: "%s | Ojay Motors"
  },
  description:
    "Production-ready automotive marketplace platform for browsing, listing, and managing premium vehicles.",
  metadataBase: new URL("https://ojaymotors.example.com")
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
