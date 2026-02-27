import { ShopView } from '@/components/store/shop-view';
import { categories, products } from '@/lib/mock-data';

export default function ShopPage() {
  return <ShopView products={products} categories={categories} />;
}
