import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  Sparkles, 
  Phone, 
  MessageCircle, 
  ArrowLeft, 
  CheckCircle2, 
  ShieldCheck, 
  Award, 
  Building2, 
  Clock, 
  ChevronRight,
  Star,
  Zap,
  Users
} from 'lucide-react';
import { 
  businessInfo, 
  services, 
  articles, 
  stats, 
  processSteps, 
  whyChooseUs, 
  testimonials 
} from '@/data/siteData';
import SectionHeading from '@/components/SectionHeading';
import ServiceCard from '@/components/ServiceCard';
import ArticleCard from '@/components/ArticleCard';
import ContactForm from '@/components/ContactForm';

export default function HomePage() {
  return (
    <div className="space-y-24 pb-20">
      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-slate-950 pt-8 pb-16">
        {/* Background Image with Overlay & Gradients */}
        <div className="absolute inset-0 z-0">
          <Image
            src={businessInfo.coverImage}
            alt={businessInfo.name}
            fill
            priority
            className="object-cover object-center opacity-25 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-slate-950/60" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-900/30 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center" dir="rtl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-500/10 border border-brand-400/30 text-brand-300 text-xs sm:text-sm font-bold mb-6 shadow-inner animate-pulse-slow">
            <Sparkles className="w-4 h-4 text-brand-400" />
            <span>המומחים לשטיפה בלחץ מים גבוה ואחזקת מבנים</span>
          </div>

          {/* Main Title */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight sm:leading-tight max-w-4xl mx-auto mb-6">
            סטנדרט חדש של ניקיון, <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-brand-400 via-cyan-300 to-emerald-400 bg-clip-text text-transparent">
              עוצמה ומקצועיות ללא פשרות
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-slate-300 text-base sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            {businessInfo.overview}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
            <a
              href={businessInfo.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-bold text-base shadow-xl shadow-emerald-950/50 hover:scale-105 active:scale-95 transition-all"
            >
              <MessageCircle className="w-5 h-5 fill-white" />
              <span>הצעת מחיר מהירה בוואטסאפ</span>
            </a>

            <Link
              href="/services"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-slate-900/90 hover:bg-slate-800 text-white font-bold text-base border border-slate-700 hover:border-brand-400 shadow-xl transition-all"
            >
              <span>לכל השירותים שלנו</span>
              <ArrowLeft className="w-4 h-4 text-brand-400" />
            </Link>
          </div>

          {/* Highlights Badges */}
          <div className="mt-14 pt-8 border-t border-slate-800/80 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto text-slate-300 text-xs sm:text-sm font-semibold">
            <div className="flex items-center justify-center gap-2 bg-slate-900/60 py-2.5 px-3 rounded-xl border border-slate-800/60">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>ציוד לחץ מים תעשייתי</span>
            </div>
            <div className="flex items-center justify-center gap-2 bg-slate-900/60 py-2.5 px-3 rounded-xl border border-slate-800/60">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>עבודה בגובה ובטיחות</span>
            </div>
            <div className="flex items-center justify-center gap-2 bg-slate-900/60 py-2.5 px-3 rounded-xl border border-slate-800/60">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>זמינות בשעות גמישות</span>
            </div>
            <div className="flex items-center justify-center gap-2 bg-slate-900/60 py-2.5 px-3 rounded-xl border border-slate-800/60">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>פריסה בפריסה ארצית</span>
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20" dir="rtl">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 bg-slate-900/95 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-black/50">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center space-y-1 p-2">
              <div className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-brand-400 to-cyan-300 bg-clip-text text-transparent">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-semibold text-slate-300">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED SERVICES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" dir="rtl">
        <SectionHeading
          badge="ההתמחויות שלנו"
          title="שירותי ניקיון ואחזקה מקצועיים"
          subtitle="אנו מספקים פתרונות ניקיון מתקדמים ומותאמים אישית למגזר הפרטי, העסקי והמוסדי, תוך שימוש בציוד המוביל בעולם."
          light
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((srv) => (
            <ServiceCard key={srv.slug} service={srv} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-brand-300 hover:text-white font-bold text-sm border border-slate-700 hover:border-brand-400 shadow-lg transition-all"
          >
            <span>לפירוט המלא של כל השירותים והמחירים</span>
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-slate-900/60 py-20 border-y border-slate-800/80" dir="rtl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="למה אנחנו?"
            title="היתרונות שמעניקים לכם שקט נפשי"
            subtitle="כאשר אתם בוחרים בעידן פתרונות ויזמות, אתם מקבלים שותף אמין שמחויב לתוצאה מבריקה ולשירות ללא פשרות."
            light
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseUs.map((item, idx) => (
              <div
                key={idx}
                className="bg-slate-950/80 border border-slate-800/90 rounded-2xl p-6 hover:border-brand-500/40 hover:bg-slate-900/80 transition-all duration-300 flex flex-col justify-between space-y-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-500/10 text-brand-400 border border-brand-500/20 flex items-center justify-center group-hover:scale-110 group-hover:bg-brand-500 group-hover:text-white transition-all duration-300">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-brand-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT PREVIEW & VISION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" dir="rtl">
        <div className="bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 rounded-3xl overflow-hidden p-8 sm:p-12 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-brand-500/20 text-brand-300 border border-brand-500/30">
                <span>קצת עלינו</span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
                חזון ומחויבות למצוינות <br />
                <span className="text-brand-400">בעידן פתרונות ויזמות</span>
              </h2>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed whitespace-pre-line font-light">
                {businessInfo.vision}
              </p>

              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-sm shadow-lg shadow-brand-900/40 transition-all"
                >
                  <span>קרא עוד אודותינו</span>
                  <ArrowLeft className="w-4 h-4" />
                </Link>
                <a
                  href={`tel:${businessInfo.phone}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm border border-slate-700 transition-all"
                >
                  <Phone className="w-4 h-4 text-brand-400" />
                  <span>שיחת ייעוץ אישית</span>
                </a>
              </div>
            </div>

            <div className="relative h-80 sm:h-96 rounded-2xl overflow-hidden border border-slate-800 shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1669101602108-fa5ba89507ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                alt="שירותי ניקיון מקצועיים"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 right-6 left-6 p-4 rounded-xl bg-slate-900/90 backdrop-blur-md border border-slate-800 text-white">
                <div className="text-xs font-semibold text-brand-300 mb-1">איכות ללא פשרות</div>
                <div className="text-sm font-bold">שטיפה בלחץ מים גבוה והסרת לכלוך עיקש במיוחד</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS STEPS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" dir="rtl">
        <SectionHeading
          badge="איך זה עובד?"
          title="תהליך עבודה פשוט, מהיר ושקוף"
          subtitle="4 שלבים פשוטים מהפנייה הראשונה ועד לקבלת נכס נקי, מבריק ומחודש."
          light
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {processSteps.map((step, idx) => (
            <div
              key={idx}
              className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between"
            >
              <div className="text-5xl font-black text-slate-800/80 absolute top-4 left-4 select-none">
                {step.step}
              </div>
              <div className="relative z-10 space-y-3">
                <div className="w-8 h-8 rounded-lg bg-brand-500/20 text-brand-400 font-bold flex items-center justify-center text-sm border border-brand-500/30">
                  {step.step}
                </div>
                <h3 className="text-lg font-bold text-white">{step.title}</h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-slate-900/40 py-20 border-y border-slate-800/80" dir="rtl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="לקוחות ממליצים"
            title="מה הלקוחות שלנו אומרים?"
            subtitle="ועדי בתים, מנהלי תפעול ובעלי דירות שחוו את השירות של עידן פתרונות ויזמות."
            light
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="bg-slate-950/90 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between space-y-4 shadow-xl"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-1 text-gold-400">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-gold-400" />
                    ))}
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed italic">
                    "{t.content}"
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-800/80">
                  <div className="font-bold text-white text-sm">{t.name}</div>
                  <div className="text-xs text-brand-400">{t.role} • {t.company}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BLOG & ARTICLES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" dir="rtl">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-brand-500/10 text-brand-400 border border-brand-500/20 mb-2">
              <span>מרכז הידע</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              מאמרים וטיפים מקצועיים
            </h2>
          </div>
          <Link
            href="/blog"
            className="text-brand-400 hover:text-brand-300 font-bold text-sm flex items-center gap-1"
          >
            <span>לכל המאמרים</span>
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map((art) => (
            <ArticleCard key={art.slug} article={art} />
          ))}
        </div>
      </section>

      {/* CONTACT & FAST QUOTE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" dir="rtl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              <span>צרו קשר עכשיו</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
              מוכנים לשדרג את הנכס שלכם לרמה הגבוהה ביותר?
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              השאירו פרטים או פנו ישירות בוואטסאפ וקבלו הצעת מחיר מפורטת ומותאמת אישית ללא כל התחייבות.
            </p>

            <div className="space-y-4 pt-2">
              <a
                href={`tel:${businessInfo.phone}`}
                className="flex items-center gap-4 p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-brand-500/40 transition-all text-white"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-500/10 text-brand-400 flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-slate-400">חיוג ישיר</div>
                  <div className="font-bold text-base sm:text-lg">{businessInfo.phone}</div>
                </div>
              </a>

              <a
                href={businessInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 hover:border-emerald-500 transition-all text-white"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                  <MessageCircle className="w-6 h-6 fill-emerald-400" />
                </div>
                <div>
                  <div className="text-xs text-emerald-300">וואטסאפ מהיר</div>
                  <div className="font-bold text-base sm:text-lg">שליחת הודעה מיידית</div>
                </div>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
