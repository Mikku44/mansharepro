import { eq, desc, and, sql, inArray } from "drizzle-orm";
import { getDb } from "./db";
import { blogPosts, blogPostTags } from "./db/schema";
import { remark } from "remark";
import remarkRehype from "remark-rehype";
import rehypeStringify from "rehype-stringify";

export interface CreatePostInput {
  slug: string;
  title: string;
  description: string;
  content: string;
  image?: string;
  tags?: string[];
  published?: boolean;
}

export interface UpdatePostInput {
  slug?: string;
  title?: string;
  description?: string;
  content?: string;
  image?: string;
  tags?: string[];
  published?: boolean;
}

export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  description: string;
  content: string;
  html?: string | null;
  image?: string | null;
  published: boolean;
  createdAt: string;
  updatedAt: string;
  tags: string[];
}

export interface BlogPostMeta {
  id: number;
  slug: string;
  title: string;
  description: string;
  image?: string | null;
  published: boolean;
  createdAt: string;
  tags: string[];
}

async function convertMarkdownToHtml(content: string): Promise<string> {
  const result = await remark()
    .use(remarkRehype)
    .use(rehypeStringify)
    .process(content);
  return String(result);
}

export async function createPost(input: CreatePostInput): Promise<BlogPost> {
  const db = getDb();
  const now = new Date().toISOString();
  
  const html = input.content ? await convertMarkdownToHtml(input.content) : undefined;
  
  const [post] = await db.insert(blogPosts).values({
    slug: input.slug,
    title: input.title,
    description: input.description,
    content: input.content,
    html,
    image: input.image,
    published: input.published ?? false,
    createdAt: now,
    updatedAt: now,
  }).returning();
  
  if (input.tags && input.tags.length > 0) {
    await db.insert(blogPostTags).values(
      input.tags.map(tag => ({ postId: post.id, tag }))
    );
  }
  
  return {
    ...post,
    html: html || undefined,
    tags: input.tags || [],
  };
}

export async function updatePost(slug: string, input: UpdatePostInput): Promise<BlogPost | null> {
  const db = getDb();
  const now = new Date().toISOString();
  
  const existingPost = await getPostBySlug(slug);
  if (!existingPost) return null;
  
  const html = input.content ? await convertMarkdownToHtml(input.content) : existingPost.html;
  
  const [updatedPost] = await db.update(blogPosts)
    .set({
      ...(input.slug && { slug: input.slug }),
      ...(input.title && { title: input.title }),
      ...(input.description && { description: input.description }),
      ...(input.content && { content: input.content }),
      ...(input.image !== undefined && { image: input.image }),
      ...(input.published !== undefined && { published: input.published }),
      updatedAt: now,
    })
    .where(eq(blogPosts.slug, slug))
    .returning();
  
  if (input.tags) {
    await db.delete(blogPostTags).where(eq(blogPostTags.postId, existingPost.id));
    
    if (input.tags.length > 0) {
      await db.insert(blogPostTags).values(
        input.tags.map(tag => ({ postId: existingPost.id, tag }))
      );
    }
  }
  
  const tags = await getTagsForPost(updatedPost.id);
  
  return {
    ...updatedPost,
    tags,
  };
}

export async function deletePost(slug: string): Promise<boolean> {
  const db = getDb();
  try {
    await db.delete(blogPosts).where(eq(blogPosts.slug, slug));
    return true;
  } catch {
    return false;
  }
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  const db = getDb();
  
  const post = await db.query.blogPosts.findFirst({
    where: eq(blogPosts.slug, slug),
  });
  
  if (!post) return null;
  
  const tags = await getTagsForPost(post.id);
  
  return {
    ...post,
    tags,
  };
}

export async function getAllPosts(options?: { limit?: number; publishedOnly?: boolean }): Promise<BlogPostMeta[]> {
  const db = getDb();

  const posts = await db.query.blogPosts.findMany({
    where: options?.publishedOnly !== false ? eq(blogPosts.published, true) : undefined,
    orderBy: [desc(blogPosts.createdAt)],
    limit: options?.limit,
  });

  const postsWithTags = await Promise.all(
    posts.map(async (post: typeof blogPosts.$inferSelect) => {
      const tags = await getTagsForPost(post.id);
      return {
        id: post.id,
        slug: post.slug,
        title: post.title,
        description: post.description,
        image: post.image || undefined,
        published: post.published,
        createdAt: post.createdAt,
        tags,
      };
    })
  );

  return postsWithTags;
}

export async function getRecentPosts(limit: number = 5): Promise<BlogPostMeta[]> {
  return getAllPosts({ limit, publishedOnly: true });
}

async function getTagsForPost(postId: number): Promise<string[]> {
  const db = getDb();
  const tags = await db.query.blogPostTags.findMany({
    where: eq(blogPostTags.postId, postId),
  });
  return tags.map((t: typeof blogPostTags.$inferSelect) => t.tag);
}

export async function getPostsByTag(tag: string): Promise<BlogPostMeta[]> {
  const db = getDb();

  const taggedPosts = await db.query.blogPostTags.findMany({
    where: eq(blogPostTags.tag, tag),
  });

  const postIds = taggedPosts.map((t: typeof blogPostTags.$inferSelect) => t.postId);
  
  if (postIds.length === 0) return [];

  const posts = await db.query.blogPosts.findMany({
    where: and(
      eq(blogPosts.published, true),
      inArray(blogPosts.id, postIds)
    ),
    orderBy: [desc(blogPosts.createdAt)],
  });

  const postsWithTags = await Promise.all(
    posts.map(async (post: typeof blogPosts.$inferSelect) => {
      const tags = await getTagsForPost(post.id);
      return {
        id: post.id,
        slug: post.slug,
        title: post.title,
        description: post.description,
        image: post.image || undefined,
        published: post.published,
        createdAt: post.createdAt,
        tags,
      };
    })
  );

  return postsWithTags;
}

export async function getAllTags(): Promise<string[]> {
  const db = getDb();
  const tags = await db.selectDistinct({ tag: blogPostTags.tag })
    .from(blogPostTags)
    .orderBy(blogPostTags.tag);
  return tags.map((t: { tag: string }) => t.tag);
}
