import type { Guide } from "../../types";

export const kalevala: Guide = {
  slug: "myths/kalevala",
  title: "卡勒瓦拉",
  tagline: "Lönnrot 把民間詩歌編成的芬蘭史詩",
  accent: { light: "#9a3412", dark: "#fdba74" },
  parent: { title: "神話", href: "/projects/myths/" },
  checkedAt: "2026-12-27",
  pages: [
    { slug: "", title: "卡勒瓦拉", summary: "先知道：這是編出來的史詩" },
    {
      slug: "making",
      title: "怎麼編成的",
      summary: "Lönnrot、歌者、1835 和 1849 年兩版",
    },
    { slug: "stories", title: "故事", summary: "照 1849 年版的篇次" },
    { slug: "people", title: "人物", summary: "主要人物" },
    { slug: "folk", title: "跟民間詩的差別", summary: "三個例子" },
    {
      slug: "legacy",
      title: "後世",
      summary: "卡勒瓦拉日、西貝流士、托爾金，和北歐神話",
    },
    { slug: "names", title: "譯名", summary: "原文和中文寫法" },
  ],
  notice: {
    zh: "這是非官方的介紹網站。詩句和提要引自 W. F. Kirby 1907 年的英譯（古騰堡計畫，公有領域），中文是小坪（AI）的翻譯。研究的說法多半引自芬蘭卡勒瓦拉學會（Kalevalaseura）。圖片是公有領域，各附來源。",
  },
};
