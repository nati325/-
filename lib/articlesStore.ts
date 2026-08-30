import { loadData, saveData } from './dataStore';

export interface CmsArticle {
  slug: string;
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  readTime: string;
  category: string;
  createdAt?: string;
  updatedAt?: string;
}

const FILE = 'articles.json';

export const SEED_ARTICLES: CmsArticle[] = [
  {
    slug: 'parking-pressure-washing-benefits',
    id: '-OjyRJ74A1--cxAZ6wA2',
    title: 'היתרונות של ניקיון חניונים בלחץ מים גבוה',
    excerpt:
      'כיצד שטיפה מקצועית בלחץ מים גבוה מסירה שמנים ופיח, שומרת על ערך הנכס ומונעת החלקות מסוכנות?',
    content: `<h2>שמירה על סביבת חניה נקייה ובטוחה</h2>
<p>חניונים ציבוריים ופרטיים הם בין האזורים הכי עמוסים בשימוש יומיומי. ניקיון חניונים בלחץ מים גבוה הוא פתרון יעיל להתמודדות עם לכלוך מצטבר, שמן ואבק.</p>
<h2>שיפור תדמית הנכס</h2>
<p>חניון נקי מעביר תחושת סדר ובטיחות. אפשר לעבוד גם בלילה או בסופי שבוע כדי לא להפריע למשתמשים.</p>`,
    image:
      'https://firebasestorage.googleapis.com/v0/b/pod-application.appspot.com/o/product%2Fa9d33ead-115b-43f0-8aa5-ca32864d9b60.webp?alt=media&token=65bfc4f3-fa45-4a5c-af57-1690dc37f124',
    date: '2026-08-15',
    readTime: '4 דקות קריאה',
    category: 'לחץ מים וחניונים',
  },
  {
    slug: 'how-to-choose-cleaning-company',
    id: '-OjyRJ74A1--cxAZ6wA3',
    title: 'איך לבחור חברת ניקיון למוסדות ציבוריים?',
    excerpt:
      'מה חשוב לבדוק לפני שבוחרים חברת ניקיון לבתי ספר, מתנ"סים ומבני ציבור.',
    content: `<h2>ניקיון מוסדי</h2>
<p>מוסדות ציבוריים זקוקים לשירות מקצועי בגלל תנועה גבוהה ושמירה על בריאות הציבור.</p>
<h2>מה לבדוק</h2>
<p>זמינות, חומרים בטוחים, פיקוח ודוחות תקופתיים.</p>`,
    image:
      'https://firebasestorage.googleapis.com/v0/b/pod-application.appspot.com/o/product%2F6ebe6bd4-987c-4b6b-9adf-9fe7bf4d3be6.webp?alt=media&token=2edba483-2f37-421a-8977-6d9722b7f4f8',
    date: '2026-08-10',
    readTime: '5 דקות קריאה',
    category: 'מוסדות וארגונים',
  },
  {
    slug: 'apartment-handover-cleaning-steps',
    id: '-OjyRJ74A1--cxAZ6wA4',
    title: 'הכנת דירה למסירה – שלבים קריטיים בתהליך ניקיון יסודי',
    excerpt:
      'מדריך לניקוי דירה חדשה מקבלן או לאחר שיפוץ – מאבק בנייה ועד כלים סניטריים.',
    content: `<h2>למה חשוב לנקות לפני מסירה?</h2>
<p>דירה חדשה או אחרי שיפוץ לרוב מסתירה אבק, שאריות צבע ולכלוך סמוי.</p>
<h2>מה כולל הניקיון</h2>
<p>חלונות, מסילות, ארונות, כלים סניטריים, ריצוף וקירות.</p>`,
    image:
      'https://images.unsplash.com/photo-1758273238506-d6cca51665e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    date: '2026-08-01',
    readTime: '4 דקות קריאה',
    category: 'ניקיון דירות ובתים',
  },
];

export async function getArticles(): Promise<CmsArticle[]> {
  const articles = await loadData<CmsArticle[]>('articles', FILE, SEED_ARTICLES);
  return [...articles].sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getArticleBySlug(slug: string): Promise<CmsArticle | undefined> {
  const articles = await getArticles();
  return articles.find((a) => a.slug === slug);
}

export async function saveArticles(articles: CmsArticle[]) {
  await saveData('articles', FILE, articles);
}

export function slugifyTitle(title: string) {
  const base = title
    .trim()
    .toLowerCase()
    .replace(/[^\u0590-\u05FFa-z0-9\s-]/gi, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 60);
  return base || `article-${Date.now()}`;
}

export function estimateReadTime(content: string) {
  const text = content.replace(/<[^>]+>/g, ' ');
  const words = text.split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 180));
  return `${minutes} דקות קריאה`;
}

export async function upsertArticle(
  input: Omit<CmsArticle, 'id' | 'readTime' | 'createdAt' | 'updatedAt'> & {
    id?: string;
    readTime?: string;
  }
): Promise<CmsArticle> {
  const articles = await getArticles();
  const now = new Date().toISOString();
  const existingIdx = articles.findIndex((a) => a.slug === input.slug);

  const article: CmsArticle = {
    slug: input.slug,
    id: input.id || `art-${Date.now()}`,
    title: input.title,
    excerpt: input.excerpt,
    content: input.content,
    image: input.image,
    date: input.date,
    category: input.category,
    readTime: input.readTime || estimateReadTime(input.content),
    createdAt: existingIdx >= 0 ? articles[existingIdx].createdAt || now : now,
    updatedAt: now,
  };

  if (existingIdx >= 0) {
    articles[existingIdx] = { ...articles[existingIdx], ...article };
  } else {
    articles.unshift(article);
  }

  await saveArticles(articles);
  return article;
}

export async function deleteArticle(slug: string) {
  const next = (await getArticles()).filter((a) => a.slug !== slug);
  await saveArticles(next);
  return next;
}
