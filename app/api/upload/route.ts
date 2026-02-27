import { NextResponse } from 'next/server';
import { cloudinaryConfig } from '@/lib/services/cloudinary';

export async function GET() {
  return NextResponse.json({ ok: true, config: cloudinaryConfig });
}
