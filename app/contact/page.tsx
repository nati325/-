import React from 'react';
import { businessInfo } from '@/data/siteData';
import ContactForm from '@/components/ContactForm';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import TrackedWhatsAppLink from '@/components/TrackedWhatsAppLink';

export const metadata = {
  title: `צור קשר`,
  description: `צרו קשר עם ${businessInfo.name}. טלפון: ${businessInfo.phone}.`,
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <div className="pb-16" dir="rtl">
      <section className="bg-white border-b border-[var(--line)] py-14 sm:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-ink mb-4">צור קשר</h1>
          <p className="text-ink-soft text-lg leading-relaxed">
            שאלה, תיאום או הצעת מחיר — אפשר בוואטסאפ, בטלפון או בטופס.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-5 text-sm">
            <a href={`tel:${businessInfo.phone}`} className="flex items-center gap-3 text-ink hover:text-brand-700">
              <Phone className="w-4 h-4 text-brand-700 shrink-0" />
              <span className="font-semibold">{businessInfo.phone}</span>
            </a>
            <TrackedWhatsAppLink
              href={businessInfo.whatsappUrl}
              className="flex items-center gap-3 text-ink hover:text-brand-700"
            >
              <WhatsAppIcon className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="font-semibold">וואטסאפ</span>
            </TrackedWhatsAppLink>
            <a href={`mailto:${businessInfo.email}`} className="flex items-center gap-3 text-ink hover:text-brand-700">
              <Mail className="w-4 h-4 text-brand-700 shrink-0" />
              <span>{businessInfo.email}</span>
            </a>
            <div className="flex items-start gap-3 text-ink-soft">
              <Clock className="w-4 h-4 text-brand-700 shrink-0 mt-0.5" />
              <span>{businessInfo.workingHours}</span>
            </div>
            <div className="flex items-start gap-3 text-ink-soft">
              <MapPin className="w-4 h-4 text-brand-700 shrink-0 mt-0.5" />
              <span>{businessInfo.area}</span>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
