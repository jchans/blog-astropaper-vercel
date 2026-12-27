import type { Guide } from "../types";

export const TITLE = "認識武俠小說";

export const wuxia: Guide = {
  slug: "wuxia",
  title: TITLE,
  tagline: "從《史記》的游俠到金庸、古龍：兩千年的俠客故事",
  accent: { light: "#0f766e", dark: "#5eead4" },
  checkedAt: "2026-12-27",
  pages: [
    { slug: "", title: TITLE, summary: "什麼是武俠，「俠」從哪裡來" },
    {
      slug: "origins",
      title: "源流",
      summary: "史記、唐傳奇、水滸傳、清代俠義小說",
    },
    {
      slug: "republic",
      title: "民國武俠",
      summary: "平江不肖生、還珠樓主、王度廬",
    },
    {
      slug: "new-school",
      title: "新派武俠",
      summary: "梁羽生、金庸、古龍、溫瑞安、黃易",
    },
    { slug: "taiwan", title: "台灣武俠", summary: "租書店、查禁和台灣的作家" },
    {
      slug: "works",
      title: "作品導覽",
      summary: "代表作一覽，金庸十五部的兩種順序",
    },
    {
      slug: "glossary",
      title: "江湖辭典",
      summary: "門派、武功、行話：哪些是真的",
    },
    { slug: "map", title: "江湖地圖", summary: "小說裡的真實地點" },
    {
      slug: "adaptations",
      title: "影視與電玩",
      summary: "從火燒紅蓮寺到臥虎藏龍",
    },
    { slug: "start", title: "從哪一本開始", summary: "依口味挑第一本" },
  ],
  notice: {
    zh: "這是非官方的介紹網站，跟各作者、出版社和影視公司都沒有關係。作品的著作權屬於各權利人；這裡只用自己的話介紹，引用原文只引短句並標出處。圖片只用公有領域的古畫、古籍，或授權清楚的照片。",
  },
};
