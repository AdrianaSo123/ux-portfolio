import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "../components/layout/site-header";
import { SiteFooter } from "../components/layout/site-footer";

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: "UX Portfolio",
  description: "Portfolio focused on measurable UX outcomes and AI-enabled design practice.",
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: "UX Portfolio",
    description: "Portfolio focused on measurable UX outcomes and AI-enabled design practice.",
    type: "website",
    url: "/",
    images: ["/og-default.svg"]
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main className="container">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
