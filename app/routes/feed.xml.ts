import type { Route } from "./+types/feed.xml";
import { Feed } from "feed";
import { getAllPosts, getPostBySlug } from "../blog/lib";

const SITE_URL = "http://localhost:5173";
const BLOG_TITLE = "Mansharepro Blog";
const BLOG_DESCRIPTION = "บล็อกเกี่ยวกับเทคโนโลยีและการพัฒนาเว็บ";

export async function loader({ request }: Route.LoaderArgs) {
  const url = new URL(request.url);
  const siteUrl = SITE_URL || url.origin;

  const feed = new Feed({
    title: BLOG_TITLE,
    description: BLOG_DESCRIPTION,
    id: siteUrl,
    link: siteUrl,
    language: "th",
    favicon: `${siteUrl}/favicon.ico`,
    copyright: `สงวนลิขสิทธิ์ทุกประการ ${new Date().getFullYear()}`,
    updated: new Date(),
    generator: "Feed for Node.js",
    feedLinks: {
      rss: `${siteUrl}/feed.xml`,
    },
  });

  const posts = await getAllPosts();

  for (const post of posts) {
    const fullPost = await getPostBySlug(post.slug);
    
    feed.addItem({
      title: post.title,
      id: `${siteUrl}/blog/${post.slug}`,
      link: `${siteUrl}/blog/${post.slug}`,
      description: post.description,
      content: fullPost?.html || "",
      date: new Date(post.createdAt),
      });  }

  return new Response(feed.rss2(), {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
}
