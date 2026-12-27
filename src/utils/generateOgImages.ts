import { Resvg } from "@resvg/resvg-js";
import { type CollectionEntry } from "astro:content";
import postOgImage from "./og-templates/post";
import siteOgImage from "./og-templates/site";
import xindianOgImage from "./og-templates/xindian";

function svgBufferToPngBuffer(svg: string) {
  const resvg = new Resvg(svg);
  const pngData = resvg.render();
  // Copy into a plain Uint8Array so it can be used as a Response body
  return new Uint8Array(pngData.asPng());
}

export async function generateOgImageForPost(post: CollectionEntry<"blog">) {
  const svg = await postOgImage(post);
  return svgBufferToPngBuffer(svg);
}

export async function generateOgImageForXindian(opts: {
  title: string;
  subtitle: string;
  kicker: string;
  stations: { slug: string; name: string }[];
  current: string | null;
}) {
  const svg = await xindianOgImage(opts);
  return svgBufferToPngBuffer(svg);
}

export async function generateOgImageForSite() {
  const svg = await siteOgImage();
  return svgBufferToPngBuffer(svg);
}
