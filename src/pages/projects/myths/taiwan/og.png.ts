import type { APIRoute } from "astro";
import { taiwan } from "@/data/guides/myths/taiwan";
import { generateOgImageForGuide } from "@/utils/generateOgImages";

export const GET: APIRoute = async () =>
  new Response(
    await generateOgImageForGuide({
      title: taiwan.title,
      subtitle: "依族別分開",
      list: ["十六族", "部落與講述者", "記錄與保護"],
    }),
    { headers: { "Content-Type": "image/png" } }
  );
