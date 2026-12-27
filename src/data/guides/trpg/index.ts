import type { Guide } from "../types";

export const TITLE = "認識 TRPG";

export const trpg: Guide = {
  slug: "trpg",
  title: TITLE,
  tagline: "桌上角色扮演遊戲：一群人用規則和骰子，一起說一個故事",
  accent: { light: "#0f766e", dark: "#5eead4" },
  checkedAt: "2026-12-27",
  pages: [
    { slug: "", title: TITLE, summary: "TRPG 是什麼，和桌遊、電玩有什麼不同" },
    {
      slug: "systems",
      title: "系統類別",
      summary: "依題材、玩法重點和有沒有主持人來找",
    },
    { slug: "history", title: "歷史", summary: "從兵棋到實況節目和群眾募資" },
    { slug: "usa", title: "美國", summary: "出版社、展會、實況和授權風波" },
    {
      slug: "japan",
      title: "日本",
      summary: "Replay、ソード・ワールド和克蘇魯熱潮",
    },
    { slug: "taiwan", title: "台灣", summary: "中文版、協會和活動" },
    {
      slug: "world",
      title: "其他國家",
      summary: "英國、德國、法國、瑞典、波蘭、韓國、中國",
    },
    { slug: "osr", title: "OSR", summary: "回頭玩老派 D&D 的運動" },
    { slug: "start", title: "開始玩", summary: "需要什麼、免費規則、怎麼找人" },
  ],
  notice: {
    zh: "這是非官方的介紹網站，跟文中提到的出版社和遊戲都沒有關係；遊戲名稱和商標屬於各權利人。這裡沒有使用任何規則書的封面、內頁、插畫或標誌。",
  },
};
