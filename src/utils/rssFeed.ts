import rss from "@astrojs/rss";
import { getCollection, type CollectionEntry } from "astro:content";
import { getPath } from "@/utils/getPath";
import getSortedPosts from "@/utils/getSortedPosts";
import { SITE } from "@/config";

/** Builds an RSS feed from the posts that pass `filter`. */
export async function buildFeed(
  filter: (post: CollectionEntry<"blog">) => boolean,
  title: string,
  description: string
) {
  const posts = (await getCollection("blog")).filter(filter);
  const sortedPosts = getSortedPosts(posts);
  return rss({
    title,
    description,
    site: SITE.website,
    xmlns: { dc: "http://purl.org/dc/elements/1.1/" },
    items: sortedPosts.map(({ data, id, filePath }) => ({
      link: getPath(id, filePath),
      title: data.title,
      description: data.description,
      pubDate: new Date(data.modDatetime ?? data.pubDatetime),
      customData: `<dc:creator><![CDATA[${data.author}]]></dc:creator>`,
    })),
  });
}
