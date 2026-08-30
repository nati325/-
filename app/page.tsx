import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Phone } from 'lucide-react';
import { businessInfo, services, testimonials } from '@/data/siteData';
import { getArticles } from '@/lib/articlesStore';
import ServiceCard from '@/components/ServiceCard';
import ArticleCard from '@/components/ArticleCard';
import ContactForm from '@/components/ContactForm';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import TrackedWhatsAppLink from '@/components/TrackedWhatsAppLink';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const articles = await getArticles();
  const featuredServices = services.slice(0, 3);
  const featuredArticles = articles.slice(0, 2);
  const quote = testimonials[0];

  return (
    <div className="pb-16">
      <section className="relative min-h-[85vh] -mt-16 flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={businessInfo.coverImage}
            alt=""
            fill
            priority
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-950/85 via-brand-950/40 to-brand-950/20" />
        </div>

        <div
          className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 pt-28 sm:pb-20"
          dir="rtl"
        >
          <div className="max-w-2xl animate-fade-up">
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.15] mb-4">
              {businessInfo.name}
            </h1>
            <p className="text-white/90 text-base sm:text-lg max-w-lg mb-8 leading-relaxed">
              ניקיון בלחץ מים גבוה לחניונים, חזיתות, דירות ומבנים — עם ציוד תעשייתי ועבודה מסודרת בשטח.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <TrackedWhatsAppLink href={businessInfo.whatsappUrl} className="btn-whatsapp">
                <WhatsAppIcon className="w-5 h-5" />
                <span>דברו איתנו בוואטסאפ</span>
              </TrackedWhatsAppLink>
              <Link
                href="/services"
                className="btn-secondary !bg-white/10 !text-white !border-white/25 hover:!bg-white/20"
              >
                <span>השירותים</span>
                <ArrowLeft className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20" dir="rtl">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-ink">מה אנחנו עושים</h2>
          <Link href="/services" className="text-brand-700 font-semibold text-sm hover:text-brand-800 inline-flex items-center gap-1">
            כל השירותים
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {featuredServices.map((srv) => (
            <ServiceCard key={srv.slug} service={srv} />
          ))}
        </div>
      </section>

      <section className="bg-surface-muted border-y border-[var(--line)]" dir="rtl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="relative h-64 sm:h-80 lg:h-[22rem] order-2 lg:order-1 overflow-hidden">
              <Image
                src={services[0]?.images[0] || businessInfo.coverImage}
                alt="עבודה בשטח"
                fill
                className="object-cover"
              />
            </div>
            <div className="space-y-5 order-1 lg:order-2">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-ink leading-tight">
                עבודה נקייה, בלי סיסמאות
              </h2>
              <p className="text-ink-soft leading-relaxed">
                מגיעים עם ציוד לחץ מים מתאים, מתאמים שעות שלא מפריעות לדיירים או לעסק, ומשאירים אחרינו שטח שבאמת נראה אחרת.
              </p>
              <p className="text-ink-soft leading-relaxed">
                {businessInfo.area}. שעות פעילות: {businessInfo.workingHours.split('|')[0].trim()}.
              </p>
              <Link href="/about" className="inline-flex items-center gap-1 text-brand-700 font-semibold hover:text-brand-800">
                עוד עלינו
                <ArrowLeft className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {quote && (
        <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20" dir="rtl">
          <blockquote className="space-y-5">
            <p className="text-xl sm:text-2xl text-ink leading-relaxed font-medium">
              &ldquo;{quote.content}&rdquo;
            </p>
            <footer className="text-sm text-ink-muted">
              <span className="font-semibold text-ink">{quote.name}</span>
              {' · '}
              {quote.role}
              {quote.company ? `, ${quote.company}` : ''}
            </footer>
          </blockquote>
        </section>
      )}

      {featuredArticles.length > 0 && (
        <section className="bg-white border-y border-[var(--line)] py-16" dir="rtl">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-ink">מהבלוג</h2>
              <Link href="/blog" className="text-brand-700 font-semibold text-sm hover:text-brand-800 inline-flex items-center gap-1">
                עוד מאמרים
                <ArrowLeft className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {featuredArticles.map((art) => (
                <ArticleCard key={art.slug} article={art} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20" dir="rtl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-ink leading-tight">
              רוצים הצעת מחיר?
            </h2>
            <p className="text-ink-soft leading-relaxed">
              כתבו כמה פרטים — נחזור אליכם בוואטסאפ עם הכוונה והצעה.
            </p>
            <a
              href={`tel:${businessInfo.phone}`}
              className="inline-flex items-center gap-2 text-ink font-semibold hover:text-brand-700"
            >
              <Phone className="w-4 h-4 text-brand-700" />
              {businessInfo.phone}
            </a>
          </div>
          <div className="lg:col-span-8">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
