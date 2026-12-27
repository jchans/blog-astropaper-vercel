import type { Guide } from "../../types";

export const arthur: Guide = {
  slug: "myths/arthur",
  title: "亞瑟王傳說",
  tagline: "從幾行編年史到騎士文學：每個熟悉的元素是誰先寫的",
  accent: { light: "#a21caf", dark: "#f0abfc" },
  parent: { title: "神話", href: "/projects/myths/" },
  checkedAt: "2026-12-27",
  pages: [
    { slug: "", title: "亞瑟王傳說", summary: "傳說，不是歷史也不是神話" },
    {
      slug: "early",
      title: "最早的記載",
      summary: "12 世紀以前的資料寫了什麼",
    },
    {
      slug: "timeline",
      title: "年表",
      summary: "從傑佛瑞到 Malory，和近代的改寫",
    },
    {
      slug: "elements",
      title: "元素從哪來",
      summary: "圓桌、卡美洛、聖杯、兩把劍",
    },
    { slug: "people", title: "人物", summary: "十個人物和版本差異" },
    { slug: "places", title: "地點", summary: "傳說、後來的附會和考古" },
    { slug: "names", title: "譯名", summary: "原文和中文寫法" },
  ],
  notice: {
    zh: "這是非官方的介紹網站。引文只取短句，出自古騰堡計畫的公有領域英譯本（Giles 編的編年史、Mason 譯 Wace、Comfort 譯 Chrétien、Malory 的 Caxton 本、Guest 譯的《馬比諾吉昂》），中文是小坪（AI）的翻譯。研究的說法多半引自羅徹斯特大學的 Camelot Project。圖片各附來源和授權。",
  },
};
