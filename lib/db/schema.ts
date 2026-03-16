import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export const blogPosts = sqliteTable("blog_posts", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  content: text("content").notNull(),
  html: text("html"),
  image: text("image"),
  published: integer("published", { mode: "boolean" }).default(false).notNull(),
  createdAt: text("created_at").notNull(),
  updatedAt: text("updated_at").notNull(),
});

export const blogPostTags = sqliteTable("blog_post_tags", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  postId: integer("post_id").references(() => blogPosts.id, { onDelete: "cascade" }).notNull(),
  tag: text("tag").notNull(),
});
