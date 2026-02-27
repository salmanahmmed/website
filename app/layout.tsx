import './globals.css';
import type { Metadata } from 'next';
import { Navbar } from '@/components/shared/navbar';
import { Footer } from '@/components/shared/footer';
import { CartProvider } from '@/components/store/cart-context';
import { Toaster } from 'sonner';
import { ExitIntentCapture } from '@/components/store/exit-intent';

export const metadata: Metadata = {
  title: 'IndieKart India | Beginner Friendly Ecommerce',
  description: 'Launch and manage your India-focused ecommerce store with simple admin tools.',
  openGraph: {
    title: 'IndieKart India',
    description: 'Beginner friendly ecommerce kit for Indian founders.',
    type: 'website'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Navbar />
          <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
          <Footer />
          <a href="https://wa.me/919999999999" className="fixed bottom-6 right-6 rounded-full bg-green-500 px-4 py-3 text-sm font-semibold text-white shadow-soft">WhatsApp Chat</a>
          <Toaster richColors />
          <ExitIntentCapture />
        </CartProvider>
      </body>
    </html>
  );
}
