import type { Metadata, Viewport } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { profile, socials } from "@/data/portfolio";
import "./globals.css";

const title = `${profile.name} — Software Engineer (Backend, AI & Systems)`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: title, template: `%s · ${profile.name}` },
  description: profile.seoDescription,
  applicationName: profile.handle,
  authors: [{ name: profile.name, url: socials.github }],
  creator: profile.name,
  keywords: [
    "Kailash",
    "Software Development Engineer",
    "Backend Engineer",
    "AI Engineer",
    "Systems Engineer",
    "Node.js",
    "FastAPI",
    "PostgreSQL",
    "AWS Lambda",
    "GraphRAG",
    "Agentic AI",
    "C++20",
    "OpenVINO",
    "Debian",
    "VNIT Nagpur",
    "NIT Nagpur",
    "Institute of National Importance",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: profile.handle,
    title,
    description: profile.headline + " " + profile.subheadline,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: profile.headline,
  },
  robots: { index: true, follow: true },
  formatDetection: { email: false, telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#09090B",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "Software Engineer",
  email: `mailto:${profile.email}`,
  url: profile.siteUrl,
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Visvesvaraya National Institute of Technology, Nagpur (NIT Nagpur) — Institute of National Importance",
  },
  sameAs: Object.values(socials),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <a
          href="#projects"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md focus:bg-fg focus:px-3 focus:py-2 focus:text-sm focus:text-bg"
        >
          Skip to projects
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
