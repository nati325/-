import React from 'react';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { articles, businessInfo } from '@/data/siteData';
import { Clock, Calendar, ArrowRight, Share2, Sparkles, MessageCircle, Phone } from 'lucide-react';
import ContactForm from '@/components/ContactForm';
import ArticleCard from '@/components/ArticleCard';

interface ArticlePageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export function generateMetadata({ params }: ArticlePageProps) {
  const article = articles.find((a) => a.slug === params.slug);
  if (!article) return { title: 'מאמר לא נמצא' };

  return {
    title: `${article.title} | ${businessInfo.name}`,
    description: article.excerpt,
  };
}

export default function ArticleDetailPage({ params }: ArticlePageProps) {
  const article = articles.find((a) => a.slug === params.slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = articles.filter((a) => a.slug !== article.slug);

  return (
    <div className="py-10 space-y-16" dir="rtl">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-slate-400">
          <Link href="/" className="hover:text-brand-300 transition-colors">בית</Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-brand-300 transition-colors">מאמרים</Link>
          <span>/</span>
          <span className="text-white font-bold truncate max-w-xs sm:max-w-md">{article.title}</span>
        </nav>

        {/* Article Header */}
        <header className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-brand-500/20 text-brand-300 border border-brand-500/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{article.category}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
            {article.title}
          </h1>

          <div className="flex items-center gap-6 text-xs sm:text-sm text-slate-400 pt-2 border-b border-slate-800 pb-4">
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-brand-400" />
              <span>{article.readTime}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-slate-400" />
              <span>{article.date}</span>
            </span>
            <span className="text-slate-400">מאת צוות {businessInfo.name}</span>
          </div>
        </header>

        {/* Featured Image */}
        <div className="relative h-64 sm:h-96 rounded-3xl overflow-hidden border border-slate-800 shadow-2xl">
          <Image
            src={article.image}
            alt={article.title}
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
        </div>

        {/* Article Body */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-xl">
          <div
            className="prose-custom text-slate-200"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          {/* In-article CTA */}
          <div className="mt-10 p-6 rounded-2xl bg-gradient-to-r from-brand-950 via-slate-900 to-brand-950 border border-brand-800/40 text-center sm:text-right flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-lg font-bold text-white mb-1">
                רוצים ייעוץ מקצועי לפרויקט שלכם?
              </h3>
              <p className="text-xs sm:text-sm text-slate-300">
                צרו קשר עם מומחי הניקיון של {businessInfo.name} לשיחה קצרה ללא התחייבות.
              </p>
            </div>
            <a
              href={businessInfo.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm shrink-0 shadow-lg shadow-emerald-950/40"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>ייעוץ בוואטסאפ</span>
            </a>
          </div>
        </div>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <div className="space-y-6 pt-6">
            <h2 className="text-xl font-bold text-white">מאמרים נוספים שיעניינו אותך</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {relatedArticles.slice(0, 2).map((ra) => (
                <ArticleCard key={ra.slug} article={ra} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
