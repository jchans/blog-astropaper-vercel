import type { ImageMetadata } from "astro";
import type { CollectionEntry } from "astro:content";

// 文章列表卡片的縮圖：
// 1. frontmatter 的 thumbnail 指定了圖片就用那張；填 false 就不放縮圖。
// 2. 沒填：用內文第一張 Markdown 圖片（![說明](相對路徑)），只認 src/assets 裡的圖，外部網址不用。
// 3. 都沒有：不放縮圖。

const assets = import.meta.glob<{ default: ImageMetadata }>(
  "/src/assets/**/*.{jpg,jpeg,png,webp,avif,gif}",
  { eager: true }
);

/** 把 a/b/../c 這種路徑整理成 a/c。 */
function normalize(path: string): string {
  const out: string[] = [];
  for (const part of path.split("/")) {
    if (part === "" || part === ".") continue;
    if (part === "..") out.pop();
    else out.push(part);
  }
  return "/" + out.join("/");
}

const FIRST_IMAGE = /!\[[^\]]*\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/;

export function postThumbnail(
  post: CollectionEntry<"blog">
): ImageMetadata | null {
  const chosen = post.data.thumbnail;
  if (chosen === false) return null;
  if (chosen) return chosen;
  const url = post.body?.match(FIRST_IMAGE)?.[1];
  if (!url || /^[a-z]+:/i.test(url) || !post.filePath) return null;
  const dir = post.filePath.split("/").slice(0, -1).join("/");
  const resolved = normalize(dir + "/" + decodeURI(url));
  return assets[resolved]?.default ?? null;
}
