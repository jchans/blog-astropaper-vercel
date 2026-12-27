import type { APIRoute } from "astro";
import { magic } from "@/data/guides/magic";
import { generateOgImageForGuide } from "@/utils/generateOgImages";

export const GET: APIRoute = async () =>
  new Response(
    await generateOgImageForGuide({
      title: magic.title,
      subtitle: "1993 年誕生的集換式卡牌遊戲",
      list: ["五色", "怎麼玩", "賽制", "系列年表", "經典牌"],
    }),
    { headers: { "Content-Type": "image/png" } }
  );
