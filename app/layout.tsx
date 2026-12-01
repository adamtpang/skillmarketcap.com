import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://skillmarketcap.com"),
  title: {
    default: "Skill Market Cap · what the job market is actually asking for",
    template: "%s · Skill Market Cap",
  },
  description:
    "A demand ranking of skills from public employer job boards, with each employer weighted equally. Directional, sourced, and honest about what it does not measure.",
  alternates: {
    canonical: "https://skillmarketcap.com",
  },
  openGraph: {
    title: "Skill Market Cap",
    description:
      "Which skills appear across public employer job boards, ranked with equal weight per employer.",
    url: "https://skillmarketcap.com",
    siteName: "Skill Market Cap",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Skill Market Cap",
    description: "Skill demand from public job boards, with equal weight per employer.",
  },
};

// Real entities only. Organization.sameAs points at skill.supply, the only
// other official property linked from this site (nav, footer, and CTA in
// app/page.tsx): same author, same "Talent Trifecta" thesis, documented as
// kin in HANDOFF_FROM_SKILL_SUPPLY.md. No SearchAction: this site has no
// search feature to describe.
const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://skillmarketcap.com/#organization",
    name: "Skill Market Cap",
    url: "https://skillmarketcap.com",
    sameAs: ["https://skill.supply"],
  },
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": "https://skillmarketcap.com/#operator",
    name: "Adam Pang",
    url: "https://adampang.com",
    sameAs: ["https://github.com/adamtpang"],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://skillmarketcap.com/#website",
    name: "Skill Market Cap",
    url: "https://skillmarketcap.com",
    description:
      "A demand ranking of skills from public employer job boards, with equal weight per employer.",
    publisher: { "@id": "https://skillmarketcap.com/#organization" },
    creator: { "@id": "https://skillmarketcap.com/#operator" },
  },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Script id="posthog-fleet" strategy="afterInteractive">{`(function(){if(window.__posthogFleet)return;window.__posthogFleet=1;var s=document.createElement('script');s.async=true;s.src='https://us-assets.i.posthog.com/static/array.js';s.onload=function(){if(!window.posthog||!window.posthog.init)return;window.posthog.init('phc_FCpCP9mIsb9IcxpX0Qqi6FmJ48sVvscAYIrZmtRHIq4',{api_host:'https://us.i.posthog.com',person_profiles:'identified_only',capture_pageview:'history_change',capture_pageleave:true,autocapture:false,disable_session_recording:true,disable_surveys:true,loaded:function(p){p.register({site:location.hostname})}});};document.head.appendChild(s);})();`}</Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
