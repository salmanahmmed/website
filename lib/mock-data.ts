import { Order, Product } from '@/lib/types';

export const categories = ['Skincare', 'Nutrition', 'Fashion', 'Home Essentials'];

export const products: Product[] = [
  {
    id: 'p1',
    slug: 'saffron-glow-serum',
    name: 'Saffron Glow Serum',
    description: 'Lightweight glow serum for daily hydration.',
    longDescription: 'Made for Indian weather with non-sticky texture. Works for all skin types and supports a brighter routine.',
    category: 'Skincare',
    price: 799,
    compareAtPrice: 999,
    images: ['https://images.unsplash.com/photo-1556228720-195a672e8a03?w=1200'],
    variants: [
      { id: 'v1', name: 'Size', value: '30ml', stock: 28 },
      { id: 'v2', name: 'Size', value: '50ml', stock: 14 }
    ],
    featured: true,
    published: true,
    rating: 4.8,
    seoTitle: 'Saffron Glow Serum for Indian Skin',
    seoDescription: 'Buy gentle saffron serum made for humid weather and glowing skin.'
  },
  {
    id: 'p2',
    slug: 'daily-protein-mix',
    name: 'Daily Protein Mix',
    description: 'Plant-based protein with elaichi flavour.',
    longDescription: '20g protein per serving with no added sugar. Easy to mix and digest.',
    category: 'Nutrition',
    price: 1499,
    images: ['https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=1200'],
    variants: [{ id: 'v3', name: 'Weight', value: '1kg', stock: 30 }],
    featured: true,
    published: true,
    rating: 4.7
  },
  {
    id: 'p3',
    slug: 'linen-air-shirt',
    name: 'Linen Air Shirt',
    description: 'Breathable office-to-weekend shirt.',
    longDescription: 'Soft fabric, clean fit, and designed for daily comfort in Indian summers.',
    category: 'Fashion',
    price: 1899,
    images: ['https://images.unsplash.com/photo-1516826957135-700dedea698c?w=1200'],
    variants: [
      { id: 'v4', name: 'Size', value: 'M', stock: 8 },
      { id: 'v5', name: 'Size', value: 'L', stock: 6 }
    ],
    published: true,
    rating: 4.6
  }
];

export const faqs = [
  { question: 'How long does delivery take?', answer: 'Most metro orders arrive in 2-4 days. Non-metro orders take 4-7 days.' },
  { question: 'Can I pay with UPI?', answer: 'Yes. Razorpay checkout supports UPI, cards, netbanking, and wallets.' },
  { question: 'Can I manage store without coding?', answer: 'Yes, use the admin dashboard for products, content, coupons, and orders.' }
];

export const testimonials = [
  { name: 'Aditi, Mumbai', quote: 'The checkout feels premium and conversion improved in one week.' },
  { name: 'Ravi, Bengaluru', quote: 'I can manage inventory and banners myself without a developer.' }
];

export const orders: Order[] = [
  { id: 'ORD-1001', customerName: 'Meera Patel', email: 'meera@example.com', amount: 2298, status: 'Paid', createdAt: '2026-02-12' },
  { id: 'ORD-1002', customerName: 'Karan Singh', email: 'karan@example.com', amount: 799, status: 'Shipped', createdAt: '2026-02-13' }
];
