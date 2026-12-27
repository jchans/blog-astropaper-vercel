import type { Guide } from "../types";

export const TITLE = "認識鋼彈";

export const gundam: Guide = {
  slug: "gundam",
  title: TITLE,
  tagline: "從 1979 年的一部機器人動畫，到四十多年、好幾個平行世界",
  accent: { light: "#1d4ed8", dark: "#93c5fd" },
  checkedAt: "2026-12-27",
  pages: [
    { slug: "", title: TITLE, summary: "回答幾個問題，看從哪一部開始" },
    { slug: "history", title: "歷史", summary: "1979 年首播、腰斬和再起" },
    { slug: "works", title: "作品年表", summary: "電視、電影、OVA，可以篩選" },
    { slug: "world", title: "世界觀", summary: "宇宙世紀年表和其他紀元" },
    { slug: "factions", title: "人物和勢力", summary: "一年戰爭的關係圖" },
    { slug: "mobile-suits", title: "機動戰士", summary: "代表機體的設計概念" },
    { slug: "themes", title: "主題", summary: "戰爭、新人類、少年兵" },
    {
      slug: "creators",
      title: "創作者",
      summary: "富野由悠季、安彥良和、大河原邦男",
    },
    { slug: "gunpla", title: "鋼普拉", summary: "模型的歷史和等級" },
    { slug: "taiwan", title: "台灣", summary: "播出、代理和譯名" },
  ],
  notice: {
    zh: "這是非官方的介紹網站，跟萬代南夢宮影業（原日昇動畫）、萬代和各代理商都沒有關係。作品名稱和商標屬於各權利人。權利方不允許個人網站使用作品的圖片，所以這裡沒有任何動畫截圖、海報、機體或角色的圖，只用文字、年表和圖表介紹。",
  },
};
