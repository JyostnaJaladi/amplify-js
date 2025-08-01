import { NextResponse } from 'next/server';
import { setFlag, getFlags } from '../../../lib/flags';

export async function POST(req: Request) {
  const { key, value } = await req.json();

  if (!(key in getFlags())) {
    return NextResponse.json({ error: 'Invalid flag key' }, { status: 400 });
  }

  setFlag(key, value);
  return NextResponse.json({ success: true });
}
