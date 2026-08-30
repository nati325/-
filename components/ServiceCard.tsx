import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft } from 'lucide-react';
import { Service } from '@/data/siteData';

interface ServiceCardProps {
  service: Service;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  const coverImg =
    service.images?.[0] ||
    'https://images.unsplash.com/photo-1669101602108-fa5ba89507ee?q=80&w=1080';

  return (
    <Link
      href={`/services/${service.slug}`}
      className="group block bg-white border border-[var(--line)] hover:border-brand-400 transition-colors"
      dir="rtl"
    >
      <div className="relative h-48 w-full overflow-hidden bg-surface-muted">
        <Image
          src={coverImg}
          alt={service.title}
          fill
          className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
      <div className="p-5 space-y-2">
        <h3 className="text-lg font-bold text-ink group-hover:text-brand-700 transition-colors">
          {service.title}
        </h3>
        <p className="text-ink-soft text-sm leading-relaxed line-clamp-2">
          {service.shortDesc}
        </p>
        <span className="inline-flex items-center gap-1 text-brand-700 font-semibold text-sm pt-1">
          פרטים
          <ArrowLeft className="w-4 h-4 group-hover:translate-x-[-2px] transition-transform" />
        </span>
      </div>
    </Link>
  );
}
