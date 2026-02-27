import { NextResponse } from 'next/server';
import { products } from '@/lib/mock-data';
import { razorpay } from '@/lib/services/razorpay';

export async function POST(request: Request) {
  const { productId } = await request.json();
  const product = products.find((item) => item.id === productId);
  if (!product) return NextResponse.json({ error: 'Product not found' }, { status: 404 });

  if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
    return NextResponse.json({ ok: true, fallback: true, amount: product.price * 100 });
  }

  const order = await razorpay.orders.create({
    amount: product.price * 100,
    currency: 'INR',
    receipt: `receipt_${product.id}_${Date.now()}`
  });

  return NextResponse.json({ ok: true, order });
}
