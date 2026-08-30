import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft } from 'lucide-react';
import type { Article } from '@/data/siteData';
import type { CmsArticle } from '@/lib/articlesStore';

interface ArticleCardProps {
  article: Article | CmsArticle;
}

export default function ArticleCard({ article }: ArticleCardProps) {
  return (
    <article
      className="bg-white border border-[var(--line)] hover:border-brand-400 transition-colors group"
      dir="rtl"
    >
      <Link href={`/blog/${article.slug}`} className="relative h-44 w-full overflow-hidden bg-surface-muted block">
        <Image
          src={article.image}
          alt={article.title}
          fill
          className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </Link>
      <div className="p-5 space-y-2">
        <p className="text-xs text-ink-muted">{article.category} · {article.readTime}</p>
        <h3 className="text-lg font-bold text-ink group-hover:text-brand-700 transition-colors">
          <Link href={`/blog/${article.slug}`}>{article.title}</Link>
        </h3>
        <p className="text-ink-soft text-sm leading-relaxed line-clamp-2">{article.excerpt}</p>
        <Link
          href={`/blog/${article.slug}`}
          className="inline-flex items-center gap-1 text-brand-700 font-semibold text-sm pt-1"
        >
          לקריאה
          <ArrowLeft className="w-4 h-4" />
        </Link>
      </div>
    </article>
  );
}
