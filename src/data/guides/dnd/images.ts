export type Photo = {
  file: string;
  w: number;
  h: number;
  alt: string;
  caption: string;
  author: string;
  license: string;
  licenseUrl: string;
  page: string;
  /** 有修改（裁切）時寫怎麼改的 */
  changed?: string;
};

const BYSA4 = [
  "CC BY-SA 4.0",
  "https://creativecommons.org/licenses/by-sa/4.0/",
] as const;
const BYSA3 = [
  "CC BY-SA 3.0",
  "https://creativecommons.org/licenses/by-sa/3.0/",
] as const;
const BYSA2 = [
  "CC BY-SA 2.0",
  "https://creativecommons.org/licenses/by-sa/2.0/",
] as const;
const BY2 = [
  "CC BY 2.0",
  "https://creativecommons.org/licenses/by/2.0/",
] as const;
const mk = (
  p: Omit<Photo, "license" | "licenseUrl">,
  l: readonly [string, string]
): Photo => ({ ...p, license: l[0], licenseUrl: l[1] });

export const photos = {
  table: mk(
    {
      file: "game-table.jpg",
      w: 900,
      h: 600,
      alt: "桌上擺著石牆模型拼成的地城、小人偶、很多顆骰子、角色卡和規則書",
      caption: "2003 年一場進行中的 D&D：地城模型、人偶、骰子和角色卡。",
      author: "Philip Mitchell",
      page: "https://commons.wikimedia.org/wiki/File:D%26D_Game_1.jpg",
    },
    BYSA3
  ),
  dice: mk(
    {
      file: "dice-set.jpg",
      w: 855,
      h: 687,
      alt: "一排七顆紫色骰子，從左到右是 d20、d12、十位數的 d10、d10、d8、d6、d4",
      caption: "常見的七顆一組骰子：d20、d12、十位數骰、d10、d8、d6、d4。",
      author: "Turn2538",
      page: "https://commons.wikimedia.org/wiki/File:Dungeons_%26_Dragons_Dice.jpg",
    },
    BYSA4
  ),
  sheet: mk(
    {
      file: "character-sheet.jpg",
      w: 900,
      h: 598,
      alt: "填了數字的角色卡上散著幾顆骰子和一支自動鉛筆",
      caption: "角色卡和骰子。這張是第三版時期的角色卡。",
      author: "James Jones（Flickr）",
      page: "https://commons.wikimedia.org/wiki/File:Dice_and_Character_Sheet_(3419936702).jpg",
    },
    BY2
  ),
  gencon: mk(
    {
      file: "gencon-d20.jpg",
      w: 900,
      h: 675,
      alt: "會場地上放著一顆半人高的灰色二十面骰模型，後面是一排排空桌",
      caption:
        "2007 年 Gen Con 會場的巨大 d20 模型。Gen Con 是美國的大型遊戲展，D&D 的兩位作者就是在這裡認識的。",
      author: "8one6（Flickr）",
      page: "https://commons.wikimedia.org/wiki/File:Enormous_D20_and_D8_relax_near_empty_tables,_Gen-Con_2007.jpg",
    },
    BYSA2
  ),
  notebook: mk(
    {
      file: "dm-notebook.jpg",
      w: 611,
      h: 900,
      alt: "方格紙上手畫的地城地圖，旁邊密密麻麻寫著每層的怪物和寶物",
      caption:
        "1981 年一位城主手畫的地城：一層一層的房間，旁邊寫著怪物和寶物。",
      author: "Steve Jurvetson",
      page: "https://commons.wikimedia.org/wiki/File:AD%26D_Dungeon_Masters_notebook.jpg",
      changed: "只裁出右半邊的筆記頁",
    },
    BY2
  ),
  gygax: mk(
    {
      file: "gygax-1999.jpg",
      w: 605,
      h: 900,
      alt: "戴眼鏡、留白鬍子的 Gary Gygax 笑著，身上的 T 恤印著第三版的「3E」標誌",
      caption:
        "Gary Gygax，1999 年在義大利的遊戲聚會。T 恤印著隔年上市的第三版宣傳。",
      author: "Moroboshi",
      page: "https://commons.wikimedia.org/wiki/File:Gary_Gyax_-_ModCon_1999_-_1.jpg",
    },
    BYSA3
  ),
  arneson: mk(
    {
      file: "arneson-2008.jpg",
      w: 594,
      h: 900,
      alt: "白髮白鬍子、穿西裝的 Dave Arneson 站在講台後說話",
      caption: "Dave Arneson，2008 年。",
      author: "Carlos A Smith（Flickr）",
      page: "https://commons.wikimedia.org/wiki/File:Dave_Arneson_2008.jpg",
      changed: "裁掉左邊入鏡的人",
    },
    BYSA2
  ),
} satisfies Record<string, Photo>;
