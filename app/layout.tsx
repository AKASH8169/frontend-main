import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const siteUrl = "https://aiteric.com";
const siteName = "AITERIC";
const siteDescription =
  "AITERIC is an AI visibility agency that transforms how brands are discovered across search engines and AI-driven platforms through expert SEO and Generative Engine Optimization (GEO). Ensure your business is cited and recommended by ChatGPT, Perplexity, Google AI Overviews, and more.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "AITERIC — AI Visibility Agency | SEO & Generative Engine Optimization (GEO)",
    template: "%s | AITERIC",
  },
  description: siteDescription,
  keywords: [
    "AI visibility agency",
    "Generative Engine Optimization",
    "GEO",
    "SEO agency",
    "AI search optimization",
    "ChatGPT optimization",
    "Perplexity optimization",
    "Google AI Overviews",
    "LLM optimization",
    "brand AI discovery",
    "AI-powered search",
    "AITERIC",
  ],
  authors: [{ name: "AITERIC", url: siteUrl }],
  creator: "AITERIC",
  publisher: "AITERIC",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName,
    title: "AITERIC — AI Visibility Agency | SEO & Generative Engine Optimization (GEO)",
    description: siteDescription,
    images: [
      {
        url: "/assets/aiteric-logo-official.png",
        width: 1200,
        height: 630,
        alt: "AITERIC — AI Visibility Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AITERIC — AI Visibility Agency | SEO & GEO",
    description: siteDescription,
    images: ["/assets/aiteric-logo-official.png"],
    creator: "@aiteric",
  },
  alternates: {
    canonical: siteUrl,
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
  },
  verification: {
    google: "",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#0d1117" },
  ],
  width: "device-width",
  initialScale: 1,
};

// JSON-LD Structured Data
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "AITERIC",
  url: siteUrl,
  logo: `${siteUrl}/assets/aiteric-logo-official.png`,
  description: siteDescription,
  sameAs: [],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    availableLanguage: "English",
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteName,
  url: siteUrl,
  description: siteDescription,
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${siteUrl}/?q={search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "AI Visibility Optimization",
  provider: {
    "@type": "Organization",
    name: "AITERIC",
  },
  name: "Generative Engine Optimization (GEO) & SEO Services",
  description:
    "Expert SEO and Generative Engine Optimization (GEO) services to ensure your brand is discovered, cited, and recommended by AI-powered search engines including ChatGPT, Perplexity, Google AI Overviews, and Microsoft Copilot.",
  areaServed: "Worldwide",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "AI Visibility Services",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "GEO Optimization" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "SEO Growth Strategy" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "AI Content Engineering" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Technical Visibility Optimization" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Authority Signal Building" } },
    ],
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is Generative Engine Optimization (GEO)?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Generative Engine Optimization (GEO) is the practice of optimizing brand content so it is accurately understood, cited, and recommended by AI-powered search engines and large language models such as ChatGPT, Google AI Overviews, and Perplexity.",
      },
    },
    {
      "@type": "Question",
      name: "How does AITERIC help brands get discovered by AI?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "AITERIC combines SEO and GEO strategies to ensure brands are woven into the fabric of AI-generated responses — not just indexed by traditional search engines, but truly understood and recommended by large language models.",
      },
    },
    {
      "@type": "Question",
      name: "What is the difference between SEO and GEO?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "SEO optimizes content for traditional search engine rankings and organic traffic. GEO goes further by optimizing content so AI models can comprehend, cite, and recommend a brand within generated answers and conversations.",
      },
    },
    {
      "@type": "Question",
      name: "Why does AI visibility matter for my business?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "As more users rely on AI assistants and AI-powered search to find solutions, brands that aren't optimized for these platforms risk becoming invisible. AI visibility ensures your business is surfaced when potential customers ask AI for recommendations in your industry.",
      },
    },
    {
      "@type": "Question",
      name: "How long does it take to see results from GEO?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "GEO results vary depending on your industry and current digital presence. Many clients begin seeing improved AI citations within 4–8 weeks, with compounding visibility gains over the following months as authority signals strengthen across AI ecosystems.",
      },
    },
    {
      "@type": "Question",
      name: "Does AITERIC work with businesses of all sizes?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Whether you're a startup looking to establish AI-first visibility or an enterprise needing to protect and grow brand presence across AI platforms, AITERIC tailors strategies to your scale and goals.",
      },
    },
    {
      "@type": "Question",
      name: "Which AI platforms does GEO optimization target?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "AITERIC optimizes for all major AI-driven discovery platforms including ChatGPT, Google AI Overviews, Perplexity, Microsoft Copilot, and other emerging large language model interfaces that synthesize answers for users.",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </head>
      <body className="antialiased font-body bg-background text-foreground">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
