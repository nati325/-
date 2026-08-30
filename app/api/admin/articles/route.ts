import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/adminAuth';
import {
  deleteArticle,
  getArticles,
  slugifyTitle,
  upsertArticle,
} from '@/lib/articlesStore';

function unauthorized() {
  return NextResponse.json({ error: 'לא מורשה' }, { status: 401 });
}

export async function GET() {
  if (!isAdminAuthenticated()) return unauthorized();
  return NextResponse.json({ articles: await getArticles() });
}

export async function POST(request: Request) {
  if (!isAdminAuthenticated()) return unauthorized();

  const body = await request.json().catch(() => ({}));
  const title = String(body.title || '').trim();
  const excerpt = String(body.excerpt || '').trim();
  const content = String(body.content || '').trim();
  const image = String(body.image || '').trim();
  const category = String(body.category || 'כללי').trim();
  const date = String(body.date || new Date().toISOString().slice(0, 10));
  let slug = String(body.slug || '').trim();

  if (!title || !excerpt || !content || !image) {
    return NextResponse.json(
      { error: 'חסרים שדות חובה: כותרת, תקציר, תוכן ותמונה' },
      { status: 400 }
    );
  }

  if (!slug) slug = slugifyTitle(title);

  const htmlContent = /<\w+/.test(content)
    ? content
    : content
        .split(/\n{2,}/)
        .map((p) => `<p>${p.replace(/\n/g, '<br/>')}</p>`)
        .join('\n');

  const article = await upsertArticle({
    slug,
    title,
    excerpt,
    content: htmlContent,
    image,
    date,
    category,
  });

  return NextResponse.json({ article });
}

export async function DELETE(request: Request) {
  if (!isAdminAuthenticated()) return unauthorized();
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get('slug');
  if (!slug) {
    return NextResponse.json({ error: 'חסר slug' }, { status: 400 });
  }
  const articles = await deleteArticle(slug);
  return NextResponse.json({ articles });
}
