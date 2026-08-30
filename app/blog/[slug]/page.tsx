import React from 'react';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { businessInfo } from '@/data/siteData';
import { getArticleBySlug, getArticles } from '@/lib/articlesStore';
import ArticleCard from '@/components/ArticleCard';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import TrackedWhatsAppLink from '@/components/TrackedWhatsAppLink';
import { ArticleJsonLd } from '@/components/SeoJsonLd';

export const dynamic = 'force-dynamic';

interface ArticlePageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: ArticlePageProps) {
  const article = await getArticleBySlug(params.slug);
  if (!article) return { title: 'מאמר לא נמצא' };

  return {
    title: article.title,
    description: article.excerpt,
    alternates: {
      canonical: `/blog/${article.slug}`,
    },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: 'article',
      images: [{ url: article.image }],
    },
  };
}

export default async function ArticleDetailPage({ params }: ArticlePageProps) {
  const article = await getArticleBySlug(params.slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = (await getArticles())
    .filter((a) => a.slug !== article.slug)
    .slice(0, 2);

  return (
    <div className="pb-16" dir="rtl">
      <ArticleJsonLd article={article} />
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-6">
        <nav className="flex items-center gap-2 text-xs text-ink-muted">
          <Link href="/" className="hover:text-brand-700">בית</Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-brand-700">מאמרים</Link>
          <span>/</span>
          <span className="text-ink font-semibold truncate">{article.title}</span>
        </nav>

        <header className="space-y-3">
          <p className="text-sm text-ink-muted">
            {article.category} · {article.readTime} · {article.date}
          </p>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-ink leading-tight">
            {article.title}
          </h1>
        </header>

        <div className="relative h-56 sm:h-80 overflow-hidden">
          <Image src={article.image} alt={article.title} fill priority className="object-cover" />
        </div>

        <div
          className="prose-custom"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />

        <div className="pt-6 border-t border-[var(--line)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-sm text-ink-soft">צריכים עזרה בפרויקט דומה?</p>
          <TrackedWhatsAppLink href={businessInfo.whatsappUrl} className="btn-whatsapp shrink-0">
            <WhatsAppIcon className="w-4 h-4" />
            דברו איתנו
          </TrackedWhatsAppLink>
        </div>

        {relatedArticles.length > 0 && (
          <div className="pt-8 space-y-4">
            <h2 className="text-lg font-bold text-ink">עוד לקריאה</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {relatedArticles.map((ra) => (
                <ArticleCard key={ra.slug} article={ra} />
              ))}
            </div>
          </div>
        )}
      </article>
    </div>
  );
}
