import type { Guide } from "../../types";

export const china: Guide = {
  slug: "myths/china",
  title: "中國神話",
  tagline: "沒有單一體系：散在《山海經》《楚辭》《淮南子》裡的片段",
  accent: { light: "#b45309", dark: "#fcd34d" },
  parent: { title: "神話", href: "/projects/myths/" },
  checkedAt: "2026-12-27",
  pages: [
    { slug: "", title: "中國神話", summary: "要先知道的事" },
    { slug: "texts", title: "文獻", summary: "故事散在哪些書裡、各在什麼年代" },
    {
      slug: "stories",
      title: "故事",
      summary: "盤古、女媧、后羿、嫦娥等十個故事",
    },
    {
      slug: "gods",
      title: "上古的神",
      summary: "西王母、伏羲女媧、黃帝蚩尤……",
    },
    {
      slug: "layers",
      title: "三個層次",
      summary: "上古神話、道教神祇、明代小說分開看",
    },
    {
      slug: "legacy",
      title: "後世",
      summary: "神話研究、節日、信仰、探月和改編",
    },
    { slug: "names", title: "寫法", summary: "同一位神的不同寫法" },
  ],
  notice: {
    zh: "這是非官方的介紹網站。古籍原文引自中文維基文庫，只引短句；宗教信仰的部分只寫官方資料的說法，不評價信仰。圖片是公有領域，各附來源。",
  },
};
