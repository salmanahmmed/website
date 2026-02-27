# IndieKart India (Next.js Ecommerce Starter)

Production-ready, beginner-friendly ecommerce starter for Indian founders.

## Stack
- Next.js App Router + TypeScript
- Tailwind CSS (soft SaaS + glassmorphism)
- Supabase (DB + auth)
- Razorpay (UPI/cards/netbanking)
- Cloudinary (image uploads)
- Resend (order emails)

## Features Included
### Public storefront
- Homepage (hero, featured products, categories/trust blocks, testimonials, FAQ, newsletter)
- Shop page (filters, sorting, quick view modal)
- Product page (gallery, variants, sticky add-to-cart, Razorpay button, product schema)
- Cart, Checkout, Order success
- Contact, Privacy, Terms
- WhatsApp floating button
- Exit-intent email capture modal
- Scroll reveal animation using Intersection Observer

### Admin dashboard
- Secure login page (wire with Supabase auth)
- Product CRUD UI + image upload dropzone + publish/draft toggle
- Category management
- Orders table + status update
- Homepage content manager (hero, FAQ, testimonials, banners)
- Coupons manager
- Newsletter list view
- SEO manager for meta fields
- Blog editor area for SEO growth
- Basic analytics cards (orders, revenue, top product)

### SEO & performance
- Metadata + OpenGraph
- `sitemap.ts` + `robots.ts`
- Product JSON-LD schema
- Server components used by default where possible
- Optimized `next/image` usage

---

## 1) Local Setup
```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000

---

## 2) Environment Variables
Use `.env.example` as reference.

Key values:
- `NEXT_PUBLIC_SITE_URL`: Your final domain
- `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Supabase project keys
- `SUPABASE_SERVICE_ROLE_KEY`: server admin actions (never expose)
- `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`: from Razorpay dashboard
- `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`, `NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET`
- `RESEND_API_KEY`, `RESEND_FROM_EMAIL`

---

## 3) Supabase Setup (Beginner-friendly)
1. Create project on Supabase.
2. Open SQL Editor.
3. Run `lib/supabase/schema.sql`.
4. Enable Email auth provider.
5. Create one admin user in Authentication.
6. Add RLS policies (start permissive for testing, lock down before launch).

---

## 4) Razorpay Setup
1. Create Razorpay account and complete KYC.
2. From Dashboard → API Keys, copy key ID and secret.
3. Paste into `.env.local`.
4. In production, create webhook endpoint: `/api/notify` (or dedicated webhook route).
5. Switch to Live mode when launch-ready.

---

## 5) Cloudinary Setup
1. Create Cloudinary account.
2. Add an unsigned upload preset.
3. Save cloud name and preset in env.
4. Connect upload widget to admin image dropzone (`components/admin/image-dropzone.tsx`).

---

## 6) Resend Setup
1. Create Resend account.
2. Verify sending domain/email.
3. Add API key to env.
4. Use `/api/notify` for order confirmation messages.

---

## 7) Deploy on Vercel
1. Push repo to GitHub.
2. Import project in Vercel.
3. Add all env variables in Vercel settings.
4. Deploy.
5. Verify:
   - `/sitemap.xml`
   - `/robots.txt`
   - checkout API route

---

## 8) Connect Domain
1. Buy domain from Namecheap/GoDaddy/Cloudflare.
2. In Vercel project → Domains → Add domain.
3. Update DNS records (A/CNAME) as instructed by Vercel.
4. Set `NEXT_PUBLIC_SITE_URL=https://yourdomain.in`.
5. Redeploy.

---

## 9) How Founder Uses Admin Dashboard
1. Go to `/admin/login`.
2. Add products, price, stock, variants.
3. Upload product images.
4. Publish or save draft.
5. Update homepage hero text, testimonials, FAQ, banners.
6. Monitor orders and update status.
7. Create coupon codes and newsletter campaigns.
8. Add SEO titles/descriptions and publish blog posts weekly.

---

## 10) Recommended Next Improvements (Optional)
- Persist cart in localStorage + DB
- Real Supabase CRUD for every admin screen
- Razorpay frontend checkout popup + payment signature verification
- Real analytics charts
- Blog markdown renderer with slugs
