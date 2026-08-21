'use client';

import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { businessInfo } from '@/data/siteData';

export default function WhatsAppButton() {
  return (
    <aside aria-label="יצירת קשר מהירה" className="fixed bottom-6 left-6 z-50 flex flex-col items-center gap-3" dir="rtl">
      {/* Floating Phone Call on Mobile */}
      <a
        href={`tel:${businessInfo.phone}`}
        className="sm:hidden w-12 h-12 rounded-full bg-slate-900 border border-slate-700 text-brand-400 flex items-center justify-center shadow-lg shadow-black/40 hover:scale-110 active:scale-95 transition-transform"
        aria-label="חיוג טלפוני מיידי"
      >
        <Phone className="w-5 h-5" />
      </a>

      {/* Floating WhatsApp Button */}
      <a
        href={businessInfo.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative group flex items-center gap-3 bg-emerald-500 hover:bg-emerald-600 text-white p-3.5 sm:px-5 sm:py-3.5 rounded-full shadow-2xl shadow-emerald-950/60 hover:scale-105 active:scale-95 transition-all duration-200"
        aria-label="פתח שיחת וואטסאפ מהירה"
      >
        {/* Pulse effect */}
        <span className="absolute -inset-1 rounded-full bg-emerald-500/40 animate-ping pointer-events-none opacity-75 group-hover:opacity-100" />

        <MessageCircle className="w-7 h-7 fill-white shrink-0 relative z-10" />

        <span className="hidden sm:inline-block font-bold text-sm tracking-wide relative z-10">
          ייעוץ והצעת מחיר
        </span>
      </a>
    </aside>
  );
}
