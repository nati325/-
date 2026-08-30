import React from 'react';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { services, businessInfo } from '@/data/siteData';
import ContactForm from '@/components/ContactForm';
import { CheckCircle2, Phone, ChevronLeft } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import TrackedWhatsAppLink from '@/components/TrackedWhatsAppLink';
import { FaqJsonLd, ServiceJsonLd } from '@/components/SeoJsonLd';

interface ServicePageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export function generateMetadata({ params }: ServicePageProps) {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) return { title: 'שירות לא נמצא' };

  return {
    title: service.title,
    description: service.shortDesc,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
    openGraph: {
      title: service.title,
      description: service.shortDesc,
      images: service.images[0] ? [{ url: service.images[0] }] : undefined,
    },
  };
}

export default function ServiceDetailPage({ params }: ServicePageProps) {
  const service = services.find((s) => s.slug === params.slug);

  if (!service) {
    notFound();
  }

  const otherServices = services.filter((s) => s.slug !== service.slug);

  return (
    <div className="pb-16" dir="rtl">
      <ServiceJsonLd
        name={service.title}
        description={service.shortDesc}
        slug={service.slug}
      />
      <FaqJsonLd faqs={service.faqs} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10">
        <nav className="flex items-center gap-2 text-xs text-ink-muted mb-6">
          <Link href="/" className="hover:text-brand-700">בית</Link>
          <span>/</span>
          <Link href="/services" className="hover:text-brand-700">שירותים</Link>
          <span>/</span>
          <span className="text-ink font-semibold">{service.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-ink leading-tight">
              {service.title}
            </h1>
            <p className="text-ink-soft text-lg leading-relaxed">{service.shortDesc}</p>
            <div className="flex flex-wrap gap-3 pt-1">
              <TrackedWhatsAppLink href={businessInfo.whatsappUrl} className="btn-whatsapp">
                <WhatsAppIcon className="w-5 h-5" />
                הצעת מחיר
              </TrackedWhatsAppLink>
              <a href={`tel:${businessInfo.phone}`} className="btn-secondary">
                <Phone className="w-4 h-4 text-brand-700" />
                {businessInfo.phone}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 relative h-64 sm:h-80 overflow-hidden">
            <Image
              src={service.images[0] || businessInfo.coverImage}
              alt={service.title}
              fill
              priority
              className="object-cover"
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-8">
            <div
              className="prose-custom"
              dangerouslySetInnerHTML={{ __html: service.description }}
            />

            <div>
              <h2 className="text-lg font-bold text-ink mb-3">מה כולל השירות</h2>
              <ul className="space-y-2">
                {service.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-ink-soft">
                    <CheckCircle2 className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-sm text-ink-muted">
              <span className="font-semibold text-ink">למי זה מתאים: </span>
              {service.targetAudience}
            </p>

            {service.images.length > 1 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {service.images.map((imgUrl, idx) => (
                  <div key={idx} className="relative h-52 overflow-hidden">
                    <Image
                      src={imgUrl}
                      alt={`${service.title} ${idx + 1}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            )}

            {service.faqs?.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-ink">שאלות נפוצות</h2>
                {service.faqs.map((faq, idx) => (
                  <div key={idx} className="border-t border-[var(--line)] pt-4">
                    <h3 className="font-semibold text-ink text-sm mb-1">{faq.question}</h3>
                    <p className="text-sm text-ink-soft leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <div className="sticky top-24 space-y-6">
              <ContactForm defaultService={service.title} />
              <div>
                <h3 className="text-sm font-bold text-ink mb-2">שירותים נוספים</h3>
                <ul className="space-y-1">
                  {otherServices.map((os) => (
                    <li key={os.slug}>
                      <Link
                        href={`/services/${os.slug}`}
                        className="flex items-center justify-between py-2 text-sm text-ink-soft hover:text-ink"
                      >
                        <span>{os.title}</span>
                        <ChevronLeft className="w-4 h-4 text-brand-600" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
