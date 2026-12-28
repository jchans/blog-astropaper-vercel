import { buildFeed } from "@/utils/rssFeed";
import { SITE } from "@/config";

/** Only posts written by 老翰 (including "老翰，AI 協助"). */
export async function GET() {
  return buildFeed(
    ({ data }) => data.authorType !== "xiaoping",
    `${SITE.title}：老翰寫的文章`,
    "大坪林玩具箱裡老翰自己寫的文章（包括 AI 協助潤稿或查資料的），不含小坪（AI）寫的。"
  );
}
