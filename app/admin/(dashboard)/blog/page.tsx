export default function BlogPage() {
  return <div className="glass rounded-2xl p-4"><h1 className="text-2xl font-bold">Blog editor</h1><input placeholder="Post title" className="mt-3 w-full rounded-xl border p-2" /><textarea placeholder="Markdown content" className="mt-3 h-52 w-full rounded-xl border p-2" /><button className="mt-3 rounded-[14px] bg-violet-700 px-4 py-2 text-white">Publish post</button></div>;
}
