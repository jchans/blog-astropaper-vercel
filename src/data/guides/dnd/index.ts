import type { Guide } from "../types";

export const TITLE = "認識龍與地下城";

export const dnd: Guide = {
  slug: "dnd",
  title: TITLE,
  tagline: "1974 年誕生的桌上角色扮演遊戲：一群人圍著桌子，一起說一個故事",
  accent: { light: "#b91c1c", dark: "#fca5a5" },
  checkedAt: "2026-12-27",
  pages: [
    { slug: "", title: TITLE, summary: "桌上角色扮演是什麼，一場遊戲長什麼樣" },
    {
      slug: "history",
      title: "歷史和版本",
      summary: "從兵棋到 2024 年的新版規則",
    },
    {
      slug: "play",
      title: "怎麼玩",
      summary: "六大屬性、d20 檢定、戰鬥和升級",
    },
    { slug: "characters", title: "職業、物種、背景", summary: "你的角色是誰" },
    {
      slug: "worlds",
      title: "世界設定",
      summary: "灰鷹、被遺忘的國度、龍槍、鴉閣……",
    },
    { slug: "monsters", title: "怪物圖鑑", summary: "代表怪物和它們從哪裡來" },
    { slug: "impact", title: "影響", summary: "電玩、小說、影視和實況節目" },
    {
      slug: "start",
      title: "開始玩",
      summary: "需要什麼、去哪裡找人、免費資源",
    },
  ],
  // Wizards of the Coast 粉絲內容政策要求的聲明（原文照放，見 notes/dnd-sources.md）
  notice: {
    text: `${TITLE} is unofficial Fan Content permitted under the Fan Content Policy. Not approved/endorsed by Wizards. Portions of the materials used are property of Wizards of the Coast. ©Wizards of the Coast LLC.`,
    zh: "「認識龍與地下城」是依 Wizards of the Coast 粉絲內容政策（Fan Content Policy）製作的非官方粉絲內容，沒有經過 Wizards 核准或背書。部分素材的權利屬於 Wizards of the Coast。",
  },
  // SRD 5.2.1 第 1 頁要求的署名（原文照放）
  license: {
    text: 'This work includes material from the System Reference Document 5.2.1 ("SRD 5.2.1") by Wizards of the Coast LLC, available at https://www.dndbeyond.com/srd. The SRD 5.2.1 is licensed under the Creative Commons Attribution 4.0 International License, available at https://creativecommons.org/licenses/by/4.0/legalcode.',
    zh: "規則的部分是小坪（AI）從英文的 SRD 5.2.1 摘要、翻成中文並改寫的，不是原文。",
  },
};
