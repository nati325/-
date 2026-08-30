import { NextResponse } from 'next/server';
import { trackPageView, trackWhatsAppClick } from '@/lib/statsStore';

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const type = String(body.type || '');
  const visitorId = body.visitorId ? String(body.visitorId).slice(0, 64) : undefined;
  const path = body.path ? String(body.path).slice(0, 200) : '/';

  try {
    if (type === 'pageview') {
      await trackPageView(path, visitorId);
      return NextResponse.json({ ok: true });
    }

    if (type === 'whatsapp') {
      await trackWhatsAppClick(visitorId);
      return NextResponse.json({ ok: true });
    }
  } catch (err) {
    console.error('[track] failed:', err);
    return NextResponse.json({ ok: false }, { status: 200 });
  }

  return NextResponse.json({ error: 'סוג לא תקין' }, { status: 400 });
}
