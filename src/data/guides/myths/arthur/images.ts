import type { Photo } from "../../types";

const PD = [
  "公有領域",
  "https://commons.wikimedia.org/wiki/Commons:Licensing",
] as const;
const BYSA4 = [
  "CC BY-SA 4.0",
  "https://creativecommons.org/licenses/by-sa/4.0/deed.zh-hant",
] as const;
const mk = (
  p: Omit<Photo, "license" | "licenseUrl">,
  l: readonly [string, string]
): Photo => ({ ...p, license: l[0], licenseUrl: l[1] });
const C = "https://commons.wikimedia.org/wiki/File:";

export const photos = {
  frescoes: mk(
    {
      file: "morgan-frescoes.jpg",
      w: 900,
      h: 654,
      alt: "中世紀彩繪插圖：戴王冠的亞瑟和一位紅衣女子站在房間裡，女子指著牆上的浮雕畫",
      caption:
        "1470 年《亞瑟之死》（La Mort du roi Arthur）法文抄本的插圖：摩根帶亞瑟看蘭斯洛在牆上畫的、他和桂妮薇兒的故事。這部 13 世紀的散文作品屬於 Vulgate 系列。",
      author: "Évrard d'Espinques",
      authorLabel: "作者",
      page:
        C +
        "Arthur_discovers_the_frescoes_painted_by_Lancelot_in_Morgan%27s_castle.png",
      changed: "已縮圖並轉成 JPEG",
    },
    PD
  ),
  table: mk(
    {
      file: "winchester-table.jpg",
      w: 900,
      h: 598,
      alt: "掛在石牆上的巨大圓桌，綠白相間的放射狀格子，上方畫著一位國王，中間是一朵玫瑰，邊緣寫滿騎士的名字",
      caption:
        "溫徹斯特大廳牆上的圓桌。官方說它是 13 世紀做的；維基百科說 1522 年為亨利八世重新上漆，上面的亞瑟畫的是年輕的亨利八世。",
      author: "Beata May（2015）",
      page: C + "The_Round_Table,_Great_Hall,_Winchester_Castle.JPG",
      changed: "已縮圖",
    },
    BYSA4
  ),
  lady: mk(
    {
      file: "pyle-lady.jpg",
      w: 782,
      h: 900,
      alt: "黑白線畫：長髮女子坐在草地上，戴著頭帶和項鍊，背後有樹和飛過的天鵝",
      caption:
        "Howard Pyle 1903 年《The Story of King Arthur and His Knights》的插圖：湖中女神。",
      author: "Howard Pyle",
      authorLabel: "作者",
      page: C + "Arthur-Pyle_The_Lady_of_ye_Lake.JPG",
      changed: "已縮圖",
    },
    PD
  ),
  bedivere: mk(
    {
      file: "beardsley-bedivere.jpg",
      w: 385,
      h: 500,
      alt: "黑白版畫：穿盔甲的騎士站在湖邊，湖中伸出一隻手握著劍，四周是花草邊框",
      caption:
        "Aubrey Beardsley 為 1893 年出版的 Malory《亞瑟之死》畫的插圖：貝德維爾把 Excalibur 丟回湖裡，湖中伸出一隻手接住。（Commons 上寫的年份 1884 不對。）",
      author: "Aubrey Beardsley",
      authorLabel: "作者",
      page: C + "Bedivere.jpg",
    },
    PD
  ),
};
