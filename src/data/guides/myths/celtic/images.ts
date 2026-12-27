import type { Photo } from "../../types";

const PD = [
  "公有領域",
  "https://commons.wikimedia.org/wiki/Commons:Licensing",
] as const;
const CC0 = [
  "CC0",
  "https://creativecommons.org/publicdomain/zero/1.0/deed.zh-hant",
] as const;
const mk = (
  p: Omit<Photo, "license" | "licenseUrl">,
  l: readonly [string, string]
): Photo => ({ ...p, license: l[0], licenseUrl: l[1] });
const C = "https://commons.wikimedia.org/wiki/File:";

export const photos = {
  gundestrup: mk(
    {
      file: "gundestrup.jpg",
      w: 900,
      h: 612,
      alt: "銀器上的浮雕：中間一個頭戴鹿角、盤腿而坐的人物，一手拿環，一手抓蛇，四周是鹿和其他動物",
      caption:
        "Gundestrup 銀鍋內側的一塊板。中間頭戴鹿角的人物常被認為是 Cernunnos，但鍋上沒有文字。銀鍋 1891 年在丹麥的泥炭沼出土，丹麥國家博物館說它在哪裡製作「仍是未定的問題」。",
      author: "丹麥國家博物館（Roberto Fortuna、Kira Ursem，2007）",
      page: C + "Gundestrupkedlen-_00054_(cropped).jpg",
      changed: "已縮圖",
    },
    PD
  ),
  leinster: mk(
    {
      file: "book-of-leinster.jpg",
      w: 406,
      h: 594,
      alt: "泛黃的羊皮紙抄本一頁，左上角有彩色的大寫字母，其餘是密密麻麻的手寫字",
      caption:
        "《倫斯特之書》第 53 頁的複製影像，原件在都柏林三一學院。這部 12 世紀的抄本收錄了《入侵之書》和最完整的《奪牛長征記》。",
      author: "Áed Ua Crimthainn 等（抄寫）",
      authorLabel: "作者",
      page: C + "Book_of_Leinster,_folio_53.jpg",
    },
    PD
  ),
  whiteBook: mk(
    {
      file: "white-book.jpg",
      w: 606,
      h: 900,
      alt: "邊緣破損的羊皮紙抄本一頁，分成兩欄，以深色墨水書寫，夾雜幾行紅字",
      caption:
        "《里德赫白書》第 61 頁正面，約 14 世紀中葉抄寫，現藏威爾斯國家圖書館。這是收錄《馬比諾吉昂》故事最早的抄本之一。",
      author: "佚名（抄寫），威爾斯國家圖書館提供影像",
      authorLabel: "作者",
      page: C + "Llyfr_Gwyn_Rhydderch_f.61.r.png",
      changed: "已縮圖並轉成 JPEG",
    },
    CC0
  ),
  cuchulainn: mk(
    {
      file: "cuchulainn-reid.jpg",
      w: 400,
      h: 590,
      alt: "穿鎧甲的戰士靠著一根高大的石柱站立，手持劍和圓盾，遠處有一群持矛的士兵",
      caption:
        "Stephen Reid 1904 年為 Eleanor Hull 的兒童讀物《The Boys' Cuchulain》畫的插圖：庫胡林的最後一戰。傳說他把自己綁在石柱上，站著死去。",
      author: "Stephen Reid",
      authorLabel: "作者",
      page: C + "Cuchulainn's_death,_illustration_by_Stephen_Reid_1904.jpg",
    },
    PD
  ),
};
