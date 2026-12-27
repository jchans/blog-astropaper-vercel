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
  sampo: mk(
    {
      file: "sampo-defence.jpg",
      w: 900,
      h: 885,
      alt: "畫中一位白髮老人站在船上舉劍，對著一個長著巨大翅膀、爪子抓住船舷的女人，船上其他人舉著槳和矛",
      caption:
        "Akseli Gallen-Kallela〈守護 Sampo〉（1896，圖爾庫美術館）。萬奈摩寧在船上舉劍，對抗化成巨鳥追來的婁希（第 43 篇）。",
      author: "Akseli Gallen-Kallela（1865–1931）",
      authorLabel: "作者",
      page: C + "Sammon_puolustus.jpg",
      changed: "已縮圖",
    },
    PD
  ),
  kullervo: mk(
    {
      file: "kullervo-cursing.jpg",
      w: 496,
      h: 900,
      alt: "赤裸上身的金髮青年站在林間，舉拳仰天，腳邊有一隻狗",
      caption:
        "Akseli Gallen-Kallela〈古勒沃的詛咒〉（1899，芬蘭國家美術館 Ateneum）。",
      author: "Akseli Gallen-Kallela（1865–1931）",
      authorLabel: "作者",
      page:
        C + "Akseli_Gallen-Kallela_-_Kullervo_Cursing_-_Google_Art_Project.jpg",
      changed: "已縮圖",
    },
    PD
  ),
};
