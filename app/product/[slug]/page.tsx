import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ProductActions } from '@/components/store/product-actions';
import { ProductTabs } from '@/components/store/product-tabs';
import { ProductCard } from '@/components/store/product-card';
import { products } from '@/lib/mock-data';
import { formatINR } from '@/lib/utils';

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = products.find((item) => item.slug === params.slug);
  if (!product) return notFound();

  const related = products.filter((item) => item.category === product.category && item.id !== product.id);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: product.images,
    description: product.seoDescription || product.description,
    offers: { '@type': 'Offer', priceCurrency: 'INR', price: product.price, availability: 'https://schema.org/InStock' }
  };

  return (
    <div className="space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="grid gap-8 md:grid-cols-2">
        <Image src={product.images[0]} alt={product.name} width={800} height={800} className="w-full rounded-2xl object-cover" />
        <div>
          <p className="text-sm text-violet-700">{product.category}</p>
          <h1 className="mt-2 text-3xl font-bold">{product.name}</h1>
          <p className="mt-3 text-slate-600">{product.description}</p>
          <p className="mt-4 text-2xl font-semibold">{formatINR(product.price)}</p>
          <ProductActions product={product} />
        </div>
      </section>
      <ProductTabs product={product} />
      <section>
        <h2 className="text-2xl font-semibold">Related products</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {related.map((item) => <ProductCard key={item.id} product={item} />)}
        </div>
      </section>
    </div>
  );
}
