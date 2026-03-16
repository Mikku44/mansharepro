import type { Route } from "./+types/blog";
import { Link } from "react-router";
import { getAllPosts } from "../blog/lib";
import type { BlogPostMeta } from "../blog/types";
import { Rss } from "lucide-react";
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
      <section className="bg-slate-900 py-24 px-6 mt-10 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-[#FF8A00]/10 skew-x-[-20deg] translate-x-1/2" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-6 font-title">ไม่พลาดทุกโปรเด็ดที่เราคัดมา</h2>
          <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto font-desc leading-loose">
            รับการแจ้งเตือนบทความใหม่และดีลลับพิเศษก่อนใคร ส่งตรงถึงอีเมลของคุณทุกสัปดาห์
          </p>
          <div className="flex flex-col md:flex-row gap-4 max-w-lg mx-auto">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="flex-1 bg-white/10 border border-white/20 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-[#FF8A00] transition-all font-desc"
            />
            <button className="bg-[#FF8A00] text-white font-bold px-8 py-4 rounded-full hover:bg-orange-600 transition-all shadow-xl shadow-orange-500/20 active:scale-95 font-title uppercase tracking-widest text-sm">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
