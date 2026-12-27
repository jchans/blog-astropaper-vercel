import type { APIRoute } from "astro";
import { generateOgImageForGuide } from "@/utils/generateOgImages";

export const GET: APIRoute = async () =>
  new Response(
    await generateOgImageForGuide({
      title: "神話",
      subtitle: "各地的神話從哪些文獻來、講了什麼",
      list: ["北歐", "日本", "希臘", "中國", "台灣原住民族"],
    }),
    { headers: { "Content-Type": "image/png" } }
  );
