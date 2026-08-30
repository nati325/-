import type { Metadata } from 'next';
import { Heebo } from 'next/font/google';
import './globals.css';
import SiteChrome from '@/components/SiteChrome';
import JsonLd from '@/components/JsonLd';
import { businessInfo } from '@/data/siteData';
import { getSiteUrl } from '@/lib/siteUrl';

const heebo = Heebo({
  subsets: ['hebrew', 'latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-heebo',
  display: 'swap',
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${businessInfo.name} | שירותי ניקיון מתקדמים בלחץ מים גבוה`,
    template: `%s | ${businessInfo.name}`,
  },
  description: businessInfo.overview,
  keywords: [
    'ניקיון חניונים',
    'שטיפה בלחץ מים גבוה',
    'ניקיון דירות לאחר שיפוץ',
    'אחזקת מבנים',
    'ניקיון חזיתות',
    'ניקיון מוסדות',
    'עידן פתרונות ויזמות',
  ],
  authors: [{ name: businessInfo.name }],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: `${businessInfo.name} | שירותי ניקיון מתקדמים בלחץ מים גבוה`,
    description: businessInfo.overview,
    url: siteUrl,
    siteName: businessInfo.name,
    images: [
      {
        url: businessInfo.coverImage,
        width: 1200,
        height: 630,
        alt: businessInfo.name,
      },
    ],
    locale: 'he_IL',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${businessInfo.name} | שירותי ניקיון בלחץ מים גבוה`,
    description: businessInfo.overview,
    images: [businessInfo.coverImage],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="he" dir="rtl" className={`${heebo.variable}`}>
      <body className="bg-surface text-ink min-h-screen flex flex-col font-heebo">
        <JsonLd />
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
