// 系列年表：每年挑一到三個有代表性的系列（不含跨界聯名的 Universes Beyond）。
// 年月主要依英文維基百科的系列列表，近年依官方公告；查證紀錄見 notes/magic-sources.md。

export type MagicSet = {
  year: number;
  /** 發售年月，例如 "1993-08"；兩個來源不一致時寫 note */
  date: string;
  name: string;
  zh?: string;
  what: string;
  note?: string;
  source: string;
};

const W = (t: string) => `https://en.wikipedia.org/wiki/${t}`;
const LIST = W("List_of_Magic:_The_Gathering_sets");

export const sets: MagicSet[] = [
  {
    year: 1993,
    date: "1993-08",
    name: "Limited Edition Alpha",
    what: "第一套牌，295 張。第一刷 260 萬張很快就賣完。",
    source: W("Limited_Edition_(Magic:_The_Gathering)"),
  },
  {
    year: 1993,
    date: "1993-12",
    name: "Arabian Nights",
    what: "第一個擴充系列，取材自《一千零一夜》。",
    source: W("Arabian_Nights_(Magic:_The_Gathering)"),
  },
  {
    year: 1994,
    date: "1994-06",
    name: "Legends",
    what: "第一次出現多色牌和「傳奇」。",
    source:
      "https://blog.cardkingdom.com/this-day-in-magic-history-legends-is-released-june-10th-1994/",
  },
  {
    year: 1995,
    date: "1995-06",
    name: "Ice Age",
    what: "第一個可以單獨拿來玩的擴充系列，也推出了覆雪基本地。",
    source: W("Ice_Age_(Magic:_The_Gathering)"),
  },
  {
    year: 1996,
    date: "1996-10",
    name: "Mirage",
    what: "推出第一組「護符」（charm）：一張牌有三種效果可選。",
    source: W("Mirage_(Magic:_The_Gathering)"),
  },
  {
    year: 1997,
    date: "1997-10",
    name: "Tempest",
    what: "牌的強度明顯提高的一個系列。",
    source: W("Tempest_(Magic:_The_Gathering)"),
  },
  {
    year: 1998,
    date: "1998-10",
    name: "Urza's Saga",
    what: "推出「循環」（cycling）和 echo 兩種機制。",
    source: W("Urza's_Saga"),
  },
  {
    year: 1999,
    date: "1999-02",
    name: "Urza's Legacy",
    what: "第一個有閃卡（foil）的系列。",
    source: W("Urza's_Saga"),
  },
  {
    year: 2000,
    date: "2000-10",
    name: "Invasion",
    what: "多色的「金色牌」大量回歸。",
    note: "系列頁寫 9 月，系列列表寫 10 月。",
    source: W("Invasion_(Magic:_The_Gathering)"),
  },
  {
    year: 2001,
    date: "2001-10",
    name: "Odyssey",
    what: "以墳墓場為主題，推出「返照」（flashback）和 threshold。",
    note: "系列頁寫 9 月 21 日，系列列表寫 10 月。",
    source: W("Odyssey_(Magic:_The_Gathering)"),
  },
  {
    year: 2002,
    date: "2002-10",
    name: "Onslaught",
    what: "推出「變身」（morph）：生物可以蓋著下場，之後再翻開。",
    source: W("Onslaught_(Magic:_The_Gathering)"),
  },
  {
    year: 2003,
    date: "2003-07",
    name: "Eighth Edition",
    what: "換上新的卡框，是卡面第一次大改版。",
    source: W("Magic:_The_Gathering_core_sets,_1993%E2%80%932007"),
  },
  {
    year: 2003,
    date: "2003-10",
    name: "Mirrodin",
    what: "第一個用新卡框的擴充系列，以神器為主題。",
    source: W("Mirrodin"),
  },
  {
    year: 2004,
    date: "2004-10",
    name: "Champions of Kamigawa",
    what: "取材自日本神話。",
    source: W("Champions_of_Kamigawa"),
  },
  {
    year: 2005,
    date: "2005-10",
    name: "Ravnica: City of Guilds",
    what: "推出可以用兩種顏色之一來付的 hybrid 魔法力，以兩色一組的公會為主題。",
    source: W("Ravnica:_City_of_Guilds"),
  },
  {
    year: 2006,
    date: "2006-10",
    name: "Time Spiral",
    what: "懷舊主題，收錄很多用舊卡框重印的牌。",
    source: W("Time_Spiral"),
  },
  {
    year: 2007,
    date: "2007-10",
    name: "Lorwyn",
    what: "第一次出現鵬洛客牌。",
    source: W("Lorwyn"),
  },
  {
    year: 2008,
    date: "2008-10",
    name: "Shards of Alara",
    what: "第一個有「秘稀」（mythic rare）稀有度的系列。",
    source: W("Shards_of_Alara"),
  },
  {
    year: 2009,
    date: "2009-07",
    name: "Magic 2010",
    what: "核心系列改成每年一套、用年份命名，規則也大改。",
    source: W("Magic:_The_Gathering_core_sets,_2009%E2%80%932015"),
  },
  {
    year: 2009,
    date: "2009-10",
    name: "Zendikar",
    what: "冒險主題的新世界。",
    source: W("Zendikar"),
  },
  {
    year: 2010,
    date: "2010-10",
    name: "Scars of Mirrodin",
    what: "推出非瑞克西亞的「侵染」（infect）和「增殖」（proliferate）。",
    source: W("Scars_of_Mirrodin"),
  },
  {
    year: 2011,
    date: "2011-09",
    name: "Innistrad",
    what: "哥德恐怖主題，推出正反兩面都有內容、可以翻面的雙面牌。",
    source: W("Innistrad"),
  },
  {
    year: 2012,
    date: "2012-10",
    name: "Return to Ravnica",
    what: "重返公會都市拉尼卡。",
    source: W("Return_to_Ravnica"),
  },
  {
    year: 2013,
    date: "2013-09",
    name: "Theros",
    what: "希臘神話主題。",
    source: W("Theros"),
  },
  {
    year: 2014,
    date: "2014-07",
    name: "Magic 2015",
    what: "卡框第二次大改，換上現在的樣子。",
    source: W("Magic:_The_Gathering_core_sets,_2009%E2%80%932015"),
  },
  {
    year: 2014,
    date: "2014-09",
    name: "Khans of Tarkir",
    what: "三色一組的氏族；「變身」回歸。",
    source: W("Khans_of_Tarkir"),
  },
  {
    year: 2015,
    date: "2015-10",
    name: "Battle for Zendikar",
    what: "回到贊迪卡對抗巨大的奧札奇（Eldrazi）。",
    source: W("Battle_for_Zendikar"),
  },
  {
    year: 2016,
    date: "2016-09",
    name: "Kaladesh",
    what: "發明家和以太科技的世界，推出「載具」。",
    source: W("Kaladesh"),
  },
  {
    year: 2017,
    date: "2017-04",
    name: "Amonkhet",
    what: "古埃及主題。",
    source: W("Amonkhet"),
  },
  {
    year: 2017,
    date: "2017-09",
    name: "Ixalan",
    what: "探險主題的新世界。",
    source: W("Ixalan"),
  },
  {
    year: 2018,
    date: "2018-04",
    name: "Dominaria",
    what: "回到最早的世界多明納里亞，推出「傳紀」（Saga）結界。",
    source: W("Dominaria"),
  },
  {
    year: 2019,
    date: "2019-05",
    name: "War of the Spark",
    what: "火花之戰，一個系列就有 36 張不同的鵬洛客。",
    source: W("War_of_the_Spark"),
  },
  {
    year: 2019,
    date: "2019-10",
    name: "Throne of Eldraine",
    what: "童話和亞瑟王傳說的世界。",
    source: W("Throne_of_Eldraine"),
  },
  {
    year: 2020,
    date: "2020-09",
    name: "Zendikar Rising",
    what: "推出「模式雙面牌」：一面是咒語、一面是地。",
    source: W("Zendikar_Rising"),
  },
  {
    year: 2021,
    date: "2021-04",
    name: "Strixhaven: School of Mages",
    what: "魔法學院主題的全新世界。",
    source: W("Strixhaven:_School_of_Mages"),
  },
  {
    year: 2022,
    date: "2022-09",
    name: "Dominaria United",
    zh: "多明納里亞：眾志成城",
    what: "重返多明納里亞。從這個系列起不再出繁體中文版實體卡。",
    source:
      "https://magic.wizards.com/en/news/announcements/changes-to-magic-product-languages",
  },
  {
    year: 2022,
    date: "2022-11",
    name: "The Brothers' War",
    what: "講克撒（Urza）和米斯拉兄弟之戰。",
    source:
      "https://magic.wizards.com/en/news/announcements/first-look-brothers-war-2022-09-29",
  },
  {
    year: 2023,
    date: "2023-04",
    name: "March of the Machine",
    what: "非瑞克西亞入侵多重宇宙；推出新的牌類別「戰役」（battle）。",
    source:
      "https://magic.wizards.com/en/news/mtg-arena/mtg-arena-release-notes-march-of-the-machine",
  },
  {
    year: 2023,
    date: "2023-09",
    name: "Wilds of Eldraine",
    what: "重返童話世界 Eldraine。",
    source:
      "https://magic.wizards.com/en/news/announcements/on-september-8-be-ready-for-wilds-of-eldraine",
  },
  {
    year: 2024,
    date: "2024-02",
    name: "Murders at Karlov Manor",
    what: "拉尼卡的偵探推理故事；第一個用「Play Booster」補充包的系列。",
    source:
      "https://wpn.wizards.com/en/news/introducing-play-boosters-the-best-of-two-worlds-combined",
  },
  {
    year: 2024,
    date: "2024-08",
    name: "Bloomburrow",
    what: "動物主題的世界。",
    source: W("Bloomburrow"),
  },
  {
    year: 2024,
    date: "2024-11",
    name: "Foundations",
    what: "給新手入門的基礎系列，官方說至少留在標準賽到 2029 年。",
    source:
      "https://magic.wizards.com/en/news/announcements/announcing-magic-the-gathering-foundations",
  },
  {
    year: 2025,
    date: "2025-02",
    name: "Aetherdrift",
    what: "橫跨三個世界的競速。",
    source:
      "https://magic.wizards.com/en/news/announcements/the-foundations-of-magics-next-era",
  },
  {
    year: 2025,
    date: "2025-04",
    name: "Tarkir: Dragonstorm",
    what: "重返龍和氏族的世界韃契（Tarkir）。",
    source:
      "https://magic.wizards.com/en/news/announcements/where-and-how-to-play-tarkir-dragonstorm",
  },
  {
    year: 2025,
    date: "2025-08",
    name: "Edge of Eternities",
    what: "科幻風格，探索多重宇宙的邊緣。",
    source: W("Edge_of_Eternities"),
  },
  {
    year: 2026,
    date: "2026-01",
    name: "Lorwyn Eclipsed",
    what: "重返 Lorwyn。",
    source:
      "https://magic.wizards.com/en/news/announcements/everything-announced-for-magic-the-gathering-in-2026",
  },
  {
    year: 2026,
    date: "2026-04",
    name: "Secrets of Strixhaven",
    what: "重返魔法學院。",
    source:
      "https://magic.wizards.com/en/news/feature/collecting-secrets-of-strixhaven",
  },
  {
    year: 2026,
    date: "2026-10",
    name: "Reality Fracture",
    what: "官方說是傑斯（Jace）這條故事線的完結篇。",
    source:
      "https://magic.wizards.com/en/news/feature/collecting-reality-fracture",
  },
];

export const SETS_LIST = LIST;
