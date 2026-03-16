import { useState, useMemo } from "react";
import type { Route } from "./+types/search";
import { getAllPosts } from "../blog/lib";
import type { BlogPostMeta } from "../blog/types";
import { Search } from "lucide-react";
import BlogCard from "~/components/BlogCard";

export async function loader() {
  const posts = await getAllPosts();
  return { posts };
}

export function meta({}: Route.MetaArgs) {
  return [
    { title: "ค้นหาบทความ - แมนแชร์โปร" },
    { name: "description", content: "ค้นหาบทความและโปรโมชั่นที่คุณสนใจ" },
  ];
}

export default function SearchPage({ loaderData }: Route.ComponentProps) {
  const { posts } = loaderData;
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return posts.filter(
      (p: BlogPostMeta) =>
        p.title.toLowerCase().includes(q) ||
        (p.description ?? "").toLowerCase().includes(q) ||
        (p.tags ?? []).some((t: string) => t.toLowerCase().includes(q))
    );
  }, [query, posts]);

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "'Noto Sans Thai', sans-serif" }}>
      {/* Header */}
      <section className="pt-24 pb-16 px-6 bg-[#F9FAFB]">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-8 tracking-tight">
            ค้นหา<span className="text-orange-500">บทความ</span>
          </h1>
          {/* Search Input */}
          <div className="relative">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="พิมพ์ชื่อบทความ, แท็ก หรือคำสำคัญ..."
              className="w-full bg-white border border-slate-200 rounded-full pl-14 pr-6 py-4 text-slate-900 font-bold text-base focus:outline-none focus:ring-2 focus:ring-orange-500 shadow-sm transition-all"
            />
          </div>
        </div>
      </section>

      {/* Results */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        {query.trim() === "" ? (
          <p className="text-center text-slate-400 text-lg font-medium">เริ่มพิมพ์เพื่อค้นหาบทความ</p>
        ) : results.length === 0 ? (
          <p className="text-center text-slate-400 text-lg font-medium">
            ไม่พบบทความที่ตรงกับ "<span className="text-slate-700">{query}</span>"
          </p>
        ) : (
          <>
            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-10">
              พบ {results.length} บทความ
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {results.map((post: BlogPostMeta) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
