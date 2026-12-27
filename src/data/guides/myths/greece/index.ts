import type { Guide } from "../../types";

export const greece: Guide = {
  slug: "myths/greece",
  title: "希臘神話",
  tagline: "沒有一本標準經典：從荷馬、海希奧德到悲劇和奧維德",
  accent: { light: "#1d4ed8", dark: "#93c5fd" },
  parent: { title: "神話", href: "/projects/myths/" },
  checkedAt: "2026-12-27",
  pages: [
    { slug: "", title: "希臘神話", summary: "要先知道的事" },
    {
      slug: "texts",
      title: "文獻",
      summary: "故事散在哪些作品裡、各在什麼年代",
    },
    { slug: "world", title: "創世", summary: "從混沌到宙斯：神的三代" },
    { slug: "gods", title: "諸神", summary: "奧林帕斯的神和羅馬名" },
    { slug: "stories", title: "故事", summary: "十一個故事和不同作者的版本" },
    {
      slug: "legacy",
      title: "後世",
      summary: "羅馬、文藝復興、英文詞彙、星空和改編",
    },
    { slug: "names", title: "譯名", summary: "台灣和中國大陸的寫法、中文譯本" },
  ],
  notice: {
    zh: "這是非官方的介紹網站。原典引自公有領域的英譯本（Perseus Digital Library、古騰堡計畫），只引短句，摘要是自己寫的。圖片是公有領域或 CC0，各附來源。",
  },
};
