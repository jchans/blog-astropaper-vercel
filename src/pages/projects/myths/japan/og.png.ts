import type { APIRoute } from "astro";
import { japan } from "@/data/guides/myths/japan";
import { generateOgImageForGuide } from "@/utils/generateOgImages";

export const GET: APIRoute = async () =>
  new Response(
    await generateOgImageForGuide({
      title: japan.title,
      subtitle: "把《古事記》和《日本書紀》並排讀",
      list: ["文獻", "十二個故事", "諸神", "神話和政權", "後世"],
    }),
    { headers: { "Content-Type": "image/png" } }
  );
