'use client';

import { useState } from 'react';

export function ImageDropzone() {
  const [name, setName] = useState('');

  return (
    <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-violet-300 bg-white/60 p-6 text-center">
      <input type="file" className="hidden" onChange={(e) => setName(e.target.files?.[0]?.name || '')} />
      <p className="font-medium">Drag & drop image or click upload</p>
      <p className="mt-2 text-xs text-slate-500">{name || 'No image selected yet'}</p>
    </label>
  );
}
