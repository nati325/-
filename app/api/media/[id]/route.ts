import { NextResponse } from 'next/server';
import { getMediaCollection, isMongoEnabled, ObjectId } from '@/lib/mongo';

export const dynamic = 'force-dynamic';

export async function GET(
  _request: Request,
  { params }: { params: { id: string } }
) {
  if (!isMongoEnabled()) {
    return NextResponse.json({ error: 'Mongo לא מוגדר' }, { status: 500 });
  }

  if (!ObjectId.isValid(params.id)) {
    return NextResponse.json({ error: 'מזהה לא תקין' }, { status: 400 });
  }

  const col = await getMediaCollection();
  const doc = await col.findOne({ _id: new ObjectId(params.id) });

  if (!doc?.data) {
    return NextResponse.json({ error: 'לא נמצא' }, { status: 404 });
  }

  const bytes =
    doc.data.buffer instanceof Buffer
      ? doc.data.buffer
      : Buffer.from(doc.data.buffer || doc.data);

  return new NextResponse(bytes, {
    headers: {
      'Content-Type': doc.contentType || 'image/jpeg',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
}
