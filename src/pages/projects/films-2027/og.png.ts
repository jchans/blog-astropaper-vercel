import type { APIRoute } from "astro";
import { films2027 } from "@/data/guides/films-2027";
import { generateOgImageForGuide } from "@/utils/generateOgImages";

export const GET: APIRoute = async () =>
  new Response(
    await generateOgImageForGuide({
      title: films2027.title,
      subtitle: "台灣院線每個月上映什麼，影展和頒獎什麼時候",
      list: ["每月片單", "國片", "影展得獎片", "頒獎季", "想看清單"],
    }),
    { headers: { "Content-Type": "image/png" } }
  );
