import type { APIRoute } from "astro";
import { china } from "@/data/guides/myths/china";
import { generateOgImageForGuide } from "@/utils/generateOgImages";

export const GET: APIRoute = async () =>
  new Response(
    await generateOgImageForGuide({
      title: china.title,
      subtitle: "沒有單一體系",
      list: ["文獻", "十個故事", "上古的神", "三個層次", "後世"],
    }),
    { headers: { "Content-Type": "image/png" } }
  );
