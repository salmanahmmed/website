'use client';

import * as Dialog from '@radix-ui/react-dialog';
import { useEffect, useState } from 'react';

export function ExitIntentCapture() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onMouseLeave = (event: MouseEvent) => {
      if (event.clientY <= 0) setOpen(true);
    };
    window.addEventListener('mouseout', onMouseLeave);
    return () => window.removeEventListener('mouseout', onMouseLeave);
  }, []);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/30" />
        <Dialog.Content className="glass fixed left-1/2 top-1/2 w-[92vw] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl p-5">
          <h3 className="text-xl font-semibold">Wait! Get 10% off your first order</h3>
          <p className="mt-2 text-sm text-slate-600">Enter email and get your founder discount coupon.</p>
          <input placeholder="you@example.com" className="mt-3 w-full rounded-xl border p-3" />
          <button className="mt-3 w-full rounded-[14px] bg-violet-700 py-3 text-white">Send me coupon</button>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
