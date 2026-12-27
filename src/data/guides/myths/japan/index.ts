import type { Guide } from "../../types";

export const japan: Guide = {
  slug: "myths/japan",
  title: "日本神話",
  tagline: "把《古事記》和《日本書紀》並排讀：同一個故事的不同說法",
  accent: { light: "#b91c1c", dark: "#fca5a5" },
  parent: { title: "神話", href: "/projects/myths/" },
  checkedAt: "2026-12-27",
  pages: [
    { slug: "", title: "日本神話", summary: "兩本書、要先知道的事" },
    {
      slug: "texts",
      title: "文獻",
      summary: "《古事記》《日本書紀》《風土記》和其他",
    },
    {
      slug: "stories",
      title: "故事",
      summary: "從天地初開到海幸山幸，十二個故事",
    },
    { slug: "gods", title: "諸神", summary: "主要的神和兩本書的寫法" },
    {
      slug: "power",
      title: "神話和政權",
      summary: "古代的編纂、近代的國家神道、戰後",
    },
    {
      slug: "legacy",
      title: "後世",
      summary: "神社、三種神器、《古事記傳》和改編",
    },
    { slug: "names", title: "譯名", summary: "中文寫法和中文譯本" },
  ],
  notice: {
    zh: "這是非官方的介紹網站。原文引自維基文庫的《古事記》《日本書紀》，只引短句；神社的說明是各神社自己的說法。圖片是公有領域，各附來源。",
  },
};
