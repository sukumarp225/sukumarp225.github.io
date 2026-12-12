import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono, Outfit } from 'next/font/google';
import { hero, site } from './content';
import './globals.css';

const geistSans = Geist({
  variable: '--font-sans',
  subsets: ['latin'],
  display: 'swap',
});
// Display face: geometric, single-storey a, circular bowls, even stroke.
// Self-hosted at build time by next/font (OFL); swap + fallback metrics avoid layout shift.
const outfit = Outfit({
  variable: '--font-display',
  subsets: ['latin'],
  display: 'swap',
});
const geistMono = Geist_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
  display: 'swap',
});

const title = 'Sukumar Patra — Technical Business Analyst · Data & Applied AI';
const description =
  'Sukumar Patra builds intelligent systems, digital products and experiences — business analysis, data and applied AI, from requirements to production. Based in Bengaluru.';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  alternates: { canonical: '/' },
  icons: { icon: '/favicon.svg' },
  authors: [{ name: site.name }],
  openGraph: {
    title,
    description: hero.headline,
    url: '/',
    siteName: site.name,
    type: 'website',
    locale: 'en_IN',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: `${site.name} — ${site.role}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description: hero.headline,
    images: ['/og-image.jpg'],
  },
};

export const viewport: Viewport = {
  themeColor: '#F7F7F5',
  width: 'device-width',
  initialScale: 1,
};

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  url: site.url,
  email: `mailto:${site.email}`,
  jobTitle: 'Technical Business Analyst',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Bengaluru',
    addressCountry: 'IN',
  },
  sameAs: [site.linkedin, site.github],
  knowsAbout: [
    'Business Analysis',
    'Business Intelligence',
    'Power BI',
    'SQL',
    'Python',
    'RAG',
    'LLM Agents',
    'LangChain',
    'n8n',
  ],
};

// Framer renders entrance start-states inline; without JS, show everything as-is.
const noScriptCss = `.rt-word,.rt-char,[style*="opacity"],[style*="clip-path"],[style*="transform"]{opacity:1!important;clip-path:none!important;transform:none!important}`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${outfit.variable} ${geistMono.variable}`}
    >
      <head>
        <noscript>
          <style dangerouslySetInnerHTML={{ __html: noScriptCss }} />
        </noscript>
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
