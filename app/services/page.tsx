import React from 'react';
import { services, businessInfo } from '@/data/siteData';
import ServiceCard from '@/components/ServiceCard';
import ContactForm from '@/components/ContactForm';

export const metadata = {
  title: `השירותים שלנו`,
  description: 'ניקיון חניונים, דירות לאחר שיפוץ, אחזקת מבנים, חזיתות ומוסדות בלחץ מים גבוה.',
  alternates: { canonical: '/services' },
};

export default function ServicesPage() {
  return (
    <div className="pb-16" dir="rtl">
      <section className="bg-white border-b border-[var(--line)] py-14 sm:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-ink mb-4">השירותים</h1>
          <p className="text-ink-soft text-lg leading-relaxed">
            לחניונים, דירות, חזיתות ומבנים — כל שירות מותאם לסוג הלכלוך ולשעות שנוחות לכם.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((srv) => (
            <ServiceCard key={srv.slug} service={srv} />
          ))}
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <h2 className="text-xl font-extrabold text-ink mb-4">רוצים הצעה לאחד השירותים?</h2>
        <ContactForm />
      </section>
    </div>
  );
}
