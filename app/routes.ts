import { type RouteConfig, index, layout, route } from "@react-router/dev/routes";

export default [
  layout("components/Mainlayout.tsx",[
    index("routes/home.tsx"),
    route("blog", "routes/blog.tsx"),
    route("blog/:slug", "routes/blog.$slug.tsx"),
    route("feed.xml", "routes/feed.xml.ts"),
    route("about", "routes/about.tsx"),
    route("contact", "routes/contact.tsx"),
    route("search", "routes/search.tsx"),
  ]),
  // Admin routes (outside Mainlayout)
  route("admin/posts", "routes/admin.posts.tsx"),
  route("admin/posts/new", "routes/admin.posts.new.tsx"),
  route("admin/posts/edit/:slug", "routes/admin.posts.edit.$slug.tsx"),
  route("admin/posts/delete/:slug", "routes/admin.posts.delete.$slug.tsx"),
] satisfies RouteConfig;
