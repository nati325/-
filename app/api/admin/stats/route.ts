import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/adminAuth';
import { getStatsSummary } from '@/lib/statsStore';

export async function GET() {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: 'לא מורשה' }, { status: 401 });
  }
  return NextResponse.json(await getStatsSummary());
}
