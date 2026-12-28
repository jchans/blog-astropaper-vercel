import { buildFeed } from "@/utils/rssFeed";
import { SITE } from "@/config";

export async function GET() {
  return buildFeed(() => true, SITE.title, SITE.desc);
}
