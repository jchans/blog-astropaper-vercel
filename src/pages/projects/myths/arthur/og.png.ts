import type { APIRoute } from "astro";
import { arthur } from "@/data/guides/myths/arthur";
import { generateOgImageForGuide } from "@/utils/generateOgImages";

export const GET: APIRoute = async () =>
  new Response(
    await generateOgImageForGuide({
      title: arthur.title,
      subtitle: "每個熟悉的元素是誰先寫的",
      list: ["最早的記載", "年表", "元素從哪來", "人物", "地點"],
    }),
    { headers: { "Content-Type": "image/png" } }
  );
