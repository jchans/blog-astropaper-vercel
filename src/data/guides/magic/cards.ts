import type { CardImage } from "./types";

// 經典牌。版本、畫家、網址來自 Scryfall（2026-12-27 查），「為什麼重要」的依據見各張的 sources。
// 圖片清單：notes/magic-images.md

const sf = (set: string, no: string, slug: string) =>
  `https://scryfall.com/card/${set}/${no}/${slug}`;
const alpha = (
  file: string,
  name: string,
  no: string,
  artist: string,
  zh?: string
): CardImage => ({
  name,
  zh,
  file: `${file}.jpg`,
  set: "Limited Edition Alpha",
  year: 1993,
  artist,
  url: sf("lea", no, file.replace(/-lea$/, "")),
});

export const serraAngelDom: CardImage = {
  name: "Serra Angel",
  zh: "撒拉天使",
  file: "serra-angel-dom.jpg",
  set: "Dominaria",
  year: 2018,
  artist: "Donato Giancola",
  url: sf("dom", "33", "serra-angel"),
};

export type ClassicCard = {
  card: CardImage;
  /** 一句話：這是什麼牌 */
  what: string;
  /** 為什麼重要 */
  why: string;
  sources: { label: string; url: string }[];
  group: "第一版（1993）" | "後來的名牌" | "鵬洛客";
};

const wiki = (t: string) => ({
  label: `維基百科：${t.replace(/_/g, " ")}`,
  url: `https://en.wikipedia.org/wiki/${t}`,
});
const bnr = {
  label: "官方禁限表",
  url: "https://magic.wizards.com/en/banned-restricted-list",
};
const oracle = (card: CardImage) => ({
  label: `Scryfall：${card.name}`,
  url: card.url,
});

const lotus = alpha("black-lotus", "Black Lotus", "232", "Christopher Rush");
const recall = alpha(
  "ancestral-recall",
  "Ancestral Recall",
  "47",
  "Mark Poole"
);
const bolt = alpha(
  "lightning-bolt",
  "Lightning Bolt",
  "161",
  "Christopher Rush",
  "閃電擊"
);
const counter = alpha(
  "counterspell",
  "Counterspell",
  "54",
  "Mark Poole",
  "反擊咒語"
);
const elves = alpha(
  "llanowar-elves",
  "Llanowar Elves",
  "210",
  "Anson Maddocks",
  "羅堰妖精"
);
const serra = alpha(
  "serra-angel-lea",
  "Serra Angel",
  "39",
  "Douglas Shuler",
  "撒拉天使"
);
const shivan = alpha(
  "shivan-dragon",
  "Shivan Dragon",
  "174",
  "Melissa A. Benson",
  "西瓦巨龍"
);
const wrath = alpha("wrath-of-god", "Wrath of God", "45", "Quinton Hoover");
const ritual = alpha(
  "dark-ritual",
  "Dark Ritual",
  "98",
  "Sandra Everingham",
  "黑暗祭禮"
);
const sol = alpha("sol-ring", "Sol Ring", "269", "Mark Tedin", "陽光戒");
const swords = alpha(
  "swords-to-plowshares",
  "Swords to Plowshares",
  "40",
  "Jeff A. Menges",
  "化劍為犁"
);
const birds = alpha(
  "birds-of-paradise",
  "Birds of Paradise",
  "186",
  "Mark Poole",
  "天堂鳥"
);

export const classicCards: ClassicCard[] = [
  {
    card: lotus,
    group: "第一版（1993）",
    what: "0 費的神器，犧牲它就能加三點同一種顏色的魔法力。",
    why: "最有名的「Power Nine」（九張最強的早期牌）之一：第一回合就能多出三點資源。現在薪傳賽和指揮官賽禁用，特選賽限一張；也是最值錢的收藏卡之一。",
    sources: [
      wiki("Black_Lotus_(Magic:_The_Gathering)"),
      wiki("Power_Nine"),
      bnr,
    ],
  },
  {
    card: recall,
    group: "第一版（1993）",
    what: "一點藍色魔法力的瞬間，讓一位玩家抽三張牌。",
    why: "同樣是 Power Nine。只花一點魔法力，用一張牌換來三張牌。現在薪傳賽禁用，特選賽限一張。",
    sources: [wiki("Power_Nine"), bnr],
  },
  {
    card: sol,
    group: "第一版（1993）",
    what: "1 費的神器，每回合可以加兩點無色魔法力。",
    why: "一回合多兩點魔法力，等於讓你提早兩回合。薪傳賽禁用、特選賽限一張，但指揮官賽可以用。",
    sources: [bnr, oracle(sol)],
  },
  {
    card: bolt,
    group: "第一版（1993）",
    what: "一點紅色魔法力的瞬間，對任何目標造成 3 點傷害。",
    why: "紅色「直接傷害」最基本的樣子：只要一點魔法力、隨時能用，可以打生物也可以直接打玩家。",
    sources: [oracle(bolt)],
  },
  {
    card: counter,
    group: "第一版（1993）",
    what: "兩點藍色魔法力的瞬間，反擊一個咒語，讓它沒有效果。",
    why: "藍色的招牌能力就是「不讓你做」。官方的色彩設計文章說，反擊咒語幾乎只出現在藍色。",
    sources: [
      oracle(counter),
      {
        label: "Mark Rosewater：Mechanical Color Pie 2021",
        url: "https://magic.wizards.com/en/news/making-magic/mechanical-color-pie-2021",
      },
    ],
  },
  {
    card: elves,
    group: "第一版（1993）",
    what: "一點綠色魔法力的 1/1 妖精，橫置可以加一點綠色魔法力。",
    why: "綠色「加速產生魔法力」的原型：第一回合下它，第二回合就有三點魔法力可用。2018 年在 Dominaria 系列又重印。",
    sources: [oracle(elves)],
  },
  {
    card: birds,
    group: "第一版（1993）",
    what: "一點綠色魔法力的 0/1 飛行鳥，橫置可以加任何一種顏色的魔法力。",
    why: "跟羅堰妖精一樣能加速，還能補齊缺的顏色，所以常出現在多色牌組裡。",
    sources: [oracle(birds)],
  },
  {
    card: serra,
    group: "第一版（1993）",
    what: "五點魔法力（其中兩點白色）的 4/4 天使，有飛行和警戒。",
    why: "第一版就有的天使，白色最具代表的生物之一，後來多次重印。「怎麼玩」那一頁用的就是它 2018 年的版本。",
    sources: [oracle(serra)],
  },
  {
    card: shivan,
    group: "第一版（1993）",
    what: "六點魔法力的 5/5 飛龍，每多花一點紅色魔法力，攻擊力加 1。",
    why: "早期「大型飛龍」的代表：費用高，但會飛、還能花紅色魔法力加攻擊力。",
    sources: [oracle(shivan)],
  },
  {
    card: swords,
    group: "第一版（1993）",
    what: "一點白色魔法力的瞬間，放逐一個生物，它的操控者回復等同其力量的生命。",
    why: "便宜又徹底的除掉一個生物：放逐比消滅更難救回來。代價是讓對手回一些血，很符合白色的味道。",
    sources: [oracle(swords)],
  },
  {
    card: wrath,
    group: "第一版（1993）",
    what: "四點魔法力的巫術，消滅所有生物，而且不能再生。",
    why: "「清場」的原型：不管誰的生物，一次全部清掉。白色控制型牌組常靠這類牌翻盤。",
    sources: [oracle(wrath)],
  },
  {
    card: ritual,
    group: "第一版（1993）",
    what: "一點黑色魔法力的瞬間，加三點黑色魔法力。",
    why: "一次性的爆發加速，用一張牌換來兩點額外的魔法力；黑色常常用「付出代價換力量」的方式設計。",
    sources: [oracle(ritual)],
  },
  {
    card: {
      name: "Tarmogoyf",
      zh: "塔莫耶夫",
      file: "tarmogoyf.jpg",
      set: "Future Sight",
      year: 2007,
      artist: "Justin Murray",
      url: sf("fut", "153", "tarmogoyf"),
    },
    group: "後來的名牌",
    what: "兩點魔法力的綠色生物，力量和防禦力隨所有墳墓場裡牌的類別數量變大。",
    why: "便宜卻常常比四、五費的生物還大。官方文章說，單單一張牌影響它能用的每一個賽制，這種情況非常罕見，Tarmogoyf 就是其中之一。",
    sources: [
      {
        label: "官方：The Card That Changed the World（2017）",
        url: "https://magic.wizards.com/en/news/feature/card-changed-world-2017-03-02",
      },
    ],
  },
  {
    card: {
      name: "Thoughtseize",
      zh: "攫取思緒",
      file: "thoughtseize.jpg",
      set: "Lorwyn",
      year: 2007,
      artist: "Aleksi Briclot",
      url: sf("lrw", "145", "thoughtseize"),
    },
    group: "後來的名牌",
    what: "一點黑色魔法力的巫術，看對手的手牌，挑一張非地的牌丟掉，自己失去 2 點生命。",
    why: "讓你在遊戲一開始就看到對手的計畫並拆掉關鍵的一張。2007 年在 Lorwyn 系列首次推出，2013 年在 Theros 系列重印。",
    sources: [
      {
        label: "Scryfall：Thoughtseize",
        url: sf("lrw", "145", "thoughtseize"),
      },
    ],
  },
  {
    card: {
      name: "Jace Beleren",
      zh: "傑斯貝連",
      file: "jace-beleren.jpg",
      set: "Lorwyn",
      year: 2007,
      artist: "Aleksi Briclot",
      url: sf("lrw", "71", "jace-beleren"),
    },
    group: "鵬洛客",
    what: "第一批鵬洛客牌之一，能力是讓每位玩家各抽一張、讓一位玩家抽一張，或讓一位玩家把牌庫頂 20 張放進墳墓場。",
    why: "2007 年的 Lorwyn 是第一個有鵬洛客牌的系列。故事主角之一傑斯的第一張牌就是它。",
    sources: [
      {
        label: "Mark Rosewater：Which Came First?（2022）",
        url: "https://magic.wizards.com/en/news/making-magic/which-came-first-2022-03-14",
      },
    ],
  },
  {
    card: {
      name: "Jace, the Mind Sculptor",
      file: "jace-the-mind-sculptor.jpg",
      set: "Worldwake",
      year: 2010,
      artist: "Jason Chan",
      url: sf("wwk", "31", "jace-the-mind-sculptor"),
    },
    group: "鵬洛客",
    what: "四點魔法力的傑斯，每回合可以選四種能力之一，包括整理牌庫頂和把生物彈回手上。",
    why: "2011 年在標準賽被禁。官方的說明提到，同年新加坡大獎賽第二天，88% 的牌組都放了多張這張牌。",
    sources: [
      {
        label: "官方：Standard Bannings Explained（2011）",
        url: "https://magic.wizards.com/en/news/feature/standard-bannings-explained-2011-06-20-0",
      },
    ],
  },
  {
    card: {
      name: "Oko, Thief of Crowns",
      zh: "竊冠甌柯",
      file: "oko-thief-of-crowns.jpg",
      set: "Throne of Eldraine",
      year: 2019,
      artist: "Yongjae Choi",
      url: sf("eld", "197", "oko-thief-of-crowns"),
    },
    group: "鵬洛客",
    what: "三點魔法力的鵬洛客，能把任何神器或生物變成 3/3 的麋鹿。",
    why: "2019 年 11 月在標準賽被禁，官方說它的強度「高到對當時的環境不健康」。2021 年又在薪傳賽被禁，現在近代、薪傳、先驅賽都不能用。",
    sources: [
      {
        label: "官方：2019-11-18 禁限公告",
        url: "https://magic.wizards.com/en/news/announcements/november-18-2019-banned-and-restricted-announcement",
      },
      {
        label: "官方：2021-02-15 禁限公告",
        url: "https://magic.wizards.com/en/news/announcements/february-15-2021-banned-and-restricted-announcement",
      },
      bnr,
    ],
  },
];
