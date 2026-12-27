import type { APIRoute } from "astro";
import { trpg } from "@/data/guides/trpg";
import { generateOgImageForGuide } from "@/utils/generateOgImages";

export const GET: APIRoute = async () =>
  new Response(
    await generateOgImageForGuide({
      title: trpg.title,
      subtitle: "桌上角色扮演遊戲：系統、歷史和各地的發展",
      list: ["系統類別", "歷史", "美國、日本、台灣", "OSR", "開始玩"],
    }),
    { headers: { "Content-Type": "image/png" } }
  );
