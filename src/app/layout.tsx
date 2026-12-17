import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/context/LanguageContext';
import { SiteHeader } from '@/components/SiteHeader';
import { MobileBottomNav } from '@/components/MobileBottomNav';
import { CommandSearch } from '@/components/CommandSearch';

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  display: 'swap',
});

const ADSENSE_CLIENT_ID =
  process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID?.trim() || 'ca-pub-7870310846929838';

export const metadata: Metadata = {
  metadataBase: new URL('https://limonscore.com'),
  title: {
    default: 'LimonScore — Canlı Maç Skorları, İstatistikler ve Futbol Rehberleri',
    template: '%s | LimonScore',
  },
  description:
    'LimonScore ile Süper Lig, Premier League, Şampiyonlar Ligi ve dünya liglerinden canlı maç skorları, puan durumları, 2D saha dizilişleri ve özgün futbol analiz rehberleri.',
  openGraph: {
    siteName: 'LimonScore',
    url: 'https://limonscore.com',
    type: 'website',
    locale: 'tr_TR',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className="dark">
      <head>
        <meta name="google-adsense-account" content={ADSENSE_CLIENT_ID} />
        <script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`}
          crossOrigin="anonymous"
        />
      </head>
      <body className={`${inter.className} bg-slate-950 text-slate-100 antialiased`}>
        <LanguageProvider>
          <SiteHeader />
          {children}
          <MobileBottomNav />
          <CommandSearch />
        </LanguageProvider>
      </body>
    </html>
  );
}