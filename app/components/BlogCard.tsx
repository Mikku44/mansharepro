import { Link } from "react-router";
import type { BlogPostMeta } from "~/blog/types";
import { Calendar } from "lucide-react";

interface BlogCardProps {
  post: BlogPostMeta;
}

export default function BlogCard({ post }: BlogCardProps) {
  return (
    <article className="group bg-white rounded-[1.5rem] border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] hover:-translate-y-2 transition-all duration-500 flex flex-col h-full overflow-hidden">
      {/* 16:9 Featured Image Area */}
      <Link to={`/blog/${post.slug}`} className="relative aspect-video overflow-hidden bg-slate-100">
        <img
          src={post.image || "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=1200"}
          alt={post.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {/* Category Badge - DulaeAds Style (#FF8A00) */}
        <div className="absolute top-4 left-4">
          <span className="bg-[#FF8A00] text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-md shadow-lg font-title">
            {post.tags?.[0] || "Update"}
          </span>
        </div>
      </Link>

      {/* Text Content Area - Spacious Padding */}
      <div className="p-8 flex flex-col flex-1">
        {/* Greyed-out Date */}
        <div className="flex items-center gap-2 text-[13px] font-medium text-slate-400 mb-4 font-desc">
          <Calendar className="w-3.5 h-3.5" />
          <time>
            {new Date(post.createdAt).toLocaleDateString("th-TH", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </time>
        </div>

        {/* Bold Dark Slate Title */}
        <h2 className="text-xl md:text-2xl font-bold text-slate-900 leading-[1.4] mb-4 group-hover:text-[#FF8A00] transition-colors font-title">
          <Link to={`/blog/${post.slug}`} className="line-clamp-2">
            {post.title}
          </Link>
        </h2>

        {/* High Contrast Description */}
        <p className="text-slate-500 text-[15px] leading-loose line-clamp-2 mb-6 font-desc font-medium">
          {post.description}
        </p>

        {/* Footer Link */}
        <div className="mt-auto pt-6 border-t border-slate-50">
          <Link 
            to={`/blog/${post.slug}`} 
            className="inline-flex items-center text-[13px] font-black uppercase tracking-widest text-slate-900 hover:text-[#FF8A00] transition-colors font-title"
          >
            Read Story <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
