import type { Guide } from "../types";

export const TITLE = "認識魔法風雲會";

export const magic: Guide = {
  slug: "magic",
  title: TITLE,
  tagline: "1993 年誕生的集換式卡牌遊戲，從規則、五色到三十多年的歷史",
  accent: { light: "#6d28d9", dark: "#c4b5fd" },
  checkedAt: "2026-12-27",
  pages: [
    { slug: "", title: TITLE, summary: "一分鐘看懂，和現在怎麼開始" },
    { slug: "history", title: "歷史", summary: "從 1993 年的第一套牌到今天" },
    {
      slug: "colors",
      title: "五色",
      summary: "白、藍、黑、紅、綠，各自相信什麼",
    },
    {
      slug: "play",
      title: "怎麼玩",
      summary: "牌的種類、讀懂一張牌、一個回合",
    },
    { slug: "formats", title: "賽制", summary: "同一套規則，不同的玩法" },
    { slug: "story", title: "世界與故事", summary: "多重宇宙、時空和鵬洛客" },
    { slug: "sets", title: "系列年表", summary: "每年推出的系列，挑代表的列" },
    { slug: "cards", title: "經典牌", summary: "改變遊戲的幾張牌" },
    {
      slug: "taiwan",
      title: "中文版與台灣",
      summary: "繁體中文版和在台灣怎麼玩",
    },
  ],
  // Wizards of the Coast 粉絲內容政策要求的聲明（原文照放，見 notes/magic-sources.md）
  notice: {
    text: `${TITLE} is unofficial Fan Content permitted under the Fan Content Policy. Not approved/endorsed by Wizards. Portions of the materials used are property of Wizards of the Coast. ©Wizards of the Coast LLC.`,
    zh: "「認識魔法風雲會」是依 Wizards of the Coast 粉絲內容政策（Fan Content Policy）製作的非官方粉絲內容，沒有經過 Wizards 核准或背書。部分素材的權利屬於 Wizards of the Coast。",
  },
};
