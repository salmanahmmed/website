import Link from 'next/link';
import { faqs, products, testimonials } from '@/lib/mock-data';
import { ProductCard } from '@/components/store/product-card';
import { Reveal } from '@/components/shared/reveal';

export default function HomePage() {
  const featured = products.filter((product) => product.featured);

  return (
    <div className="space-y-14">
      <section className="glass rounded-3xl p-8 md:p-12">
        <p className="text-sm font-medium text-violet-700">Made for Indian founders</p>
        <h1 className="mt-3 text-4xl font-bold md:text-5xl">Run your ecommerce brand without hiring a developer.</h1>
        <p className="mt-4 max-w-2xl text-slate-600">Sell products, take UPI/card payments, manage orders, and grow with built-in SEO and blog tools.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <input placeholder="Enter your email" className="rounded-[14px] border border-slate-200 bg-white px-4 py-3" />
          <button className="rounded-[14px] bg-violet-700 px-5 py-3 text-white">Get Launch Guide</button>
          <Link href="/shop" className="rounded-[14px] border border-violet-200 px-5 py-3">Browse Shop</Link>
        </div>
      </section>

      <Reveal>
        <section>
          <h2 className="text-2xl font-semibold">Featured products</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {featured.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        </section>
      </Reveal>

      <section className="grid gap-4 md:grid-cols-3">
        {['Secure Razorpay checkout', 'Easy returns workflow', 'Fast shipping support'].map((badge) => (
          <div key={badge} className="glass rounded-2xl p-5 font-medium">✅ {badge}</div>
        ))}
      </section>

      <section className="glass rounded-3xl p-8">
        <h2 className="text-2xl font-semibold">What founders say</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {testimonials.map((item) => (
            <blockquote key={item.name} className="rounded-2xl bg-white/70 p-4">
              “{item.quote}”
              <footer className="mt-2 text-sm text-slate-500">— {item.name}</footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">FAQs</h2>
        <div className="mt-4 space-y-3">
          {faqs.map((faq) => (
            <details key={faq.question} className="glass rounded-2xl p-4">
              <summary className="cursor-pointer font-medium">{faq.question}</summary>
              <p className="mt-2 text-sm text-slate-600">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="glass rounded-3xl p-8 text-center">
        <h2 className="text-2xl font-semibold">Weekly growth newsletter</h2>
        <p className="mt-2 text-slate-600">Learn practical ecommerce tips for India every Friday.</p>
        <button className="mt-4 rounded-[14px] bg-blue-700 px-5 py-3 text-white">Join newsletter</button>
      </section>
    </div>
  );
}
