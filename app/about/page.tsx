import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { businessInfo, whyChooseUs, stats } from '@/data/siteData';
import SectionHeading from '@/components/SectionHeading';
import { Sparkles, ShieldCheck, Award, ThumbsUp, Clock, Phone, MessageCircle } from 'lucide-react';

export const metadata = {
  title: `אודותינו וחזון החברה | ${businessInfo.name}`,
  description: 'הכירו את עידן פתרונות ויזמות – מומחים לשירותי ניקיון מתקדמים בלחץ מים גבוה, אחזקת מבנים וניקיון מוסדי בפריסה ארצית.',
};

export default function AboutPage() {
  return (
    <div className="py-12 space-y-20" dir="rtl">
      {/* Top Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-500/10 border border-brand-400/30 text-brand-300 text-xs sm:text-sm font-bold mb-4">
            <Sparkles className="w-4 h-4 text-brand-400" />
            <span>אודות עידן פתרונות ויזמות</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white mb-6">
            עוצמה, אמינות ומצוינות בשירות
          </h1>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            מתמחים במתן שירותי ניקיון מתקדמים בלחץ מים גבוה למגוון רחב של לקוחות – פרטיים, עסקיים ומוסדיים.
          </p>
        </div>

        {/* Story Section */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-8 sm:p-12 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                מי אנחנו?
              </h2>
              <div className="space-y-4 text-slate-300 text-base leading-relaxed whitespace-pre-line">
                <p>{businessInfo.bio}</p>
                <p>{businessInfo.vision}</p>
              </div>

              <div className="pt-4 flex flex-wrap gap-4">
                <a
                  href={businessInfo.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-xl shadow-emerald-950/40"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>שיחה בוואטסאפ עם עידן</span>
                </a>
                <a
                  href={`tel:${businessInfo.phone}`}
                  className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm border border-slate-700"
                >
                  <Phone className="w-4 h-4 text-brand-400" />
                  <span>{businessInfo.phone}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 relative h-80 sm:h-96 rounded-2xl overflow-hidden border border-slate-800 shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1622123529877-276d00b9d84e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                alt="שירותי ניקיון ואחזקה"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center space-y-1">
              <div className="text-3xl sm:text-4xl font-black text-brand-400">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-semibold text-slate-300">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="עקרונות העבודה שלנו"
          title="למה לסמוך על עידן פתרונות ויזמות?"
          subtitle="אנו פועלים לפי סטנדרטים בינלאומיים של איכות, בטיחות ואמינות."
          light
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyChooseUs.map((item, idx) => (
            <div
              key={idx}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3"
            >
              <div className="w-10 h-10 rounded-xl bg-brand-500/20 text-brand-400 flex items-center justify-center font-bold">
                ✓
              </div>
              <h3 className="text-base font-bold text-white">{item.title}</h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
