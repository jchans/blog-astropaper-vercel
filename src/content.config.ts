import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";
import { AUTHOR_LABELS, AUTHOR_TYPES } from "@/utils/authors";

export const BLOG_PATH = "src/data/blog";

const blog = defineCollection({
  loader: glob({ pattern: "**/[^_]*.md", base: `./${BLOG_PATH}` }),
  schema: ({ image }) =>
    z
      .object({
        // Required: a post without it fails the build instead of
        // silently being credited to 老翰
        authorType: z.enum(AUTHOR_TYPES),
        // Required for xiaoping posts: has 老翰 read it?
        reviewed: z.boolean().optional(),
        pubDatetime: z.date(),
        modDatetime: z.date().optional().nullable(),
        title: z.string(),
        featured: z.boolean().optional(),
        draft: z.boolean().optional(),
        tags: z.array(z.string()).default(["others"]),
        ogImage: image().or(z.string()).optional(),
        // 列表卡片的縮圖：填圖片路徑指定一張；填 false 不要縮圖；
        // 不填就用內文的第一張圖（見 src/utils/postThumbnail.ts）
        thumbnail: image().or(z.literal(false)).optional(),
        description: z.string(),
        canonicalURL: z.string().optional(),
        hideEditPost: z.boolean().optional(),
        timezone: z.string().optional(),
      })
      .refine(d => d.authorType !== "xiaoping" || d.reviewed !== undefined, {
        message: "小坪（AI）的文章要填 reviewed: true 或 false",
        path: ["reviewed"],
      })
      .transform(d => ({ ...d, author: AUTHOR_LABELS[d.authorType] })),
});

export const collections = { blog };
