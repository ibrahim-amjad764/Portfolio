// ─── app/layout.js ─────────────────────────────────────────────────────────

import { Inter, Fraunces, JetBrains_Mono } from "next/font/google";
import "./globals.css";

import { AppProvider } from "../lib/AppContext";
import ThemeToaster from "../components/ThemeToaster";
import userData from "../lib/data";

// ─────────────────────────────────────────────────────────────────────────────
// Fonts
// ─────────────────────────────────────────────────────────────────────────────

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains",
});

// ─────────────────────────────────────────────────────────────────────────────
// Site URL
// ─────────────────────────────────────────────────────────────────────────────

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://ibrahimamjad-portfolio.vercel.app";

// ─────────────────────────────────────────────────────────────────────────────
// Metadata
// ─────────────────────────────────────────────────────────────────────────────

export const metadata = {
  metadataBase: new URL(BASE_URL),

  title: {
    default: `${userData.name} — ${userData.role}`,
    template: `%s | ${userData.name}`,
  },

  description: `${userData.bio.slice(0, 155).trim()}…`,

  keywords: [
    userData.role,
    "developer",
    "portfolio",
    "full-stack",
    "web development",
    ...userData.skills.slice(0, 6).map((s) => s.name),
  ],

  authors: [
    {
      name: userData.name,
      url: BASE_URL,
    },
  ],

  creator: userData.name,
  publisher: userData.name,

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
    },
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: BASE_URL,
    siteName: `${userData.name} Portfolio`,
    title: `${userData.name} — ${userData.role}`,
    description: `${userData.bio.slice(0, 155).trim()}…`,

    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${userData.name} — ${userData.role} Portfolio`,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: `${userData.name} — ${userData.role}`,
    description: `${userData.bio.slice(0, 155).trim()}…`,
    images: ["/og-image.png"],
  },

  alternates: {
    canonical: BASE_URL,
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// Structured data — Person schema, verified fields only
// ─────────────────────────────────────────────────────────────────────────────

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: userData.name,
  url: BASE_URL,
  email: `mailto:${userData.email}`,
  jobTitle: userData.role,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lahore",
    addressCountry: "PK",
  },
  sameAs: [userData.github, userData.linkedin].filter(Boolean),
};

// ─────────────────────────────────────────────────────────────────────────────
// Root Layout
// ─────────────────────────────────────────────────────────────────────────────

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <link rel="icon" href="/favicon.ico" sizes="any" />

        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />

        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />

        <link rel="manifest" href="/manifest.json" />

        <meta name="theme-color" content="#12100D" />

        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>

      <body
        className={`
          ${inter.variable}
          ${fraunces.variable}
          ${jetbrains.variable}
          font-sans
          antialiased
        `}
        suppressHydrationWarning
      >
        {/* ─────────────────────────────────────────────────────────────
            App Provider

            Cursor needs AppContext because it reads:
            const { template } = useApp();

            Therefore CursorProvider must be INSIDE AppProvider.
        ───────────────────────────────────────────────────────────── */}

        <AppProvider>
          {children}
          <ThemeToaster />
        </AppProvider>
      </body>
    </html>
  );
}
