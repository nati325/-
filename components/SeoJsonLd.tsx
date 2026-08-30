import { getSiteUrl } from '@/lib/siteUrl';
import type { CmsArticle } from '@/lib/articlesStore';
import { businessInfo } from '@/data/siteData';

export function ArticleJsonLd({ article }: { article: CmsArticle }) {
  const base = getSiteUrl();
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    image: [article.image],
    datePublished: article.date,
    dateModified: article.updatedAt || article.date,
    author: {
      '@type': 'Organization',
      name: businessInfo.name,
    },
    publisher: {
      '@type': 'Organization',
      name: businessInfo.name,
      logo: {
        '@type': 'ImageObject',
        url: businessInfo.coverImage,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${base}/blog/${article.slug}`,
    },
    inLanguage: 'he-IL',
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function FaqJsonLd({
  faqs,
}: {
  faqs: { question: string; answer: string }[];
}) {
  if (!faqs?.length) return null;

  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function ServiceJsonLd({
  name,
  description,
  slug,
}: {
  name: string;
  description: string;
  slug: string;
}) {
  const base = getSiteUrl();
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    url: `${base}/services/${slug}`,
    provider: {
      '@type': 'LocalBusiness',
      name: businessInfo.name,
      telephone: businessInfo.rawPhone,
    },
    areaServed: 'IL',
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
