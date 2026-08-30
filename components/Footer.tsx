import React from 'react';
import Link from 'next/link';
import { Phone, Mail, MapPin } from 'lucide-react';
import { businessInfo, services } from '@/data/siteData';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import TrackedWhatsAppLink from '@/components/TrackedWhatsAppLink';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-950 text-slate-300" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="space-y-3">
            <Link href="/" className="block">
              <span className="font-extrabold text-lg text-white">{businessInfo.name}</span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              ניקיון בלחץ מים גבוה ואחזקת מבנים.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <TrackedWhatsAppLink href={businessInfo.whatsappUrl} className="btn-whatsapp !py-2.5 !px-4 !text-sm">
                <WhatsAppIcon className="w-4 h-4" />
                וואטסאפ
              </TrackedWhatsAppLink>
              <a href={`tel:${businessInfo.phone}`} className="inline-flex items-center gap-2 text-sm text-white hover:text-brand-200">
                <Phone className="w-4 h-4" />
                {businessInfo.phone}
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold text-sm mb-3">שירותים</h4>
            <ul className="space-y-2 text-sm">
              {services.map((srv) => (
                <li key={srv.slug}>
                  <Link href={`/services/${srv.slug}`} className="text-slate-400 hover:text-white transition-colors">
                    {srv.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-sm mb-3">ניווט</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link href="/about" className="hover:text-white">אודות</Link></li>
              <li><Link href="/blog" className="hover:text-white">מאמרים</Link></li>
              <li><Link href="/contact" className="hover:text-white">צור קשר</Link></li>
              <li className="pt-2 flex items-center gap-2">
                <Mail className="w-3.5 h-3.5" />
                <a href={`mailto:${businessInfo.email}`} className="hover:text-white">{businessInfo.email}</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                <span>{businessInfo.area}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-5 text-xs text-slate-500">
          © {currentYear} {businessInfo.name}
        </div>
      </div>
    </footer>
  );
}
