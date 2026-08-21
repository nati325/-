import React from 'react';
import { businessInfo } from '@/data/siteData';
import ContactForm from '@/components/ContactForm';
import { Phone, Mail, MapPin, Clock, MessageCircle, Sparkles, CheckCircle2 } from 'lucide-react';

export const metadata = {
  title: `צור קשר והצעת מחיר | ${businessInfo.name}`,
  description: 'צרו קשר עם עידן פתרונות ויזמות להזמנת שירותי ניקיון בלחץ מים גבוה, ניקיון חניונים ואחזקת מבנים. טלפון: 054-9392221.',
};

export default function ContactPage() {
  return (
    <div className="py-12 space-y-16" dir="rtl">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-500/10 border border-brand-400/30 text-brand-300 text-xs sm:text-sm font-bold mb-4">
          <Sparkles className="w-4 h-4 text-brand-400" />
          <span>זמינים לכל שאלה ובקשה</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white mb-6">
          צור קשר עם {businessInfo.name}
        </h1>
        <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          נשמח לשמוע מכם, להעניק ייעוץ מקצועי ולהתאים עבורכם הצעת מחיר מדויקת ללא כל התחייבות.
        </p>
      </section>

      {/* Main Grid: Details & Form */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Details Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
              <h2 className="text-xl font-bold text-white border-b border-slate-800 pb-3">
                ערוצי התקשרות ישירים
              </h2>

              <div className="space-y-4">
                <a
                  href={`tel:${businessInfo.phone}`}
                  className="flex items-start gap-4 p-4 rounded-2xl bg-slate-950/80 border border-slate-800 hover:border-brand-500/40 transition-all text-white group"
                >
                  <div className="w-11 h-11 rounded-xl bg-brand-500/10 text-brand-400 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">חיוג ישיר</div>
                    <div className="font-bold text-base">{businessInfo.phone}</div>
                  </div>
                </a>

                <a
                  href={businessInfo.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-4 rounded-2xl bg-emerald-950/30 border border-emerald-500/30 hover:border-emerald-500/60 transition-all text-white group"
                >
                  <div className="w-11 h-11 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    <MessageCircle className="w-5 h-5 fill-emerald-400" />
                  </div>
                  <div>
                    <div className="text-xs text-emerald-300">וואטסאפ מהיר</div>
                    <div className="font-bold text-base">שלח הודעה מיידית</div>
                  </div>
                </a>

                <a
                  href={`mailto:${businessInfo.email}`}
                  className="flex items-start gap-4 p-4 rounded-2xl bg-slate-950/80 border border-slate-800 hover:border-brand-500/40 transition-all text-white group"
                >
                  <div className="w-11 h-11 rounded-xl bg-brand-500/10 text-brand-400 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">דואר אלקטרוני</div>
                    <div className="font-semibold text-sm">{businessInfo.email}</div>
                  </div>
                </a>

                <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-950/80 border border-slate-800 text-white">
                  <div className="w-11 h-11 rounded-xl bg-brand-500/10 text-brand-400 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">שעות פעילות</div>
                    <div className="text-xs leading-relaxed mt-0.5">{businessInfo.workingHours}</div>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-950/80 border border-slate-800 text-white">
                  <div className="w-11 h-11 rounded-xl bg-brand-500/10 text-brand-400 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">אזור פעילות</div>
                    <div className="text-sm font-semibold">{businessInfo.area}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
