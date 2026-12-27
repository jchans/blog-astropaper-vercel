import type { APIRoute } from "astro";
import { gundam } from "@/data/guides/gundam";
import { generateOgImageForGuide } from "@/utils/generateOgImages";

export const GET: APIRoute = async () =>
  new Response(
    await generateOgImageForGuide({
      title: gundam.title,
      subtitle: "1979 年至今：作品年表、世界觀和鋼普拉",
      list: ["從哪一部開始", "作品年表", "宇宙世紀", "鋼普拉", "台灣"],
    }),
    { headers: { "Content-Type": "image/png" } }
  );
