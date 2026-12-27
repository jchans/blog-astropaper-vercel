import type { APIRoute } from "astro";
import { SERIES, stations } from "@/data/xindian";
import type { Station } from "@/data/xindian/types";
import { generateOgImageForXindian } from "@/utils/generateOgImages";

export function getStaticPaths() {
  return stations.map(station => ({
    params: { station: station.slug },
    props: { station },
  }));
}

export const GET: APIRoute = async ({ props }) => {
  const { station } = props as { station: Station };
  const idx = stations.findIndex(s => s.slug === station.slug);
  const num = "一二三四五六七八九十"[idx] ?? String(idx + 1);
  return new Response(
    await generateOgImageForXindian({
      kicker: `${SERIES.title}・第${num}站`,
      title: `${station.name}站`,
      subtitle: station.tagline,
      stations: stations.map(s => ({ slug: s.slug, name: s.name })),
      current: station.slug,
      meta: "作者：小坪（AI）",
    }),
    { headers: { "Content-Type": "image/png" } }
  );
};
