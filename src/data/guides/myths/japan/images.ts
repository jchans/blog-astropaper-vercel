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
  kojiki: mk(
    {
      file: "kojiki-shinpukuji.jpg",
      w: 535,
      h: 900,
      alt: "直書的毛筆漢字手稿一頁，旁邊有小字注記",
      caption:
        "《古事記》真福寺本（1371–1372 年抄寫）的一頁，1924–1925 年古典保存會的複製本。這頁寫的是國讓的段落，可以看到「大國主神」「事代主神」「建御名方神」。",
      author: "賢瑜（抄寫）、古典保存會（複製）",
      authorLabel: "作者",
      page:
        C +
        "Shinpukuji-bon_Kojiki_(%E7%9C%9F%E7%A6%8F%E5%AF%BA%E6%9C%AC%E5%8F%A4%E4%BA%8B%E8%A8%98).png",
      changed: "已縮圖",
    },
    PD
  ),
  kuniumi: mk(
    {
      file: "kuniumi-eitaku.jpg",
      w: 386,
      h: 900,
      alt: "掛軸畫：雲中站著一男一女，男神手持長矛伸向下方的海浪",
      caption:
        "小林永濯畫的伊邪那岐、伊邪那美用天沼矛攪動海水（英文標題 Izanami and Izanagi Creating the Japanese Islands），1880 年代，波士頓美術館藏。",
      author: "小林永濯",
      authorLabel: "繪者",
      page:
        C +
        "Kobayashi_Eitaku_-_Izanami_and_Izanagi_Creating_the_Japanese_Islands.jpg",
    },
    PD
  ),
  iwato: mk(
    {
      file: "iwato-toshimasa.jpg",
      w: 900,
      h: 455,
      alt: "三聯浮世繪：中央一位女神在光芒中從岩洞現身，前面一人在木桶上跳舞，兩旁圍著眾神",
      caption: "春齋年昌〈岩戶神樂之起顯〉，1889 年，維也納應用藝術博物館藏。",
      author: "春齋年昌",
      authorLabel: "繪者",
      page:
        C +
        "Origin_of_the_Cave_Door_Dance_(Amaterasu)_by_Shunsai_Toshimasa_1889.jpg",
      changed: "已縮圖",
    },
    PD
  ),
  orochi: mk(
    {
      file: "orochi-yoshitoshi.jpg",
      w: 900,
      h: 506,
      alt: "三聯浮世繪：一個披髮的男人在巨浪中揮劍，右邊是張口的大蛇",
      caption: "月岡芳年《日本略史》素戔嗚尊斬八岐大蛇，1887 年。",
      author: "月岡芳年（1839–1892）",
      authorLabel: "繪者",
      page: C + "Yoshitoshi_Nihon-ryakushi_Susanoo-no-mikoto.jpg",
      changed: "已縮圖",
    },
    PD
  ),
};
