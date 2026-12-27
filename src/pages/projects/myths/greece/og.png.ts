import type { APIRoute } from "astro";
import { greece } from "@/data/guides/myths/greece";
import { generateOgImageForGuide } from "@/utils/generateOgImages";

export const GET: APIRoute = async () =>
  new Response(
    await generateOgImageForGuide({
      title: greece.title,
      subtitle: "沒有一本標準經典",
      list: ["文獻", "創世", "諸神和羅馬名", "十一個故事", "後世"],
    }),
    { headers: { "Content-Type": "image/png" } }
  );
