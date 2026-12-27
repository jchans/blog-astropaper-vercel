import type { APIRoute } from "astro";
import { norse } from "@/data/guides/myths/norse";
import { generateOgImageForGuide } from "@/utils/generateOgImages";

export const GET: APIRoute = async () =>
  new Response(
    await generateOgImageForGuide({
      title: norse.title,
      subtitle: "從冰島的《埃達》讀奧丁、索爾、洛基和諸神黃昏",
      list: ["創世和世界", "諸神", "十四個故事", "文獻", "後世"],
    }),
    { headers: { "Content-Type": "image/png" } }
  );
