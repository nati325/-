import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Car, Home, Building2, ShieldAlert, GraduationCap, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { Service } from '@/data/siteData';

interface ServiceCardProps {
  service: Service;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Car':
        return <Car className="w-6 h-6" />;
      case 'Home':
        return <Home className="w-6 h-6" />;
      case 'Building2':
        return <Building2 className="w-6 h-6" />;
      case 'ShieldAlert':
        return <ShieldAlert className="w-6 h-6" />;
      case 'GraduationCap':
        return <GraduationCap className="w-6 h-6" />;
      default:
        return <Building2 className="w-6 h-6" />;
    }
  };

  const coverImg = service.images && service.images[0]
    ? service.images[0]
    : 'https://images.unsplash.com/photo-1669101602108-fa5ba89507ee?q=80&w=1080';

  return (
    <div className="bg-slate-900/90 rounded-2xl overflow-hidden border border-slate-800 hover:border-brand-500/50 shadow-xl hover:shadow-2xl hover:shadow-brand-500/10 transition-all duration-300 flex flex-col group" dir="rtl">
      {/* Image Container */}
      <div className="relative h-56 w-full overflow-hidden bg-slate-950">
        <Image
          src={coverImg}
          alt={service.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
        
        {/* Floating Category Icon Badge */}
        <div className="absolute bottom-4 right-4 flex items-center gap-2 bg-brand-600/90 backdrop-blur-md text-white px-3.5 py-1.5 rounded-xl text-sm font-bold shadow-lg">
          {getIcon(service.icon)}
          <span>{service.title}</span>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
        <div>
          <p className="text-slate-300 text-sm leading-relaxed mb-4">
            {service.shortDesc}
          </p>

          {/* Bullet points */}
          <div className="space-y-2 pt-2 border-t border-slate-800/80">
            {service.features.slice(0, 3).map((feat, idx) => (
              <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="truncate">{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Link */}
        <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
          <Link
            href={`/services/${service.slug}`}
            className="text-brand-400 hover:text-brand-300 font-bold text-sm flex items-center gap-1.5 group-hover:translate-x-[-4px] transition-transform"
          >
            <span>לפרטים המלאים והזמנה</span>
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <span className="text-[11px] font-semibold text-slate-400 bg-slate-800/80 px-2.5 py-1 rounded-md">
            ייעוץ ללא התחייבות
          </span>
        </div>
      </div>
    </div>
  );
}
