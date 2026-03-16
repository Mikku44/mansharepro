import type { Route } from "./+types/blog.$slug";
import { Link } from "react-router";
import { getPostBySlug, getAllPosts } from "../blog/lib";
import type { BlogPostMeta } from "../blog/types";
import { ArrowLeft, Calendar, User, Tag } from "lucide-react";

export async function loader({ params }: Route.LoaderArgs) {
  const slug = params.slug;
  if (!slug) throw new Response("Not found", { status: 404 });

  const post = await getPostBySlug(slug);
  if (!post) throw new Response("Post not found", { status: 404 });

  const allPosts = await getAllPosts();
  const relatedPosts = allPosts
    .filter((p: BlogPostMeta) => p.slug !== slug)
    .slice(0, 3);

  return { post, relatedPosts };
}

export function meta({ data }: Route.MetaArgs) {
  if (!data?.post) return [{ title: "Post Not Found" }];
  return [
    { title: `${data.post.title} - Mansharepro` },
    { name: "description", content: data.post.description },
  ];
}

export default function BlogPost({ loaderData }: Route.ComponentProps) {
  const { post, relatedPosts } = loaderData;

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-orange-100">
      {/* Dynamic Progress Bar - Stick to Top */}


      <main className="max-w-5xl mx-auto px-6 py-16 md:py-24">
        <div className="z-50 bg-white mt-20 py-10 ">
          <div className="max-w-5xl mx-auto flex justify-between items-center">
            <Link
              to="/blog"
              className="group flex items-center text-[14px] font-bold text-slate-500 hover:text-orange-500 transition-all font-title"
            >
              <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" /> กลับสู่หน้าบทความ
            </Link>

          </div>
        </div>
        {/* Article Header */}
        <header className="mb-16">
          <div className="flex flex-wrap items-center gap-4 mb-8">
            {post.tags?.[0] && (
              <span className="bg-orange-500 text-white text-[11px] font-black uppercase tracking-[0.1em] px-4 py-1.5 rounded-full shadow-lg shadow-orange-500/20 font-title">
                {post.tags[0]}
              </span>
            )}
            <div className="flex items-center gap-2 text-[13px] font-bold text-slate-400 font-desc">
              <Calendar className="w-4 h-4 text-orange-500" />
              {new Date(post.createdAt).toLocaleDateString("th-TH", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </div>
          </div>

          <h1 className="text-4xl md:text-6xl font-black leading-[1.1] text-slate-900 mb-10 tracking-tight font-title">
            {post.title}
          </h1>

          <p className="text-xl md:text-2xl text-slate-500 font-medium leading-loose max-w-3xl mb-12 border-l-4 border-orange-500 pl-8 py-2 font-desc">
            {post.description}
          </p>

          <div className="flex items-center gap-4 pt-4 font-desc">
            <div className="w-12 h-12 rounded-full bg-slate-100 border border-slate-200" />
            <div>
              <p className="text-sm font-bold text-slate-900">Admin Team</p>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Product Expert</p>
            </div>
          </div>
        </header>

        {/* Featured Image - 16:9 large */}
        {post.image && (
          <div className="mb-20 rounded-[32px] overflow-hidden shadow-2xl shadow-slate-200">
            <img src={post.image} alt={post.title} className="w-full aspect-[21/9] object-cover" />
          </div>
        )}

        {/* Content Area - Spacious & Clean */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_250px] gap-20">
          <article className="max-w-3xl font-desc">
            <div
              className="prose prose-slate prose-lg md:prose-xl max-w-none
                prose-headings:text-slate-900 prose-headings:font-black prose-headings:tracking-tight prose-headings:font-title
                prose-p:text-slate-600 prose-p:leading-[2] prose-p:font-medium prose-p:font-desc
                prose-strong:text-slate-900 prose-strong:font-bold
                prose-a:text-orange-600 prose-a:font-bold prose-a:no-underline hover:prose-a:underline
                prose-img:rounded-[24px] prose-img:shadow-xl
                prose-blockquote:border-l-0 prose-blockquote:bg-slate-50 prose-blockquote:p-10 prose-blockquote:rounded-[24px] prose-blockquote:italic prose-blockquote:text-slate-700
                prose-code:text-orange-600 prose-code:bg-orange-50 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-lg prose-code:before:content-none prose-code:after:content-none
                prose-pre:bg-slate-900 prose-pre:rounded-[24px] prose-pre:p-8"
              dangerouslySetInnerHTML={{ __html: post.html || "" }}
            />

            {/* Tags Bottom */}
            {post.tags && (
              <div className="mt-20 pt-10 border-t border-slate-100 flex flex-wrap gap-3 font-desc">
                {post.tags.map((tag: string) => (
                  <span key={tag} className="text-[13px] font-bold text-slate-400 bg-slate-50 px-4 py-2 rounded-xl hover:bg-orange-50 hover:text-orange-500 transition-colors cursor-pointer">
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </article>

          {/* Sidebar - Optional Sticky */}
          <aside className="hidden lg:block sticky top-32 h-fit font-title">
            <div className="bg-[#F9FAFB] rounded-[24px] p-8 border border-slate-100">
              <h3 className="text-sm font-black uppercase tracking-widest text-slate-900 mb-6">Share Story</h3>
              <div className="flex flex-col gap-4">
                <button className="w-full py-3 bg-white border border-slate-200 rounded-xl text-sm font-bold hover:border-orange-500 transition-colors">Facebook</button>
                <button className="w-full py-3 bg-white border border-slate-200 rounded-xl text-sm font-bold hover:border-orange-500 transition-colors">Twitter</button>
                <button className="w-full py-3 bg-white border border-slate-200 rounded-xl text-sm font-bold hover:border-orange-500 transition-colors">Copy Link</button>
              </div>
            </div>
          </aside>
        </div>

        {/* Related Posts Section */}
        {relatedPosts.length > 0 && (
          <section className="mt-32 pt-20 border-t border-slate-100">
            <div className="flex items-center justify-between mb-12">
              <h2 className="text-3xl font-black text-slate-900 tracking-tight font-title">คุณอาจสนใจบทความเหล่านี้</h2>
              <Link to="/blog" className="text-orange-500 font-bold hover:underline font-title">See all →</Link>
            </div>

            <div className="grid gap-10 md:grid-cols-3">
              {relatedPosts.map((relatedPost: BlogPostMeta) => (
                <Link
                  key={relatedPost.slug}
                  to={`/blog/${relatedPost.slug}`}
                  className="group"
                >
                  <div className="bg-white rounded-[24px] border border-slate-100 shadow-sm overflow-hidden transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-xl group-hover:border-orange-100 font-desc">
                    <div className="aspect-[16/9] overflow-hidden">
                      <img src={relatedPost.image || "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=800"} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="p-8">
                      <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-orange-500 transition-colors line-clamp-2 font-title">
                        {relatedPost.title}
                      </h3>
                      <p className="text-slate-500 text-sm mb-6 line-clamp-2 font-medium leading-loose">
                        {relatedPost.description}
                      </p>
                      <span className="text-xs font-black text-orange-500 uppercase tracking-widest font-title">Read more</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
