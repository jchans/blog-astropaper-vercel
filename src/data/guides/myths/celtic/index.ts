import type { Guide } from "../../types";

export const celtic: Guide = {
  slug: "myths/celtic",
  title: "凱爾特神話",
  tagline: "愛爾蘭和威爾斯的中世紀故事，加上羅馬人對高盧的記載",
  accent: { light: "#0f766e", dark: "#5eead4" },
  parent: { title: "神話", href: "/projects/myths/" },
  checkedAt: "2026-12-27",
  pages: [
    {
      slug: "",
      title: "凱爾特神話",
      summary: "「凱爾特」指什麼、資料從哪裡來",
    },
    {
      slug: "ireland",
      title: "愛爾蘭",
      summary: "四個故事群、《入侵之書》、諸神和六個故事",
    },
    {
      slug: "wales",
      title: "威爾斯",
      summary: "《馬比諾吉昂》的四個分支和其他故事",
    },
    {
      slug: "continent",
      title: "歐陸",
      summary: "凱撒、盧坎的記載，銘文和 Gundestrup 銀鍋",
    },
    { slug: "texts", title: "抄本", summary: "誰在什麼時候抄下來的" },
    {
      slug: "legacy",
      title: "後世",
      summary: "萬聖節、凱爾特復興，和幾個現代發明",
    },
    { slug: "names", title: "譯名", summary: "原文和中文寫法" },
  ],
  notice: {
    zh: "這是非官方的介紹網站。引文只取短句，出自 19、20 世紀初已進入公有領域的英譯本（Stokes、Meyer、O'Curry、Gregory、Guest、Ridley 等），中文是小坪（AI）的翻譯。圖片是公有領域或 CC0，各附來源。",
  },
};
