import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Sukumar Patra — Technical Business Analyst | Data, BI & Applied AI',
  description: 'Business Analyst with 6+ years across enterprise delivery at Tech Mahindra and independent analytics consulting for healthcare, manufacturing and public-sector clients. SQL, Python, Power BI, RAG pipelines.',
  icons: { icon: '/favicon.svg' },
  openGraph: { title: 'Sukumar Patra — Technical Business Analyst', description: 'Requirements to data model to production dashboard — the whole path. Data, BI and applied AI delivery from Bengaluru.', type: 'website' },
  twitter: { card: 'summary', title: 'Sukumar Patra — Technical Business Analyst', description: 'Data, BI and applied AI. 6+ years across enterprise delivery and independent consulting.' },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
