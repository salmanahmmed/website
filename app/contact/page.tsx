export default function ContactPage() {
  return (
    <div className="glass mx-auto max-w-2xl rounded-2xl p-6">
      <h1 className="text-3xl font-bold">Contact us</h1>
      <p className="mt-3 text-slate-600">For support, partnership, or wholesale queries.</p>
      <form className="mt-5 space-y-3">
        <input placeholder="Your name" className="w-full rounded-xl border p-3" />
        <input placeholder="Email" className="w-full rounded-xl border p-3" />
        <textarea placeholder="Message" className="h-32 w-full rounded-xl border p-3" />
        <button className="rounded-[14px] bg-violet-700 px-4 py-2 text-white">Send message</button>
      </form>
    </div>
  );
}
