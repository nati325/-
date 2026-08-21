import type { Metadata } from 'next';
import { Heebo } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { businessInfo } from '@/data/siteData';

const heebo = Heebo({
  subsets: ['hebrew', 'latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-heebo',
  display: 'swap',
});

export const metadata: Metadata = {
  title: `${businessInfo.name} | שירותי ניקיון מתקדמים בלחץ מים גבוה`,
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
  openGraph: {
    title: `${businessInfo.name} | שירותי ניקיון מתקדמים בלחץ מים גבוה`,
    description: businessInfo.overview,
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
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="he" dir="rtl" className={`${heebo.variable}`}>
      <body className="bg-slate-950 text-slate-100 min-h-screen flex flex-col font-heebo">
        <Navbar />
        <main className="flex-1 pt-16">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
