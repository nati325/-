import React from 'react';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { services, businessInfo } from '@/data/siteData';
import ContactForm from '@/components/ContactForm';
import { 
  CheckCircle2, 
  Phone, 
  MessageCircle, 
  ArrowRight, 
  Sparkles, 
  Users, 
  HelpCircle,
  ShieldCheck,
  ChevronLeft
} from 'lucide-react';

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
    title: `${service.title} | ${businessInfo.name}`,
    description: service.shortDesc,
  };
}

export default function ServiceDetailPage({ params }: ServicePageProps) {
  const service = services.find((s) => s.slug === params.slug);

  if (!service) {
    notFound();
  }

  const otherServices = services.filter((s) => s.slug !== service.slug);

  return (
    <div className="py-10 space-y-16" dir="rtl">
      {/* Breadcrumb & Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center gap-2 text-xs text-slate-400 mb-6">
          <Link href="/" className="hover:text-brand-300 transition-colors">בית</Link>
          <span>/</span>
          <Link href="/services" className="hover:text-brand-300 transition-colors">שירותים</Link>
          <span>/</span>
          <span className="text-white font-bold">{service.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-brand-500/20 text-brand-300 border border-brand-500/30">
              <Sparkles className="w-3.5 h-3.5" />
              <span>שירות מקצועי בפריסה ארצית</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight">
              {service.title}
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              {service.shortDesc}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href={businessInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-xl shadow-emerald-950/40 transition-all hover:scale-105"
              >
                <MessageCircle className="w-5 h-5 fill-white" />
                <span>הצעת מחיר בוואטסאפ</span>
              </a>
              <a
                href={`tel:${businessInfo.phone}`}
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm border border-slate-700 transition-all"
              >
                <Phone className="w-4 h-4 text-brand-400" />
                <span>חיוג מהיר: {businessInfo.phone}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 relative h-72 sm:h-96 rounded-3xl overflow-hidden border border-slate-800 shadow-2xl">
            <Image
              src={service.images[0] || 'https://images.unsplash.com/photo-1669101602108-fa5ba89507ee?q=80&w=1080'}
              alt={service.title}
              fill
              priority
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
          </div>
        </div>
      </div>

      {/* Main Content & Quote Form */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left / Main Content */}
          <div className="lg:col-span-7 space-y-10">
            {/* HTML Description */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl">
              <h2 className="text-xl font-bold text-white mb-6 border-b border-slate-800 pb-3 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-brand-400" />
                <span>פירוט השירות והביצוע</span>
              </h2>
              <div
                className="prose-custom"
                dangerouslySetInnerHTML={{ __html: service.description }}
              />
            </div>

            {/* Key Features */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-4">
              <h2 className="text-xl font-bold text-white mb-4 border-b border-slate-800 pb-3 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <span>מה כולל השירות שלנו?</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {service.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-slate-300 font-medium">{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Target Audience */}
            <div className="bg-gradient-to-r from-brand-950/60 to-slate-900 border border-brand-800/40 rounded-3xl p-6 sm:p-8 flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-500/20 text-brand-300 flex items-center justify-center shrink-0">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-1">למי השירות מיועד?</h3>
                <p className="text-slate-300 text-sm">{service.targetAudience}</p>
              </div>
            </div>

            {/* Image Gallery (if more than 1 image) */}
            {service.images.length > 1 && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-white">תמונות מהשטח</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.images.map((imgUrl, idx) => (
                    <div key={idx} className="relative h-60 rounded-2xl overflow-hidden border border-slate-800">
                      <Image
                        src={imgUrl}
                        alt={`${service.title} - תמונה ${idx + 1}`}
                        fill
                        className="object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* FAQs */}
            {service.faqs && service.faqs.length > 0 && (
              <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-4">
                <h2 className="text-xl font-bold text-white mb-4 border-b border-slate-800 pb-3 flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-brand-400" />
                  <span>שאלות ותשובות נפוצות</span>
                </h2>
                <div className="space-y-3">
                  {service.faqs.map((faq, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-slate-950/80 border border-slate-800/80 space-y-2">
                      <h3 className="font-bold text-white text-sm sm:text-base flex items-center gap-2">
                        <span className="text-brand-400">?</span>
                        <span>{faq.question}</span>
                      </h3>
                      <p className="text-slate-400 text-xs sm:text-sm leading-relaxed pr-4">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sticky Sidebar Form */}
          <div className="lg:col-span-5 space-y-6">
            <div className="sticky top-24 space-y-6">
              <ContactForm defaultService={service.title} />

              {/* Other Services Navigation */}
              <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-3">
                <h3 className="text-base font-bold text-white">שירותים נוספים</h3>
                <div className="space-y-1.5">
                  {otherServices.map((os) => (
                    <Link
                      key={os.slug}
                      href={`/services/${os.slug}`}
                      className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-800/80 text-slate-300 hover:text-white transition-colors text-xs sm:text-sm font-medium"
                    >
                      <span>{os.title}</span>
                      <ChevronLeft className="w-4 h-4 text-brand-400" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
