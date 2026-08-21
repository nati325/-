import React from 'react';
import { services, businessInfo } from '@/data/siteData';
import ServiceCard from '@/components/ServiceCard';
import SectionHeading from '@/components/SectionHeading';
import ContactForm from '@/components/ContactForm';
import { Sparkles, Phone, MessageCircle } from 'lucide-react';

export const metadata = {
  title: `השירותים שלנו | ${businessInfo.name}`,
  description: 'מגוון שירותי ניקיון מתקדמים בלחץ מים גבוה, ניקיון חניונים, ניקיון דירות לאחר שיפוץ, אחזקת מבנים, ניקיון חזיתות ומוסדות.',
};

export default function ServicesPage() {
  return (
    <div className="py-12 space-y-20" dir="rtl">
      {/* Top Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-500/10 border border-brand-400/30 text-brand-300 text-xs sm:text-sm font-bold mb-4">
          <Sparkles className="w-4 h-4 text-brand-400" />
          <span>הפתרונות המובילים בתחום הניקיון והאחזקה</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white mb-6">
          מגוון שירותי ניקיון ואחזקה מתקדמים
        </h1>
        <p className="text-slate-300 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
          ב{businessInfo.name} אנו מתמחים בהתאמת פתרונות ניקיון ייעודיים בלחץ מים גבוה וציוד טכנולוגי מתקדם לכל סוגי הנכסים – מפרטיים ועד מוסדות ענק.
        </p>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((srv) => (
            <ServiceCard key={srv.slug} service={srv} />
          ))}
        </div>
      </section>

      {/* Quote Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 sm:p-12 shadow-2xl">
          <SectionHeading
            badge="הצעת מחיר מהירה"
            title="מתעניינים באחד השירותים שלנו?"
            subtitle="השאירו פרטים או פנו ישירות בוואטסאפ ומומחה מטעמנו יחזור אליכם בהקדם."
            light
          />
          <div className="max-w-2xl mx-auto">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
