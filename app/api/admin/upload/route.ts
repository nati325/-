import { NextResponse } from 'next/server';
import { writeFile } from 'fs/promises';
import path from 'path';
import { isAdminAuthenticated } from '@/lib/adminAuth';
import { ensureDataDir } from '@/lib/storage';
import { getMediaCollection, isMongoEnabled, Binary } from '@/lib/mongo';

export async function POST(request: Request) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: 'לא מורשה' }, { status: 401 });
  }

  const form = await request.formData();
  const file = form.get('file');

  if (!file || !(file instanceof File)) {
    return NextResponse.json({ error: 'לא נבחר קובץ' }, { status: 400 });
  }

  if (!file.type.startsWith('image/')) {
    return NextResponse.json({ error: 'רק תמונות מותרות' }, { status: 400 });
  }

  if (file.size > 5 * 1024 * 1024) {
    return NextResponse.json({ error: 'הקובץ גדול מדי (מקס׳ 5MB)' }, { status: 400 });
  }

  const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
  const safeExt = ['jpg', 'jpeg', 'png', 'webp', 'gif'].includes(ext) ? ext : 'jpg';
  const filename = `article-${Date.now()}.${safeExt}`;
  const buffer = Buffer.from(await file.arrayBuffer());

  if (isMongoEnabled()) {
    const col = await getMediaCollection();
    const result = await col.insertOne({
      filename,
      contentType: file.type || `image/${safeExt}`,
      data: new Binary(buffer),
      createdAt: new Date(),
    });
    const url = `/api/media/${result.insertedId.toString()}`;
    return NextResponse.json({ url });
  }

  ensureDataDir();
  const dest = path.join(process.cwd(), 'public', 'uploads', filename);
  await writeFile(dest, buffer);
  return NextResponse.json({ url: `/uploads/${filename}` });
}
