import { Resvg } from "@resvg/resvg-js";
import { type CollectionEntry } from "astro:content";
import postOgImage from "./og-templates/post";
import siteOgImage from "./og-templates/site";
import projectsOgImage from "./og-templates/projects";
import card from "./og-templates/card";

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
  meta?: string;
}) {
  const svg = await card(opts);
  return svgBufferToPngBuffer(svg);
}

/** 介紹型作品（src/data/guides）的預覽圖 */
export async function generateOgImageForGuide(opts: {
  title: string;
  subtitle: string;
  list: string[];
}) {
  const svg = await card({
    kicker: "作品",
    meta: "作者：小坪（AI）",
    ...opts,
  });
  return svgBufferToPngBuffer(svg);
}

export async function generateOgImageForProjects() {
  const svg = await projectsOgImage();
  return svgBufferToPngBuffer(svg);
}

export async function generateOgImageForSite() {
  const svg = await siteOgImage();
  return svgBufferToPngBuffer(svg);
}
