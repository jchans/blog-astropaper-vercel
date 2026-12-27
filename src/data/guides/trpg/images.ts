import type { Photo } from "../types";

const PD = [
  "公有領域",
  "https://commons.wikimedia.org/wiki/Commons:Licensing",
] as const;
const L = {
  bysa2: ["CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0/"],
  bysa3: ["CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/"],
  bysa4: ["CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/"],
} as const;
const mk = (
  p: Omit<Photo, "license" | "licenseUrl">,
  l: readonly [string, string]
): Photo => ({ ...p, license: l[0], licenseUrl: l[1] });

export const photos = {
  dice: mk(
    {
      file: "six-dice.jpg",
      w: 900,
      h: 771,
      alt: "六顆不同顏色的骰子：四面、六面、八面、十面、十二面和二十面",
      caption: "TRPG 常用的多面骰：d4、d6、d8、d10、d12、d20。",
      author: "Diacritica",
      page: "https://commons.wikimedia.org/wiki/File:6dice(cropped).jpg",
      changed: "已縮圖",
    },
    L.bysa3
  ),
  wells: mk(
    {
      file: "wells-little-wars.jpg",
      w: 900,
      h: 534,
      alt: "黑白插畫：幾位穿西裝的男士在地板上擺滿玩具兵、房屋和城堡模型，一人蹲著操作小砲",
      caption: "H. G. Wells 和朋友在地板上玩《Little Wars》的插畫。",
      authorLabel: "作者",
      author: "Samuel Begg（1854–1919）",
      page: "https://commons.wikimedia.org/wiki/File:HG_Wells_playing_to_Little_Wars.jpg",
      changed: "已縮圖",
    },
    PD
  ),
  kriegsspiel: mk(
    {
      file: "kriegsspiel-1824.jpg",
      w: 900,
      h: 675,
      alt: "桌上攤著一張 19 世紀風格的等高線地圖，上面排著紅綠和藍色的小方塊兵棋，旁邊有幾顆骰子和量尺",
      caption: "依 1824 年 Reisswitz 規則重建的普魯士兵棋（Kriegsspiel）。",
      author: "Matthew Kirschenbaum",
      page: "https://commons.wikimedia.org/wiki/File:Kriegsspiel_1824.jpg",
      changed: "已縮圖",
    },
    L.bysa4
  ),
  genconDice: mk(
    {
      file: "gencon-dice.jpg",
      w: 900,
      h: 675,
      alt: "會場地上放著一顆巨大的灰色二十面骰和一顆八面骰，後面是一排排空著的桌椅",
      caption: "2007 年 Gen Con 會場的巨大骰子。",
      author: "8one6（Flickr）",
      page: "https://commons.wikimedia.org/wiki/File:Enormous_D20_and_D8_relax_near_empty_tables,_Gen-Con_2007.jpg",
      changed: "已縮圖",
    },
    L.bysa2
  ),
};
