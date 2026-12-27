import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { generateSchemaGraph } from "@/lib/schema";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"]
});

const sans = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700"]
});

const baseUrl = "https://anuditk.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "Anudit Khatri (Lazzy Badger) | First Nepali NVIDIA Bug Bounty Recipient, Ethical Hacker, Fullstack Web, Mobile & AI Engineer — Kathmandu, Nepal",
    template: "%s | Anudit Khatri (Lazzy Badger) — Kathmandu, Nepal"
  },
  description:
    "Official portfolio of Anudit Khatri (Lazzy Badger / lazzybadger88) — First Nepali security researcher to receive a verified $2,000 USD bug bounty payout from NVIDIA via Intigriti to date (technical details withheld per responsible disclosure). Premier Fullstack Web Developer, Mobile App Developer (Android & iOS), Ethical Hacker, Cybersecurity Researcher, AI Systems Architect, and IT Consultant in Kathmandu, Nepal. 2nd Place Nepal Police Hackathon 2083 Winner & #1 All-Time DataCamp Leaderboard.",
  keywords: [
    "Anudit Khatri",
    "Lazzy Badger",
    "LazzyBadger",
    "anuditk",
    "Arthurrgg8-lgtm",
    "First Nepali to receive payout from NVIDIA",
    "First Nepali NVIDIA bug bounty researcher",
    "NVIDIA Bug Bounty Nepal",
    "NVIDIA Bug Bounty Payout Nepal",
    "NVIDIA Intigriti Nepal",
    "Anudit Khatri NVIDIA",
    "lazzybadger88",
    "lazzybadger88 Intigriti",
    "Nepali ethical hacker NVIDIA",
    "Intigriti bug bounty hunter Nepal",
    "$2000 NVIDIA bug bounty Nepal",
    "Best Web Developer in Nepal",
    "Best Web Developer in Kathmandu",
    "Best Mobile App Developer in Nepal",
    "Best Mobile App Developer in Kathmandu",
    "Android and iOS App Developer Nepal",
    "React Native Developer Kathmandu",
    "Best Ethical Hacker in Nepal",
    "Best Ethical Hacker in Kathmandu",
    "Best Cybersecurity Researcher in Nepal",
    "Best Cybersecurity Expert in Kathmandu",
    "Penetration Tester Nepal",
    "Best IT Guy in Nepal",
    "Best IT Expert in Kathmandu",
    "IT Consultant Kathmandu Nepal",
    "Custom Software Developer Nepal",
    "Software Engineer Kathmandu",
    "Fullstack Developer Nepal",
    "Fullstack Engineer Kathmandu",
    "Top Next.js Developer Nepal",
    "React Developer Kathmandu",
    "Python Developer Nepal",
    "FastAPI Developer Nepal",
    "Rust Systems Programmer",
    "Bug Bounty Hunter Nepal",
    "OWASP Security Auditor Nepal",
    "Nepal Police Hackathon Winner",
    "Prahari-Link",
    "AI Systems Engineer Nepal",
    "AI Agent Developer Kathmandu",
    "Model Context Protocol MCP",
    "DataCamp Nepal Rank 1",
    "DataCamp Certified AI Engineer",
    "AWS Certified Developer Nepal",
    "Microsoft Azure Architecture",
    "LoRa Wireless Telemetry",
    "Hardware Hacking",
    "Mobile Forensics DFIR",
    "AI Trial Nepal",
    "VastuVision AI",
    "Bolts Army Security Audit",
    "Cloudflare D1 Developer Nepal",
    "Offline-First PWA Engineer",
    "Remotion Video Automation",
    "Nepal News Intelligence",
    "MR Accounting OS",
    "WordPress Core Contributor Nepal",
    "WordPress SQLite Issue 568",
    "Best Software Developer Portfolio Nepal",
    "Hire Fullstack Developer Nepal",
    "Hire Mobile App Developer Kathmandu",
    "Freelance Developer Kathmandu Nepal",
    "Web Application Development Kathmandu"
  ],
  authors: [{ name: "Anudit Khatri", url: baseUrl }],
  creator: "Anudit Khatri (Lazzy Badger)",
  publisher: "Anudit Khatri",
  applicationName: "Anudit Khatri Portfolio",
  category: "Web Development, Mobile App Development, AI & Cybersecurity Portfolio (Kathmandu, Nepal)",
  classification: "Fullstack Web Engineering, Mobile Application Development, Ethical Hacking, Cybersecurity, AI Systems & IT Consulting",
  formatDetection: {
    email: false,
    address: false,
    telephone: false
  },
  alternates: {
    canonical: baseUrl,
    languages: {
      "en-US": baseUrl,
      "en-NP": baseUrl,
      "x-default": baseUrl
    }
  },
  openGraph: {
    type: "website",
    title: "Anudit Khatri (Lazzy Badger) | First Nepali NVIDIA Bug Bounty Recipient, Ethical Hacker, Web & AI Engineer — Kathmandu, Nepal",
    description:
      "First Nepali security researcher to receive a verified $2,000 NVIDIA Bug Bounty payout via Intigriti (lazzybadger88) to date. Premier Fullstack Web & Mobile App Developer, Ethical Hacker, Cybersecurity Researcher, and AI Systems Architect in Kathmandu, Nepal. 2nd Place Nepal Police Hackathon Winner & #1 All-Time DataCamp Leaderboard.",
    url: baseUrl,
    siteName: "Anudit Khatri (Lazzy Badger) - Technical Engineering Portfolio",
    locale: "en_US",
    alternateLocale: ["ne_NP"],
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Anudit Khatri (Lazzy Badger) Portfolio Preview"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Anudit Khatri (Lazzy Badger) | First Nepali NVIDIA Bug Bounty Recipient & Security Engineer (Kathmandu, Nepal)",
    description:
      "First Nepali security researcher to receive a verified $2,000 NVIDIA Bug Bounty payout via Intigriti (lazzybadger88) to date. Fullstack Web & Mobile App Developer, Ethical Hacker, Cybersecurity Researcher, and AI Systems Architect in Kathmandu, Nepal.",
    images: ["/opengraph-image"]
  },
  other: {
    "geo.region": "NP-BA",
    "geo.placename": "Kathmandu",
    "geo.position": "27.7172;85.3240",
    "ICBM": "27.7172, 85.3240"
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  },
  icons: {
    icon: "/assets/lazzy.jpeg",
    shortcut: "/assets/lazzy.jpeg",
    apple: "/assets/lazzy.jpeg"
  }
};

export const viewport: Viewport = {
  themeColor: "#030406",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const schemaGraph = generateSchemaGraph();

  return (
    <html lang="en">
      <head>
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM Context & AI Knowledge Base" />
        <link rel="alternate" type="text/plain" href="/llms-full.txt" title="Full LLM Technical Dossier" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schemaGraph)
              .replace(/</g, "\\u003c")
              .replace(/>/g, "\\u003e")
              .replace(/&/g, "\\u0026")
              .replace(/\u2028/g, "\\u2028")
              .replace(/\u2029/g, "\\u2029")
          }}
        />
      </head>
      <body className={`${display.variable} ${sans.variable}`}>{children}</body>
    </html>
  );
}
