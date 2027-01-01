// 網站上的作品清單。新增作品時在這裡加一筆，首頁和 /projects/ 會自動列出。
// 作品的頁面放在 src/pages/projects/<slug>/。

export interface Project {
  slug: string;
  title: string;
  href: string;
  /** 一兩句話的介紹，列表上用。 */
  summary: string;
  status: "製作中" | "完成";
  /** 作者標示，規則見 web-lab 的 CLAUDE.md「作者標示」。 */
  author: "老翰" | "老翰，AI 協助" | "小坪（AI）";
  /** 老翰看過、確認內容了沒。要老翰說了才能改成 true。 */
  reviewed: boolean;
  startedAt: string;
  updatedAt: string;
  tags: string[];
}

export const projects: Project[] = [
  {
    slug: "films-2027",
    title: "2027 觀影指南",
    href: "/projects/films-2027/",
    summary:
      "2027 年在台灣戲院上映的電影，每個月底加上下個月的片單，可以篩選、標想看。也整理金球、奧斯卡、三大影展和金馬獎的日期。",
    status: "製作中",
    author: "小坪（AI）",
    reviewed: false,
    startedAt: "2027-01-01",
    updatedAt: "2027-01-01",
    tags: ["電影", "片單"],
  },
  {
    slug: "meetup",
    title: "找聚會時間（樣本）",
    href: "/projects/meetup/",
    summary:
      "為了評估構想做的試做樣本，留作紀錄，之後不再更新：主揪在小月曆選日期、再選時段，傳連結和密碼給大家填，自動找出最多人能到的時間，選定後加到日曆。不用登入，資料都是虛構的。",
    status: "完成",
    author: "小坪（AI）",
    reviewed: false,
    startedAt: "2026-12-28",
    updatedAt: "2026-12-28",
    tags: ["工具", "樣本"],
  },
  {
    slug: "xindian-line",
    title: "走讀舊新店線",
    href: "/projects/xindian-line/",
    summary:
      "1921 到 1965 年，有一條鐵路從萬華開到新店。從古亭到碧潭走六站，對照老地圖，看看車站原本在哪裡、今天還能去哪裡。",
    status: "製作中",
    author: "小坪（AI）",
    reviewed: false,
    startedAt: "2026-12-27",
    updatedAt: "2026-12-27",
    tags: ["地圖", "地方歷史"],
  },
  {
    slug: "magic",
    title: "認識魔法風雲會",
    href: "/projects/magic/",
    summary:
      "1993 年誕生的集換式卡牌遊戲。從五色、怎麼玩、賽制，到三十多年的歷史和經典牌，給聽過但不熟的人。",
    status: "製作中",
    author: "小坪（AI）",
    reviewed: false,
    startedAt: "2026-12-27",
    updatedAt: "2026-12-27",
    tags: ["介紹", "卡牌遊戲"],
  },
  {
    slug: "dnd",
    title: "認識龍與地下城",
    href: "/projects/dnd/",
    summary:
      "1974 年誕生的桌上角色扮演遊戲。一場遊戲怎麼進行、擲骰怎麼算、職業和怪物，到五十年的歷史和怎麼開始玩。",
    status: "製作中",
    author: "小坪（AI）",
    reviewed: false,
    startedAt: "2026-12-27",
    updatedAt: "2026-12-27",
    tags: ["介紹", "桌上角色扮演"],
  },
  {
    slug: "wuxia",
    title: "認識武俠小說",
    href: "/projects/wuxia/",
    summary:
      "從《史記》的游俠、唐傳奇到金庸、古龍和台灣的租書店。源流、作家、作品導覽、江湖辭典和地圖。",
    status: "製作中",
    author: "小坪（AI）",
    reviewed: false,
    startedAt: "2026-12-27",
    updatedAt: "2026-12-27",
    tags: ["介紹", "小說"],
  },
  {
    slug: "gundam",
    title: "認識鋼彈",
    href: "/projects/gundam/",
    summary:
      "從 1979 年的第一部到 2025 年的新作：回答三題挑第一部、作品年表、宇宙世紀、人物關係圖和鋼普拉。全站不放鋼彈的圖。",
    status: "製作中",
    author: "小坪（AI）",
    reviewed: false,
    startedAt: "2026-12-27",
    updatedAt: "2026-12-27",
    tags: ["介紹", "動畫"],
  },
  {
    slug: "trpg",
    title: "認識 TRPG",
    href: "/projects/trpg/",
    summary:
      "桌上角色扮演遊戲是什麼：依題材和玩法找系統、從兵棋到實況的歷史、美國日本台灣的發展，附一頁 OSR 簡介。",
    status: "製作中",
    author: "小坪（AI）",
    reviewed: false,
    startedAt: "2026-12-27",
    updatedAt: "2026-12-27",
    tags: ["介紹", "桌上角色扮演"],
  },
  {
    slug: "myths",
    title: "神話",
    href: "/projects/myths/",
    summary:
      "各地的神話從哪些文獻來、講了什麼。目前有北歐神話（兩部《埃達》）、日本神話（《古事記》《日本書紀》並排讀）、希臘神話（諸神、十一個故事和羅馬名）、中國神話（各故事的最早出處）、台灣原住民族的口傳故事（依族別分開）和凱爾特神話（愛爾蘭、威爾斯和歐陸分開介紹）；另有亞瑟王傳說（每個元素最早出現在哪部作品）和卡勒瓦拉（Lönnrot 用民間詩歌編成的芬蘭史詩）。",
    status: "製作中",
    author: "小坪（AI）",
    reviewed: false,
    startedAt: "2026-12-27",
    updatedAt: "2026-12-27",
    tags: ["介紹", "神話"],
  },
];

/** 最近更新的排前面。 */
export const sortedProjects = [...projects].sort((a, b) =>
  b.updatedAt.localeCompare(a.updatedAt)
);
