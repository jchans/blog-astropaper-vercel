import type { Guide } from "../../types";

export const norse: Guide = {
  slug: "myths/norse",
  title: "北歐神話",
  tagline: "從冰島的《埃達》讀奧丁、索爾、洛基和諸神黃昏",
  accent: { light: "#3730a3", dark: "#a5b4fc" },
  parent: { title: "神話", href: "/projects/myths/" },
  checkedAt: "2026-12-27",
  pages: [
    { slug: "", title: "北歐神話", summary: "神話從哪裡來、要先知道的事" },
    {
      slug: "world",
      title: "創世和世界",
      summary: "尤彌爾、世界樹、九個世界、諸神黃昏",
    },
    { slug: "gods", title: "諸神", summary: "兩個神族、巨人和主要的神" },
    {
      slug: "stories",
      title: "故事",
      summary: "十四個代表故事，以及各自出自哪裡",
    },
    { slug: "texts", title: "文獻", summary: "兩部《埃達》、手稿和其他來源" },
    {
      slug: "legacy",
      title: "後世",
      summary: "星期名稱、華格納、托爾金、挪用和漫威",
    },
    { slug: "names", title: "譯名", summary: "中文譯名對照和中文書" },
  ],
  notice: {
    zh: "這是非官方的介紹網站。原典引文用公有領域的英譯本（Bellows 1923、Brodeur 1916），只引短句。圖片是公有領域或自由授權，各附來源。",
  },
};
