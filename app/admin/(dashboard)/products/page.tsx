import { ImageDropzone } from '@/components/admin/image-dropzone';
import { products } from '@/lib/mock-data';

export default function AdminProductsPage() {
  return (
    <div className="space-y-5">
      <h1 className="text-3xl font-bold">Product Management</h1>
      <div className="glass rounded-2xl p-4">
        <h2 className="font-semibold">Add / edit product</h2>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          <input placeholder="Product name" className="rounded-xl border p-3" />
          <input placeholder="Slug" className="rounded-xl border p-3" />
          <input placeholder="Price" className="rounded-xl border p-3" />
          <input placeholder="Discount price" className="rounded-xl border p-3" />
          <input placeholder="Variant (size/color)" className="rounded-xl border p-3" />
          <input placeholder="Stock" className="rounded-xl border p-3" />
        </div>
        <textarea placeholder="Description" className="mt-3 h-24 w-full rounded-xl border p-3" />
        <div className="mt-3"><ImageDropzone /></div>
        <div className="mt-3 flex gap-2">
          <button className="rounded-[14px] bg-violet-700 px-4 py-2 text-white">Save product</button>
          <button className="rounded-[14px] border px-4 py-2">Publish/Draft</button>
        </div>
      </div>

      <div className="glass overflow-auto rounded-2xl p-4">
        <h2 className="mb-3 font-semibold">Product table</h2>
        <table className="w-full text-left text-sm">
          <thead><tr><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th>Status</th></tr></thead>
          <tbody>{products.map((p) => <tr key={p.id} className="border-t"><td>{p.name}</td><td>{p.category}</td><td>₹{p.price}</td><td>{p.variants[0]?.stock}</td><td>{p.published ? 'Published' : 'Draft'}</td></tr>)}</tbody>
        </table>
      </div>
    </div>
  );
}
