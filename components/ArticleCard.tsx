import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Clock, Calendar, ArrowLeft } from 'lucide-react';
import { Article } from '@/data/siteData';

interface ArticleCardProps {
  article: Article;
}

export default function ArticleCard({ article }: ArticleCardProps) {
  return (
    <article className="bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 hover:border-brand-500/40 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col group" dir="rtl">
      <div className="relative h-48 w-full overflow-hidden bg-slate-950">
        <Image
          src={article.image}
          alt={article.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
        <div className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-md border border-slate-700/60 text-brand-300 text-xs px-3 py-1 rounded-lg font-semibold">
          {article.category}
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2.5">
          <div className="flex items-center gap-4 text-xs text-slate-400">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-brand-400" />
              <span>{article.readTime}</span>
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              <span>{article.date}</span>
            </span>
          </div>

          <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-brand-300 transition-colors line-clamp-2">
            {article.title}
          </h3>

          <p className="text-slate-400 text-xs sm:text-sm leading-relaxed line-clamp-3">
            {article.excerpt}
          </p>
        </div>

        <div className="pt-3 border-t border-slate-800/80">
          <Link
            href={`/blog/${article.slug}`}
            className="text-brand-400 hover:text-brand-300 text-xs sm:text-sm font-bold flex items-center gap-1 group-hover:translate-x-[-4px] transition-transform"
          >
            <span>קרא את המאמר המלא</span>
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
