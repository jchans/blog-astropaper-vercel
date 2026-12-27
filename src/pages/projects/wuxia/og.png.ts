import type { APIRoute } from "astro";
import { wuxia } from "@/data/guides/wuxia";
import { generateOgImageForGuide } from "@/utils/generateOgImages";

export const GET: APIRoute = async () =>
  new Response(
    await generateOgImageForGuide({
      title: wuxia.title,
      subtitle: "從《史記》的游俠到金庸、古龍",
      list: ["源流", "新派武俠", "台灣武俠", "江湖辭典", "江湖地圖"],
    }),
    { headers: { "Content-Type": "image/png" } }
  );
