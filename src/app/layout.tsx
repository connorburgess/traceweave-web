import "@fontsource/archivo/800.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "@fontsource/ibm-plex-mono/600.css";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource/ibm-plex-sans/700.css";
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { resolveHref } from "@/components/RichText";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { TraceweaveMotion } from "@/components/TraceweaveMotion";
import { SPEC_DRAFT_VERSION } from "@/data/facts";
import { getSiteFooterContent, getSiteHeaderContent } from "@/lib/content";
import { DOCS_URL, SITE_URL, SPEC_REPO_URL } from "@/lib/sources";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#F9F9F7",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Traceweave — Open specification for checkable content reuse evidence",
    template: "%s — Traceweave",
  },
  description:
    "Traceweave is an open specification for recognising your own work when it turns up somewhere else, and for producing evidence of the match that anyone can re-run and check.",
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Traceweave",
    title: "Traceweave — Open specification for checkable content reuse evidence",
    description:
      "Traceweave is an open specification for recognising your own work when it turns up somewhere else, and for producing evidence of the match that anyone can re-run and check.",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Traceweave — Open specification for checkable content reuse evidence",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Traceweave — Open specification for checkable content reuse evidence",
    description:
      "Traceweave is an open specification for recognising your own work when it turns up somewhere else, and for producing evidence of the match that anyone can re-run and check.",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Traceweave — Open specification for checkable content reuse evidence",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "-IPyg_NLzCVoP4Do0sTipMdGrcSmx-b_D8wxAGjufO0",
  },
};

const GA_MEASUREMENT_ID = "G-17KBP81X68";
const CLARITY_PROJECT_ID = "zl09brad3y";
const CF_BEACON_TOKEN = "d4569bcc80944a4fad64a12ce65f56e3";

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("traceweave-theme");if(t==="dark"){document.documentElement.setAttribute("data-theme","dark");}if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.classList.add("has-motion");setTimeout(function(){document.documentElement.classList.add("hero-entered");},1500);}}catch(e){}})();`;

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: "Traceweave",
      url: SITE_URL,
      description:
        "Traceweave is an open specification for recognising your own work when it turns up somewhere else, and for producing evidence of the match that anyone can re-run and check.",
      inLanguage: "en",
    },
    {
      "@type": "SoftwareSourceCode",
      name: "Traceweave Specification",
      version: SPEC_DRAFT_VERSION,
      codeRepository: SPEC_REPO_URL,
      url: SITE_URL,
      description:
        "Traceweave is an open specification for recognising your own work when it turns up somewhere else, and for producing evidence of the match that anyone can re-run and check. Designed to cover source code, writing, images and audio on one shared evidence format, with Go and Rust as the first two case studies.",
      programmingLanguage: ["Rust", "Go"],
      license: [
        "https://creativecommons.org/licenses/by/4.0/",
        "https://www.apache.org/licenses/LICENSE-2.0",
      ],
      sameAs: [DOCS_URL, SPEC_REPO_URL],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headerContent = getSiteHeaderContent();
  const footerContent = getSiteFooterContent();
  const docsUrl = resolveHref(headerContent.docsHref).url;

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
        />
      </head>
      <body>
        <TraceweaveMotion />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <SiteHeader
          brandName={headerContent.brandName}
          navItems={headerContent.navItems}
          docsLabel={headerContent.docsLabel}
          docsUrl={docsUrl}
        />
        <main id="main-content">{children}</main>
        <SiteFooter content={footerContent} />
        <Analytics />
        <SpeedInsights />
        {process.env.NODE_ENV === "production" && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${GA_MEASUREMENT_ID}');`}
            </Script>
            <Script id="microsoft-clarity" strategy="afterInteractive">
              {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${CLARITY_PROJECT_ID}");`}
            </Script>
            <Script
              src="https://static.cloudflareinsights.com/beacon.min.js"
              data-cf-beacon={JSON.stringify({ token: CF_BEACON_TOKEN })}
              strategy="afterInteractive"
            />
          </>
        )}
      </body>
    </html>
  );
}
