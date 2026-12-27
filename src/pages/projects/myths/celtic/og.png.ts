import type { APIRoute } from "astro";
import { celtic } from "@/data/guides/myths/celtic";
import { generateOgImageForGuide } from "@/utils/generateOgImages";

export const GET: APIRoute = async () =>
  new Response(
    await generateOgImageForGuide({
      title: celtic.title,
      subtitle: "愛爾蘭、威爾斯和羅馬人筆下的高盧",
      list: ["愛爾蘭", "威爾斯", "歐陸", "抄本", "後世"],
    }),
    { headers: { "Content-Type": "image/png" } }
  );
