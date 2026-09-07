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
  title: 'Sukumar Patra — Business Analyst & Entrepreneur',
  description: 'Deconstructing complexity into automated, profitable systems. Explore Sukumar Patra’s work in data, automation, and AI ventures.',
  icons: { icon: '/favicon.svg' },
  openGraph: { title: 'Sukumar Patra — Business Analyst & Entrepreneur', description: 'Data, automation, and strategic insight. Explore my work and ventures.', type: 'website' },
  twitter: { card: 'summary', title: 'Sukumar Patra — Portfolio', description: 'Deconstructing complexity into automated, profitable systems.' },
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
