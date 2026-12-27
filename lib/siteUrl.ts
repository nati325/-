export function getSiteUrl() {
  const clean = (value: string) => value.trim().replace(/\/$/, '');

  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL;
  if (fromEnv?.trim()) {
    return clean(fromEnv);
  }

  // Prefer the stable production hostname over ephemeral preview deployment URLs
  const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (productionHost?.trim()) {
    const host = clean(productionHost);
    return host.startsWith('http') ? host : `https://${host}`;
  }

  if (process.env.VERCEL_URL?.trim()) {
    return `https://${clean(process.env.VERCEL_URL)}`;
  }

  // Netlify sets URL to the site's main address (NETLIFY at build time, SITE_ID at runtime)
  if ((process.env.NETLIFY || process.env.SITE_ID) && process.env.URL?.trim()) {
    return clean(process.env.URL);
  }

  return 'http://localhost:3011';
}
