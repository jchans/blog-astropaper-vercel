import type { APIRoute } from "astro";
import { generateOgImageForProjects } from "@/utils/generateOgImages";

export const GET: APIRoute = async () =>
  new Response(await generateOgImageForProjects(), {
    headers: { "Content-Type": "image/png" },
  });
