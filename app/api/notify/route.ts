import { NextResponse } from 'next/server';
import { resend } from '@/lib/services/resend';

export async function POST(request: Request) {
  const payload = await request.json();
  if (!process.env.RESEND_API_KEY) return NextResponse.json({ ok: true, skipped: true });

  await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL || 'store@example.com',
    to: payload.email,
    subject: `Order ${payload.orderId} confirmed`,
    html: `<p>Hi ${payload.name}, your order is confirmed.</p>`
  });

  return NextResponse.json({ ok: true });
}
