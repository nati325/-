import React from 'react';
import { articles, businessInfo } from '@/data/siteData';
import ArticleCard from '@/components/ArticleCard';
import SectionHeading from '@/components/SectionHeading';
import { Sparkles, BookOpen } from 'lucide-react';

export const metadata = {
  title: `מרכז מידע ומאמרים | ${businessInfo.name}`,
  description: 'טיפים מקצועיים, מדריכים והסברים על ניקיון חניונים בלחץ מים גבוה, הכנת דירה למסירה מקבלן ובחירת חברת ניקיון למוסדות.',
};

export default function BlogPage() {
  return (
    <div className="py-12 space-y-16" dir="rtl">
      {/* Top Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-500/10 border border-brand-400/30 text-brand-300 text-xs sm:text-sm font-bold mb-4">
          <BookOpen className="w-4 h-4 text-brand-400" />
          <span>ידע מקצועי וטיפים</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white mb-6">
          מרכז המידע והמאמרים של {businessInfo.name}
        </h1>
        <p className="text-slate-300 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
          אספנו עבורכם מדריכים מקצועיים, טיפים לשמירה על נכסים וסקירות טכנולוגיות על שטיפה בלחץ מים גבוה וניקיון מוסדי.
        </p>
      </section>

      {/* Articles Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((art) => (
            <ArticleCard key={art.slug} article={art} />
          ))}
        </div>
      </section>
    </div>
  );
}
