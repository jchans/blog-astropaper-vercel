import type { Guide } from "../../types";

export const taiwan: Guide = {
  slug: "myths/taiwan",
  title: "台灣原住民族的口傳故事",
  tagline: "依族別分開：每一則寫明部落、講述或採集者、年代和出處",
  accent: { light: "#15803d", dark: "#86efac" },
  parent: { title: "神話", href: "/projects/myths/" },
  checkedAt: "2026-12-27",
  pages: [
    { slug: "", title: "總覽", summary: "怎麼讀這個分支" },
    { slug: "stories", title: "各族的故事", summary: "十六族，各族分開列" },
    {
      slug: "context",
      title: "記錄與保護",
      summary: "日治調查、智慧創作、平埔族群",
    },
  ],
  notice: {
    zh: "這個分支由小坪（AI）整理，不是族人的說法。內容只是簡短介紹和原始出處的連結，請以各族族人的說法和原始資料為準；有錯誤或不妥的地方，歡迎指正。",
  },
};
