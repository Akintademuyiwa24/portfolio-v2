import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { CustomCursor } from "@/components/custom-cursor";
import { KorokEasterEgg } from "@/components/korok-easter-egg";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Canonical domain. The apex redirects here, so use www everywhere.
const siteUrl = "https://www.akintadeolumuyiwa.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Olumuyiwa Akintade — Frontend Engineer",
    template: "%s — Olumuyiwa Akintade",
  },
  description:
    "Portfolio of Olumuyiwa Akintade, a frontend engineer building optimized digital experiences for the web.",
  alternates: {
    canonical: siteUrl,
  },
  keywords: [
    "Olumuyiwa Akintade",
    "frontend engineer",
    "web developer",
    "React",
    "JavaScript",
    "portfolio",
    "accessibility",
    "performance",
    "API",
    "technical writing",
  ],
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Olumuyiwa Akintade — Frontend Engineer",
    description: "Building optimized digital experiences for the web.",
    siteName: "Olumuyiwa Akintade",
  },
  twitter: {
    card: "summary_large_image",
    title: "Olumuyiwa Akintade — Frontend Engineer",
    description: "Building optimized digital experiences for the web.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <ScrollReveal />
        <CustomCursor />
        <KorokEasterEgg />
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
