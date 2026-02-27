export default function SettingsPage() {
  return <div className="glass rounded-2xl p-4"><h1 className="text-2xl font-bold">Store settings</h1><div className="mt-3 grid gap-3 md:grid-cols-2"><input placeholder="Store name" className="rounded-xl border p-2" /><input placeholder="Support email" className="rounded-xl border p-2" /><input placeholder="WhatsApp number" className="rounded-xl border p-2" /><input placeholder="GSTIN (optional)" className="rounded-xl border p-2" /></div></div>;
}
