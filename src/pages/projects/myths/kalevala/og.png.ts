import type { APIRoute } from "astro";
import { kalevala } from "@/data/guides/myths/kalevala";
import { generateOgImageForGuide } from "@/utils/generateOgImages";

export const GET: APIRoute = async () =>
  new Response(
    await generateOgImageForGuide({
      title: kalevala.title,
      subtitle: "Lönnrot 把民間詩歌編成的史詩",
      list: ["怎麼編成的", "故事", "人物", "跟民間詩的差別", "後世"],
    }),
    { headers: { "Content-Type": "image/png" } }
  );
