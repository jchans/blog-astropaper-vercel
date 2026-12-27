import type { Photo } from "../types";

const PD = [
  "公有領域",
  "https://commons.wikimedia.org/wiki/Commons:Licensing/zh-hant",
] as const;
const L = {
  cc0: ["CC0", "https://creativecommons.org/publicdomain/zero/1.0/"],
  by25: ["CC BY 2.5", "https://creativecommons.org/licenses/by/2.5/"],
  bysa2: ["CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0/"],
  bysa3: ["CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/"],
} as const;
const mk = (
  p: Omit<Photo, "license" | "licenseUrl">,
  l: readonly [string, string]
): Photo => ({ ...p, license: l[0], licenseUrl: l[1] });

export const photos = {
  wangQing: mk(
    {
      file: "water-margin-wang-qing.jpg",
      w: 900,
      h: 675,
      alt: "攤開的古書，左右兩頁是木刻插圖：江上有人撐船，林間有人持刀打鬥",
      caption: "明末刻本《水滸傳》的插圖（約 1610–1640），紐約大都會博物館藏。",
      authorLabel: "作者",
      author: "佚名",
      page: "https://commons.wikimedia.org/wiki/File:The_Water_Margin-_Wang_Qing_Crossing_the_River_MET_DP-18167-001.jpg",
    },
    L.cc0
  ),
  luZhishen: mk(
    {
      file: "lu-zhishen.jpg",
      w: 645,
      h: 900,
      alt: "木刻線條畫：披著寬大僧袍、拿著禪杖的魯智深，旁邊題字",
      caption:
        "清初金聖歎評本《水滸傳》（《第五才子書》）的人物繡像：花和尚魯智深。",
      authorLabel: "作者",
      author: "佚名",
      page: "https://commons.wikimedia.org/wiki/File:%E9%AD%AF%E6%99%BA%E6%B7%B1%EF%BC%88%E7%B9%A1%E5%83%8F%E7%AC%AC%E4%BA%94%E6%89%8D%E5%AD%90%E6%9B%B8%EF%BC%89.jpg",
    },
    PD
  ),
  huashan: mk(
    {
      file: "huashan.jpg",
      w: 600,
      h: 900,
      alt: "陡峭的花崗岩峭壁聳立在雲海上",
      caption: "華山西峰（2004）。",
      author: "Ondřej Žváček",
      page: "https://commons.wikimedia.org/wiki/File:Hua_Shan.jpg",
    },
    L.by25
  ),
  wudang: mk(
    {
      file: "wudang-zixiao.jpg",
      w: 900,
      h: 597,
      alt: "積雪的廣場和石階，上方是紅牆綠瓦的道觀大殿，背後是山",
      caption: "武當山紫霄宮（2008）。",
      author: "gongfu_king（Flickr）",
      page: "https://commons.wikimedia.org/wiki/File:Wudangshan_pic_12.jpg",
    },
    L.bysa2
  ),
  stele: mk(
    {
      file: "shaolin-stele.jpg",
      w: 700,
      h: 900,
      alt: "嵌在磚牆拱門裡、玻璃罩著的黑色石碑，刻滿小字",
      caption:
        "少林寺的〈皇唐嵩岳少林寺碑〉，728 年立，記載了少林寺僧人協助唐太宗的事。",
      author: "Zcm11",
      page: "https://commons.wikimedia.org/wiki/File:The_Shaolin_Monastery_Stele.JPG",
    },
    L.bysa3
  ),
  jinyong: mk(
    {
      file: "jin-yong-2007.jpg",
      w: 560,
      h: 900,
      alt: "戴眼鏡的金庸坐在沙發上，拿著麥克風說話",
      caption: "金庸，2007 年。",
      author: "S19991002",
      page: "https://commons.wikimedia.org/wiki/File:Jin_Yong,_July_2007.jpg",
    },
    L.bysa3
  ),
} satisfies Record<string, Photo>;
