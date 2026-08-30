import React from 'react';
import { businessInfo } from '@/data/siteData';
import { getArticles } from '@/lib/articlesStore';
import ArticleCard from '@/components/ArticleCard';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: `מאמרים`,
  description: 'טיפים ומדריכים על ניקיון בלחץ מים גבוה, דירות לאחר מסירה וניקיון מוסדי.',
  alternates: { canonical: '/blog' },
};

export default async function BlogPage() {
  const articles = await getArticles();

  return (
    <div className="pb-16" dir="rtl">
      <section className="bg-white border-b border-[var(--line)] py-14 sm:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-ink mb-4">מאמרים</h1>
          <p className="text-ink-soft text-lg leading-relaxed">
            הסברים קצרים מהשטח — בלי מלל מיותר.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {articles.length === 0 ? (
          <p className="text-ink-muted">עדיין אין מאמרים.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {articles.map((art) => (
              <ArticleCard key={art.slug} article={art} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
