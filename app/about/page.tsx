import React from 'react';
import Image from 'next/image';
import { businessInfo } from '@/data/siteData';
import { Phone } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import TrackedWhatsAppLink from '@/components/TrackedWhatsAppLink';

export const metadata = {
  title: `אודות`,
  description: businessInfo.overview,
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <div className="pb-16" dir="rtl">
      <section className="bg-white border-b border-[var(--line)] py-14 sm:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-ink mb-4">עלינו</h1>
          <p className="text-ink-soft text-lg leading-relaxed">
            {businessInfo.name} — ניקיון בלחץ מים גבוה ואחזקת מבנים, עם דגש על תוצאה בשטח ולא על סיסמאות.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
          <div className="space-y-5 text-ink-soft leading-relaxed whitespace-pre-line">
            <p>{businessInfo.bio}</p>
            <p>{businessInfo.vision}</p>
            <div className="pt-2 flex flex-wrap gap-3">
              <TrackedWhatsAppLink href={businessInfo.whatsappUrl} className="btn-whatsapp">
                <WhatsAppIcon className="w-4 h-4" />
                <span>וואטסאפ</span>
              </TrackedWhatsAppLink>
              <a href={`tel:${businessInfo.phone}`} className="btn-secondary">
                <Phone className="w-4 h-4 text-brand-700" />
                <span>{businessInfo.phone}</span>
              </a>
            </div>
          </div>

          <div className="relative h-72 sm:h-96 overflow-hidden">
            <Image
              src={businessInfo.coverImage}
              alt={businessInfo.name}
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
