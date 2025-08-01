import { getFlags } from '../../../lib/flags';
import { NextResponse } from 'next/server';

export function GET() {
  return NextResponse.json(getFlags());
}
