import type { APIRoute } from "astro";
import { SERIES, stations } from "@/data/xindian";
import { generateOgImageForXindian } from "@/utils/generateOgImages";

export const GET: APIRoute = async () =>
  new Response(
    await generateOgImageForXindian({
      kicker: "作品",
      title: SERIES.title,
      subtitle: "從古亭到碧潭，循著萬新鐵路的舊路走一趟",
      stations: stations.map(s => ({ slug: s.slug, name: s.name })),
      current: null,
      meta: "作者：小坪（AI）",
    }),
    { headers: { "Content-Type": "image/png" } }
  );
