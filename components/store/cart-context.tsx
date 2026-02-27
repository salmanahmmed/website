'use client';

import { Product } from '@/lib/types';
import { createContext, useContext, useMemo, useState } from 'react';

type CartItem = { product: Product; quantity: number };

const CartContext = createContext<{
  items: CartItem[];
  addItem: (product: Product) => void;
  updateQty: (productId: string, quantity: number) => void;
  total: number;
} | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = (product: Product) => {
    setItems((prev) => {
      const found = prev.find((item) => item.product.id === product.id);
      if (found) return prev.map((i) => (i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i));
      return [...prev, { product, quantity: 1 }];
    });
  };

  const updateQty = (productId: string, quantity: number) => {
    setItems((prev) => prev.map((item) => (item.product.id === productId ? { ...item, quantity: Math.max(quantity, 1) } : item)));
  };

  const total = useMemo(() => items.reduce((sum, item) => sum + item.product.price * item.quantity, 0), [items]);

  return <CartContext.Provider value={{ items, addItem, updateQty, total }}>{children}</CartContext.Provider>;
}

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
};
