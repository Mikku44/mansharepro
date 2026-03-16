import type { Route } from "./+types/blog";
import { Link } from "react-router";
import { getAllPosts } from "../blog/lib";
import type { BlogPostMeta } from "../blog/types";
import { Rss, Send } from "lucide-react";
import BlogCard from "~/components/BlogCard";

export async function loader() {
  const posts = await getAllPosts();
  return { posts };
}

export function meta({ data }: Route.MetaArgs) {
  return [
    { title: "บทความทั้งหมด - แมนแชร์โปร" },
    { name: "description", content: "รวมบทความเทคโนโลยี การพัฒนาซอฟต์แวร์ และเทคนิคการหาโปรโมชั่น" },
  ];
}

export default function Blog({ loaderData }: Route.ComponentProps) {
  const { posts } = loaderData;

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-orange-100">
      {/* Header Section - Modern Minimalist */}
      <section className="pt-24 pb-16 px-6 bg-[#F9FAFB]">
        <div className="max-w-7xl mx-auto text-center">
          <Link
            to="/feed.xml"
            className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#FF8A00] uppercase mb-6 hover:opacity-80 transition-opacity"
          >
            <Rss className="w-4 h-4" /> Subscribe RSS
          </Link>
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight font-title">
            แมนแชร์โปร <span className="text-[#FF8A00]">Insights</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto leading-loose font-desc">
            แหล่งรวมโปรโมชั่นที่ดีที่สุด เทคนิคการเลือกซื้อสินค้า และอัปเดตเทรนด์ใหม่ล่าสุดจากทุกแพลตฟอร์ม
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-20">
        {posts.length === 0 ? (
          <div className="bg-[#F9FAFB] rounded-[24px] p-20 text-center border border-dashed border-slate-200">
            <p className="text-slate-400 text-lg font-medium font-desc">Coming Soon: เตรียมพบกับบทความแรกที่นี่!</p>
          </div>
        ) : (
          /* Modern 3-Column Grid using Reusable BlogCard */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {posts.map((post: BlogPostMeta) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        )}
      </div>

      {/* Modern Newsletter Section */}
      <section className="py-20 px-6 relative">
        <div className="max-w-5xl mx-auto">
          <div className="relative bg-slate-900 rounded-[48px] p-10 md:p-20 overflow-hidden shadow-[0_40px_100px_-15px_rgba(15,23,42,0.3)]">

            {/* Decorative Background Elements */}
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-orange-500/20 rounded-full blur-[100px] translate-x-1/3 -translate-y-1/3" />
            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-500/10 rounded-full blur-[80px] -translate-x-1/3 translate-y-1/3" />

            <div className="relative z-10 grid lg:grid-cols-[1.2fr_0.8fr] gap-12 items-center">
              <div className="text-center lg:text-left">
                <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full mb-6">
                  <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-100">Newsletter</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight leading-tight">
                  ไม่พลาดทุกโปรเด็ด <br />
                  <span className="text-orange-500">ที่เราคัดมาเพื่อคุณ</span>
                </h2>
                <p className="text-slate-400 text-lg font-medium leading-relaxed max-w-md mx-auto lg:mx-0">
                  รับการแจ้งเตือนดีลลับและบทความใหม่ ส่งตรงถึงอีเมลของคุณทุกสัปดาห์
                </p>
              </div>

              <div className="relative group">
                {/* Input Container */}
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-2 rounded-[32px] flex flex-col sm:flex-row gap-2 transition-all duration-500 hover:border-white/20 hover:bg-white/10">
                  <input
                    type="email"
                    placeholder="ใส่อีเมลของคุณที่นี่..."
                    className="flex-1 bg-transparent px-6 py-4 text-white placeholder:text-slate-500 focus:outline-none font-bold text-sm"
                  />
                  <button className="bg-orange-500 text-white px-8 py-4 rounded-[24px] font-black text-sm uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-white hover:text-orange-500 transition-all active:scale-95 shadow-lg shadow-orange-500/20">
                    Subscribe <Send size={16} />
                  </button>
                </div>
                <p className="mt-4 text-[11px] text-slate-500 text-center font-bold uppercase tracking-wider">
                  * No spam, only high-quality deals.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
