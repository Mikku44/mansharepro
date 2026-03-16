// Re-export database functions for backward compatibility
export {
  getAllPosts,
  getRecentPosts,
  getPostBySlug,
  getPostsByTag,
  getAllTags,
  createPost,
  updatePost,
  deletePost,
} from "../../lib/blog-db";

export type { BlogPost, BlogPostMeta } from "../../lib/blog-db";
