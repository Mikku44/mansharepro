// Re-export types from blog-db
export type { BlogPost, BlogPostMeta, CreatePostInput, UpdatePostInput } from "../../lib/blog-db";

export interface BlogPostFrontmatter {
  title: string;
  date: string;
  description: string;
  tags?: string[];
  draft?: boolean;
  image?: string;
}
