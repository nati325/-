'use client';

import React from 'react';
import { Phone } from 'lucide-react';
import { businessInfo } from '@/data/siteData';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import TrackedWhatsAppLink from '@/components/TrackedWhatsAppLink';

export default function WhatsAppButton() {
  return (
    <aside aria-label="יצירת קשר מהירה" className="fixed bottom-6 left-6 z-50 flex flex-col items-center gap-3" dir="rtl">
      <a
        href={`tel:${businessInfo.phone}`}
        className="sm:hidden w-12 h-12 rounded-full bg-white border border-[var(--line)] text-brand-700 flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-transform"
        aria-label="חיוג טלפוני מיידי"
      >
        <Phone className="w-5 h-5" />
      </a>

      <TrackedWhatsAppLink
        href={businessInfo.whatsappUrl}
        className="group flex items-center gap-3 bg-emerald-600 hover:bg-emerald-500 text-white p-3.5 sm:px-5 sm:py-3.5 rounded-full shadow-lg hover:scale-105 active:scale-95 transition-all duration-200"
        aria-label="פתח שיחת וואטסאפ מהירה"
      >
        <WhatsAppIcon className="w-7 h-7 shrink-0" />
        <span className="hidden sm:inline-block font-bold text-sm tracking-wide">
          ייעוץ והצעת מחיר
        </span>
      </TrackedWhatsAppLink>
    </aside>
  );
}
