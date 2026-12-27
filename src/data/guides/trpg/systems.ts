// 系統類別頁的資料。題材、規則重點、有沒有主持人只標有來源支持的；沒有來源的重點欄留空。
import type { Source } from "../types";
import { ew, jw } from "./sources";
import { S } from "./sources";

export type Genre =
  "fantasy" | "scifi" | "horror" | "hero" | "generic" | "other";
export type Focus = "investigation" | "narrative";
export type Sys = {
  name: string;
  zh?: string;
  year: string;
  by: string;
  genres: Genre[];
  focus?: Focus;
  gmless?: boolean;
  line: string;
  src: Source;
};

export const genreLabel: Record<Genre, string> = {
  fantasy: "奇幻",
  scifi: "科幻",
  horror: "恐怖",
  hero: "超級英雄",
  generic: "通用（不限題材）",
  other: "其他",
};
export const focusLabel: Record<Focus, string> = {
  investigation: "調查",
  narrative: "敘事",
};

export const systems: Sys[] = [
  {
    name: "Dungeons & Dragons",
    zh: "龍與地下城",
    year: "1974",
    by: "TSR（現在是 Wizards of the Coast）",
    genres: ["fantasy"],
    line: "通常被視為第一款市售的角色扮演遊戲。這個網站另有專頁。",
    src: ew("Dungeons_%26_Dragons", "Dungeons & Dragons"),
  },
  {
    name: "Traveller",
    year: "1977",
    by: "Game Designers' Workshop",
    genres: ["scifi"],
    line: "早期的科幻 TRPG，主設計是 Marc Miller。",
    src: ew("Traveller_(role-playing_game)"),
  },
  {
    name: "RuneQuest",
    year: "1978",
    by: "Chaosium",
    genres: ["fantasy"],
    line: "用百分骰判定技能，舞台是 Greg Stafford 創作的 Glorantha。",
    src: ew("RuneQuest"),
  },
  {
    name: "Call of Cthulhu",
    zh: "克蘇魯的呼喚",
    year: "1981",
    by: "Chaosium",
    genres: ["horror"],
    focus: "investigation",
    line: "玩家扮演調查員，追查超自然的謎團；角色的理智值（SAN）會逐漸流失。",
    src: ew("Call_of_Cthulhu_(role-playing_game)"),
  },
  {
    name: "Champions",
    year: "1981",
    by: "Hero Games",
    genres: ["hero"],
    line: "超級英雄遊戲，用點數購買的方式建立角色。",
    src: ew("Champions_(role-playing_game)"),
  },
  {
    name: "GURPS",
    year: "1986",
    by: "Steve Jackson Games",
    genres: ["generic"],
    line: "全名 Generic Universal Role Playing System，用同一套規則玩各種題材。",
    src: ew("GURPS"),
  },
  {
    name: "Cyberpunk",
    year: "1988",
    by: "R. Talsorian Games",
    genres: ["scifi"],
    line: "Mike Pondsmith 設計的賽博龐克遊戲，1990 年出了第二版《Cyberpunk 2020》。",
    src: ew("Cyberpunk_(role-playing_game)"),
  },
  {
    name: "Shadowrun",
    year: "1989",
    by: "FASA（現在是 Catalyst Game Labs）",
    genres: ["scifi", "fantasy"],
    line: "賽博龐克加上奇幻的「科學奇幻」遊戲。",
    src: ew("Shadowrun"),
  },
  {
    name: "ソード・ワールドRPG",
    year: "1989",
    by: "富士見書房（グループSNE 製作）",
    genres: ["fantasy"],
    line: "グループSNE 製作的奇幻 TRPG，1989 年出文庫版，2018 年出了《2.5》。",
    src: jw("ソード・ワールドRPG"),
  },
  {
    name: "Vampire: The Masquerade",
    year: "1991",
    by: "White Wolf",
    genres: ["horror"],
    line: "玩家扮演吸血鬼，是第一款用「Storyteller System」的遊戲。",
    src: ew("Vampire:_The_Masquerade"),
  },
  {
    name: "Mutants & Masterminds",
    year: "2002",
    by: "Green Ronin",
    genres: ["hero"],
    line: "超級英雄遊戲，規則是 d20 System 的變體。",
    src: ew("Mutants_%26_Masterminds", "Mutants & Masterminds"),
  },
  {
    name: "Fate",
    year: "2003（Fate Core 2013）",
    by: "Evil Hat Productions",
    genres: ["generic"],
    line: "用「aspect」（一句自由描述的特徵）描述角色和場景。",
    src: ew("Fate_(role-playing_game_system)"),
  },
  {
    name: "Savage Worlds",
    year: "2003 或 2006（說法不一）",
    by: "Pinnacle Entertainment Group",
    genres: ["generic"],
    line: "通用規則，同一頁維基百科有 2003 和 2006 兩個年份。",
    src: ew("Savage_Worlds"),
  },
  {
    name: "GUMSHOE",
    year: "2007",
    by: "Pelgrane Press",
    genres: ["horror"],
    focus: "investigation",
    line: "Robin Laws 設計的調查遊戲規則，重點是解讀找到的線索，不是找不找得到。2008 年的《Trail of Cthulhu》也用它。",
    src: ew("GUMSHOE_System"),
  },
  {
    name: "Pathfinder",
    year: "2009",
    by: "Paizo",
    genres: ["fantasy"],
    line: "以 D&D 3.5 版開放的規則改寫，2019 年出了第二版。",
    src: ew("Pathfinder_Roleplaying_Game"),
  },
  {
    name: "Fiasco",
    year: "2009",
    by: "Bully Pulpit Games",
    genres: ["other"],
    gmless: true,
    line: "3–5 人玩、沒有主持人的遊戲。",
    src: ew("Fiasco_(role-playing_game)"),
  },
  {
    name: "Apocalypse World",
    year: "2010",
    by: "Lumpley Games（Vincent Baker、Meguey Baker）",
    genres: ["other"],
    focus: "narrative",
    line: "末日後的世界，只有隱約的設定，由玩家在建角時補完。之後一大批「Powered by the Apocalypse」遊戲都源自它。",
    src: ew("Apocalypse_World"),
  },
  {
    name: "Microscope",
    year: "2011",
    by: "Lame Mage Productions（Ben Robbins）",
    genres: ["generic"],
    gmless: true,
    line: "沒有主持人、不用準備，大家一起建構一段很長的歷史。",
    src: ew("Microscope_(role-playing_game)"),
  },
  {
    name: "Dungeon World",
    year: "2012",
    by: "Sage LaTorra、Adam Koebel",
    genres: ["fantasy"],
    focus: "narrative",
    line: "用 Apocalypse World 框架做的奇幻遊戲。",
    src: ew("Dungeon_World"),
  },
  {
    name: "The Quiet Year",
    year: "2013",
    by: "Avery Alder（Buried Without Ceremony）",
    genres: ["other"],
    gmless: true,
    line: "一邊玩一邊畫地圖，沒有主持人。",
    src: ew("The_Quiet_Year"),
  },
  {
    name: "インセイン",
    zh: "Insane",
    year: "2013",
    by: "新紀元社（冒険企画局）",
    genres: ["horror"],
    line: "書名是「多題材恐怖 RPG」，日本的恐怖 TRPG。",
    src: S.insane,
  },
  {
    name: "Blades in the Dark",
    year: "2017",
    by: "Evil Hat Productions（John Harper 設計）",
    genres: ["fantasy"],
    focus: "narrative",
    line: "重敘事的奇幻 TRPG，玩家扮演一群犯罪集團成員，2015 年在 Kickstarter 募到 179,280 美元。之後的「Forged in the Dark」遊戲源自它。",
    src: ew("Blades_in_the_Dark"),
  },
  {
    name: "Masks: A New Generation",
    year: "2017",
    by: "Magpie Games",
    genres: ["hero"],
    focus: "narrative",
    line: "青少年超級英雄，用 Apocalypse World 的框架。",
    src: ew("Masks:_A_New_Generation"),
  },
  {
    name: "Mothership",
    year: "2018",
    by: "Tuesday Knight Games",
    genres: ["scifi", "horror"],
    line: "科幻恐怖遊戲。",
    src: ew("Mothership_(role-playing_game)"),
  },
  {
    name: "Lancer",
    year: "2019",
    by: "Massif Press",
    genres: ["scifi"],
    line: "扮演機甲駕駛員的科幻遊戲。",
    src: ew("Lancer_(role-playing_game)"),
  },
];
