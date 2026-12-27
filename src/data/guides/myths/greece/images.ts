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

export const photos = {
  athena: mk(
    {
      file: "athena-amphora.jpg",
      w: 900,
      h: 900,
      alt: "黑繪陶瓶：中央一位戴頭盔、持盾和長矛的女神走向祭壇，兩旁各有一人",
      caption:
        "雅典的黑繪陶瓶，雅典娜走向祭壇，約前 550–540 年，大都會藝術博物館藏。",
      author: "Princeton Painter",
      authorLabel: "繪者",
      page:
        C +
        "Terracotta_neck-amphora_of_Panathenaic_shape_(jar)_MET_DP155167.jpg",
      changed: "已縮圖",
    },
    CC0
  ),
  herakles: mk(
    {
      file: "herakles-kerberos.jpg",
      w: 900,
      h: 663,
      alt: "紅繪陶瓶的局部：披著獅皮的男人彎腰伸手，前面是一隻有兩個頭的狗，脖子上繫著鍊子",
      caption:
        "海克力斯牽走冥犬（這只陶瓶上畫了兩個頭），紅繪雙耳瓶，前 530–520 年，羅浮宮藏。",
      author: "Andokides Painter（陶瓶）、Bibi Saint-Pol（攝影）",
      authorLabel: "作者",
      page: C + "Herakles_Kerberos_Louvre_F204.jpg",
      changed: "已縮圖",
    },
    PD
  ),
  persephone: mk(
    {
      file: "persephone-leighton.jpg",
      w: 679,
      h: 900,
      alt: "油畫：岩壁上一位穿橘色長袍的女人伸出雙手，下方戴帽的男人扶著一位穿淡色長袍的年輕女子往上",
      caption:
        "萊頓〈波瑟芬妮歸來〉，1891 年：荷米斯帶她從冥界回到狄蜜特身邊。這是 19 世紀的畫。",
      author: "Frederic Leighton",
      authorLabel: "繪者",
      page: C + "Frederic_Leighton_-_The_Return_of_Persephone_(1891).jpg",
      changed: "已縮圖",
    },
    PD
  ),
  sirens: mk(
    {
      file: "sirens-waterhouse.jpg",
      w: 900,
      h: 442,
      alt: "油畫：船上的人被綁在桅杆上，水手划槳，周圍飛著許多長著女人頭的大鳥",
      caption:
        "沃特豪斯〈尤利西斯與賽蓮〉，1891 年，維多利亞國家美術館藏。荷馬只說有兩位賽蓮、沒寫外形，鳥身是後來的畫法。",
      author: "John William Waterhouse",
      authorLabel: "繪者",
      page:
        C +
        "John_William_Waterhouse_-_Ulysses_and_the_Sirens_-_Google_Art_Project.jpg",
      changed: "已縮圖",
    },
    PD
  ),
};
