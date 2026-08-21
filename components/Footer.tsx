import React from 'react';
import Link from 'next/link';
import { Phone, Mail, MapPin, MessageCircle, Sparkles, Clock, CheckCircle2 } from 'lucide-react';
import { businessInfo, services, articles } from '@/data/siteData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800" dir="rtl">
      {/* Top Banner with High CTA */}
      <div className="bg-gradient-to-r from-brand-950 via-slate-900 to-brand-950 border-b border-slate-800/80 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-right">
            <div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
                צריכים ניקיון יסודי בלחץ מים גבוה?
              </h3>
              <p className="text-slate-300 text-base max-w-xl">
                צוות המומחים של {businessInfo.name} זמין עבורכם לכל שאלה, ייעוץ והצעת מחיר מותאמת אישית.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={businessInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-base shadow-xl shadow-emerald-950/40 transition-all hover:scale-105"
              >
                <MessageCircle className="w-5 h-5 fill-white" />
                <span>הודעה בוואטסאפ</span>
              </a>
              <a
                href={`tel:${businessInfo.phone}`}
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-base shadow-xl shadow-brand-950/40 transition-all hover:scale-105"
              >
                <Phone className="w-5 h-5" />
                <span>חיוג טלפוני: {businessInfo.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Col */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-cyan-400 flex items-center justify-center text-white shadow-lg">
                <Sparkles className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-xl text-white tracking-tight">
                  {businessInfo.name}
                </span>
                <span className="text-xs text-brand-400 font-medium">
                  פתרונות ניקיון מתקדמים
                </span>
              </div>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              {businessInfo.overview}
            </p>
            <div className="pt-2 flex flex-col gap-2 text-xs text-slate-400">
              <div className="flex items-center gap-2 text-emerald-400 font-medium">
                <CheckCircle2 className="w-4 h-4" />
                <span>עבודה עם ביטוח מלא והסמכות תקן</span>
              </div>
              <div className="flex items-center gap-2 text-brand-400 font-medium">
                <CheckCircle2 className="w-4 h-4" />
                <span>ציוד לחץ מים תעשייתי מתקדם</span>
              </div>
            </div>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="text-white font-bold text-base mb-4 border-b border-slate-800 pb-2 inline-block">
              השירותים שלנו
            </h4>
            <ul className="space-y-2.5 text-sm">
              {services.map((srv) => (
                <li key={srv.slug}>
                  <Link
                    href={`/services/${srv.slug}`}
                    className="text-slate-400 hover:text-brand-300 transition-colors flex items-center gap-1.5"
                  >
                    <span className="text-brand-500 font-bold">›</span>
                    <span>{srv.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links & Articles */}
          <div>
            <h4 className="text-white font-bold text-base mb-4 border-b border-slate-800 pb-2 inline-block">
              מאמרים ומידע מקצועי
            </h4>
            <ul className="space-y-2.5 text-sm">
              {articles.map((art) => (
                <li key={art.slug}>
                  <Link
                    href={`/blog/${art.slug}`}
                    className="text-slate-400 hover:text-brand-300 transition-colors line-clamp-1 flex items-center gap-1.5"
                  >
                    <span className="text-brand-500 font-bold">›</span>
                    <span>{art.title}</span>
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link
                  href="/about"
                  className="text-slate-400 hover:text-brand-300 transition-colors flex items-center gap-1.5"
                >
                  <span className="text-brand-500 font-bold">›</span>
                  <span>אודות החברה והחזון</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-slate-400 hover:text-brand-300 transition-colors flex items-center gap-1.5"
                >
                  <span className="text-brand-500 font-bold">›</span>
                  <span>עמוד יצירת קשר</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-white font-bold text-base mb-4 border-b border-slate-800 pb-2 inline-block">
              פרטי התקשרות
            </h4>
            <div className="space-y-3.5 text-sm">
              <a
                href={`tel:${businessInfo.phone}`}
                className="flex items-start gap-3 text-slate-300 hover:text-white group"
              >
                <Phone className="w-4 h-4 text-brand-400 mt-1 shrink-0 group-hover:scale-110 transition-transform" />
                <div>
                  <div className="text-xs text-slate-400">טלפון להזמנות</div>
                  <div className="font-semibold text-white">{businessInfo.phone}</div>
                </div>
              </a>

              <a
                href={`mailto:${businessInfo.email}`}
                className="flex items-start gap-3 text-slate-300 hover:text-white group"
              >
                <Mail className="w-4 h-4 text-brand-400 mt-1 shrink-0 group-hover:scale-110 transition-transform" />
                <div>
                  <div className="text-xs text-slate-400">דואר אלקטרוני</div>
                  <div className="font-semibold text-white">{businessInfo.email}</div>
                </div>
              </a>

              <div className="flex items-start gap-3 text-slate-300">
                <MapPin className="w-4 h-4 text-brand-400 mt-1 shrink-0" />
                <div>
                  <div className="text-xs text-slate-400">אזור פעילות</div>
                  <div>{businessInfo.area}</div>
                </div>
              </div>

              <div className="flex items-start gap-3 text-slate-300">
                <Clock className="w-4 h-4 text-brand-400 mt-1 shrink-0" />
                <div>
                  <div className="text-xs text-slate-400">שעות פעילות</div>
                  <div className="text-xs leading-relaxed">{businessInfo.workingHours}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="border-t border-slate-800/80 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-3">
          <p>© {currentYear} {businessInfo.name}. כל הזכויות שמורות.</p>
          <p className="flex items-center gap-1">
            <span>נבנה בסטנדרט ביצועים ו-SEO מוביל ב-Next.js</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
