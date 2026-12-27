import type { Photo } from "../../types";

const PD = [
  "公有領域",
  "https://commons.wikimedia.org/wiki/Commons:Licensing",
] as const;
const mk = (
  p: Omit<Photo, "license" | "licenseUrl">,
  l: readonly [string, string]
): Photo => ({ ...p, license: l[0], licenseUrl: l[1] });
const C = "https://commons.wikimedia.org/wiki/File:";

export const photos = {
  fuxi: mk(
    {
      file: "fuxi-nuwa.jpg",
      w: 431,
      h: 900,
      alt: "絹畫：一男一女上身相擁，下半身是兩條互相纏繞的蛇尾，各舉著尺規，四周畫滿星點",
      caption:
        "伏羲女媧絹畫，唐代（Commons 標 8 世紀中），新疆吐魯番阿斯塔那古墓出土，新疆維吾爾自治區博物館藏。",
      author: "不詳",
      authorLabel: "作者",
      page: C + "Anonymous-Fuxi_and_N%C3%BCwa.jpg",
      changed: "已縮圖",
    },
    PD
  ),
  xiwangmu: mk(
    {
      file: "xiwangmu-qing.jpg",
      w: 353,
      h: 622,
      alt: "黑白線描：一位頭戴飾物、穿長袍的老婦人，身後露出一條帶斑紋的尾巴，旁邊寫著「西王母」",
      caption:
        "清代版《山海經》插圖裡的西王母，畫出了頭上的飾物和身後的尾巴，對應書中寫的「戴勝」「豹尾」。Commons 的檔案掃描自日本出版的書。",
      author: "不詳（清代）",
      authorLabel: "作者",
      page: C + "Shan_Hai_Jing_-_Xi_Wangmu.jpg",
    },
    PD
  ),
  yi: mk(
    {
      file: "wuliang-yi.jpg",
      w: 498,
      h: 406,
      alt: "黑白拓片：枝葉交纏的大樹上停著許多鳥，樹下有馬和人，右邊一人拉弓瞄準樹上",
      caption:
        "山東武梁祠畫像石拓片（2 世紀中）的局部：扶桑樹、羲和，和拉弓射太陽鳥的羿。拓片刊在 Chavannes 1909 年的書。",
      author: "不詳（東漢）",
      authorLabel: "作者",
      page:
        C + "Wu_liang_shrine_relief_depicting_xihe,_yi,_and_fusang_tree.jpg",
    },
    PD
  ),
  change: mk(
    {
      file: "change-met.jpg",
      w: 473,
      h: 900,
      alt: "立軸畫：一位穿淡色長袍的女子手持桂枝站著，上方有草書題詩",
      caption:
        "〈月神嫦娥〉，明代，作者不詳（畫上題詩署名唐寅），大都會藝術博物館藏。",
      author: "不詳（明代）",
      authorLabel: "作者",
      page:
        C +
        "Anonymous_-_The_Moon_Goddess_Chang_E_-_1981.4.2_-_Metropolitan_Museum_of_Art.jpg",
      changed: "已縮圖",
    },
    PD
  ),
};
