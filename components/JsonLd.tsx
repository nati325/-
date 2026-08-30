import { businessInfo, services } from '@/data/siteData';
import { getSiteUrl } from '@/lib/siteUrl';

export default function JsonLd() {
  const base = getSiteUrl();

  const localBusiness = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${base}/#business`,
    name: businessInfo.name,
    description: businessInfo.overview,
    url: base,
    image: businessInfo.coverImage,
    telephone: businessInfo.rawPhone,
    email: businessInfo.email,
    areaServed: {
      '@type': 'Country',
      name: 'Israel',
    },
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'IL',
      addressRegion: 'Israel',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'],
        opens: '07:00',
        closes: '20:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Friday',
        opens: '07:00',
        closes: '14:00',
      },
    ],
    priceRange: '$$',
    sameAs: [businessInfo.whatsappUrl],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'שירותי ניקיון',
      itemListElement: services.map((s) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: s.title,
          description: s.shortDesc,
          url: `${base}/services/${s.slug}`,
        },
      })),
    },
  };

  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${base}/#website`,
    url: base,
    name: businessInfo.name,
    inLanguage: 'he-IL',
    publisher: { '@id': `${base}/#business` },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
      />
    </>
  );
}
