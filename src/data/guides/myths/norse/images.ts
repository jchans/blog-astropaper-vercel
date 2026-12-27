import type { Photo } from "../../types";

const PD = [
  "公有領域",
  "https://commons.wikimedia.org/wiki/Commons:Licensing",
] as const;
const CC0 = [
  "CC0",
  "https://creativecommons.org/publicdomain/zero/1.0/",
] as const;
const mk = (
  p: Omit<Photo, "license" | "licenseUrl">,
  l: readonly [string, string]
): Photo => ({ ...p, license: l[0], licenseUrl: l[1] });
const C = "https://commons.wikimedia.org/wiki/File:";
const SAM = "冰島 18 世紀手稿 SÁM 66 的插圖";

export const photos = {
  codex: mk(
    {
      file: "codex-regius.jpg",
      w: 800,
      h: 525,
      alt: "攤開的古老羊皮紙手稿，兩頁都寫滿深褐色的字",
      caption: "《詩體埃達》的主要抄本 Codex Regius（約 1270 年）。",
      author: "不詳（13 世紀）",
      authorLabel: "作者",
      page: C + "Codex_Regius_of_Eddaic_Poems.jpg",
    },
    PD
  ),
  yggdrasil: mk(
    {
      file: "yggdrasil-collingwood.jpg",
      w: 633,
      h: 900,
      alt: "黑白木刻風格的插圖：大樹的枝葉間有四頭鹿、老鷹和松鼠，樹根有蛇纏繞，中央是書名框",
      caption:
        "世界樹，1908 年 Olive Bray 英譯《埃達》的扉頁插圖。樹上有四頭鹿、老鷹和松鼠，樹根下有蛇。",
      author: "W. G. Collingwood（1854–1932）",
      authorLabel: "繪者",
      page: C + "The_Tree_of_Yggdrasil.jpg",
      changed: "已縮圖",
    },
    PD
  ),
  fenrir: mk(
    {
      file: "fenrir-tyr.jpg",
      w: 727,
      h: 900,
      alt: "手繪彩色插圖：一匹狼咬住一個戴王冠男人的右手，旁邊另一人拿著長矛",
      caption: `芬里爾咬斷提爾的手，${SAM}（1765–1766 年）。`,
      author: "Jakob Sigurðsson",
      authorLabel: "繪者",
      page: C + "S%C3%81M_66,_78v,_Fenrir_and_T%C3%BDr.jpg",
      changed: "已縮圖",
    },
    PD
  ),
  hymir: mk(
    {
      file: "thor-hymir.jpg",
      w: 729,
      h: 900,
      alt: "手繪彩色插圖：小船上一人高舉錘子，釣線下面是一條張口的大蛇，船尾另一人趴著",
      caption: `索爾和巨人希米爾出海釣世界巨蛇，${SAM}。`,
      author: "Jakob Sigurðsson",
      authorLabel: "繪者",
      page: C + "Thor_and_Hymir.jpg",
      changed: "已縮圖",
    },
    PD
  ),
  baldr: mk(
    {
      file: "baldr-death.jpg",
      w: 720,
      h: 900,
      alt: "手繪彩色插圖：一個人拿著樹枝刺向另一人，旁邊有人在引導他的手",
      caption: `盲眼的霍德爾殺死巴德爾，${SAM}（1765–1766 年）。`,
      author: "Jakob Sigurðsson",
      authorLabel: "繪者",
      page: C + "S%C3%81M_66,_75v,_death_of_Baldr.jpg",
      changed: "已縮圖",
    },
    PD
  ),
  altuna: mk(
    {
      file: "altuna-stone.jpg",
      w: 352,
      h: 900,
      alt: "灰色石柱上用紅色描出的線刻：上方一個人拿著錘子，下方一條蛇咬著魚鉤",
      caption: "瑞典 Altuna 盧恩石（11 世紀）上的索爾釣巨蛇。",
      author: "Gunnar Creutz",
      page: C + "U1161_Altunastenen_Tors_fiskaf%C3%A4nge_2.jpg",
      changed: "已縮圖",
    },
    CC0
  ),
};
