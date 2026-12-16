import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Public_Sans } from "next/font/google";
import "./globals.css";
import JsonLd from "@/components/JsonLd";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import StickyCta from "@/components/StickyCta";
import Tracking from "@/components/Tracking";
import { SITE_URL } from "@/lib/project-data";
import {
  builderNode,
  organizationNode,
  pageMetadata,
  projectNode,
  websiteNode,
} from "@/lib/seo";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMetadata({
    title: "Clairmont Guelph Townhomes from $484,990 | VIP Access",
    description:
      "Clairmont by Mattamy Homes: rear lane townhomes in south Guelph from $484,990. Compare 3 floor plans, 7 quick move-ins, schools and transit. Register free.",
    path: "/",
  }),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1d2b64",
};

const GRAPH = [websiteNode(), organizationNode(), builderNode(), projectNode()];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-CA" className={`${bricolage.variable} ${publicSans.variable} antialiased`}>
      <body className="flex min-h-screen flex-col bg-paper text-ink">
        <JsonLd nodes={GRAPH} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <StickyCta />
        <Tracking />
      </body>
    </html>
  );
}

