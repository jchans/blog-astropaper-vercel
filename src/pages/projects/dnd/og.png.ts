import type { APIRoute } from "astro";
import { dnd } from "@/data/guides/dnd";
import { generateOgImageForGuide } from "@/utils/generateOgImages";

export const GET: APIRoute = async () =>
  new Response(
    await generateOgImageForGuide({
      title: dnd.title,
      subtitle: "1974 年誕生的桌上角色扮演遊戲",
      list: ["怎麼玩", "職業", "世界設定", "怪物圖鑑", "開始玩"],
    }),
    { headers: { "Content-Type": "image/png" } }
  );
