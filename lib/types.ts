export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  longDescription: string;
  category: string;
  price: number;
  compareAtPrice?: number;
  images: string[];
  variants: { id: string; name: string; value: string; stock: number }[];
  featured?: boolean;
  published?: boolean;
  rating: number;
  seoTitle?: string;
  seoDescription?: string;
};

export type Order = {
  id: string;
  customerName: string;
  email: string;
  amount: number;
  status: 'Pending' | 'Paid' | 'Shipped' | 'Delivered' | 'Cancelled';
  createdAt: string;
};
