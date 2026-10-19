import type { Metadata, Viewport } from "next";
import { Archivo, JetBrains_Mono } from "next/font/google"; // taste-skill-ignore: the code face, used only in <code> and <pre>
import { profile } from "@/lib/data";
import { Providers } from "@/components/Providers";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

// One family for the whole site: Archivo, condensed and heavy for display,
// normal width for text (the width axis does both).
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-sans",
  display: "swap",
});
// Code, commands and indicators only; not preloaded, so it never competes
// with the first screen.
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  preload: false,
});

const url = "https://walsec.com";
const title = `${profile.name} (${profile.cvName}) — ${profile.role}, Dubai`;
const description = `${profile.fullName} (${profile.cvName}): SOC Analyst in Dubai. BSc (Hons) Cyber Security, First Class Honours. Case studies in threat intelligence, network forensics and SOC automation, with the evidence and repos behind them.`;

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title: {
    default: title,
    template: `%s · ${profile.name}`,
  },
  description,
  keywords: [
    "SOC Analyst",
    "Blue team",
    "Threat Intelligence",
    "Network Forensics",
    "SOC Automation",
    "Malware Analysis",
    "MITRE ATT&CK",
    "Dubai",
    "Waleed Bukhari",
    "Muhammad Waleed",
    "Syed Muhammad Waleed Bukhari",
  ],
  authors: [{ name: profile.fullName, url }],
  creator: profile.fullName,
  openGraph: {
    type: "website",
    url,
    title,
    description,
    siteName: "WalSec",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0b0f0e",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <a
          href="#main"
          className="btn sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100]"
        >
          Skip to content
        </a>
        <Providers>{children}</Providers>
        {/* Vercel serves the analytics script; elsewhere (local review) it would 404. */}
        {process.env.VERCEL === "1" && <Analytics />}
      </body>
    </html>
  );
}
