// 大坪林樣本頁的資料。內容由小坪（AI）整理，每則附來源；查證日期見 checkedAt。
export const checkedAt = "2026-12-27";

export type Source = { label: string; url: string };
export type Place = {
  id: string;
  name: string;
  lat: number;
  lng: number;
  /** 座標從哪裡來、準不準 */
  coordNote: string;
  kind: "rail" | "visit" | "mrt" | "story";
  /** 地圖上常駐的名稱標籤，和它放在點的哪一邊 */
  label?: { text: string; side: "left" | "right" };
  summary: string;
  visit?: string;
  mrt?: string;
  sources: Source[];
};

export const SRC = {
  wikiXindianLine: {
    label: "維基百科：新店線 (台鐵)",
    url: "https://zh.wikipedia.org/zh-tw/新店線_(台鐵)",
  },
  wenshan: {
    label: "文山社區大學：萬新鐵路文史",
    url: "https://wenshan.org.tw/wss/index.php/文史/item/984-2013-10-31-10-35-12",
  },
  wikiQizhang: {
    label: "維基百科：七張站",
    url: "https://zh.wikipedia.org/zh-tw/七張站",
  },
  wikiDapinglinStn: {
    label: "維基百科：大坪林站",
    url: "https://zh.wikipedia.org/zh-tw/大坪林站",
  },
  wxrailway: {
    label: "萬新鐵路資料庫（個人整理）：大坪林",
    url: "https://sites.google.com/view/wxrailway/車站目錄/大坪林",
  },
  wikiLiugong: {
    label: "維基百科：瑠公圳",
    url: "https://zh.wikipedia.org/zh-tw/瑠公圳",
  },
  wikiDapinglinCanal: {
    label: "維基百科：大坪林圳",
    url: "https://zh.wikipedia.org/zh-tw/大坪林圳",
  },
  peopo: {
    label: "PeoPo 公民新聞：石腔正名",
    url: "https://www.peopo.org/news/348589",
  },
  wikiSixin: {
    label: "維基百科：十四張斯馨祠",
    url: "https://zh.wikipedia.org/zh-tw/十四張斯馨祠",
  },
  cnaSixin: {
    label: "中央社（2020-12-03）",
    url: "https://www.cna.com.tw/news/ahel/202012030287.aspx",
  },
  cnaLiu2023: {
    label: "中央社（2023-11-27）",
    url: "https://www.cna.com.tw/news/acul/202311270335.aspx",
  },
  cnaLiu2024: {
    label: "中央社（2024-04-26）",
    url: "https://www.cna.com.tw/news/acul/202404260209.aspx",
  },
  ntpcCulture: {
    label: "新北市政府文化局：十四張歷史建築園區",
    url: "https://www.culture.ntpc.gov.tw/xmdoc/cont?xsmsid=0G316700998307298959&sid=0P118580120384057968",
  },
  ntpcTravel: {
    label: "新北旅客：十四張歷史建築園區",
    url: "https://newtaipei.travel/zh-tw/attractions/detail/403712",
  },
  wikiYulon: {
    label: "維基百科：裕隆汽車",
    url: "https://zh.wikipedia.org/zh-tw/裕隆汽車",
  },
  udnYulon: {
    label: "聯合報 udn 時光",
    url: "https://time.udn.com/udntime/story/122835/9670881",
  },
  gvmYulon: {
    label: "遠見雜誌《未來城市》",
    url: "https://city.gvm.com.tw/article/106284",
  },
  wikiYulonCity: {
    label: "維基百科：裕隆城",
    url: "https://zh.wikipedia.org/zh-tw/裕隆城",
  },
  wikiTemple: {
    label: "維基百科：大坪林顯應祖師廟",
    url: "https://zh.wikipedia.org/zh-tw/大坪林顯應祖師廟",
  },
  wikiDapinglinArea: {
    label: "維基百科：大坪林 (新北市)",
    url: "https://zh.wikipedia.org/zh-tw/大坪林_(新北市)",
  },
  ltnTemple: {
    label: "自由時報",
    url: "https://news.ltn.com.tw/news/life/breakingnews/5431064",
  },
  wikiShisizhang: {
    label: "維基百科：十四張站",
    url: "https://zh.wikipedia.org/zh-tw/十四張站",
  },
  ltn2025: {
    label: "自由時報（2025-02-25）：放軍遶境登錄無形文化資產",
    url: "https://news.ltn.com.tw/news/NewTaipei/paper/1693551",
  },
  yulonGroup: {
    label: "裕隆集團：大事記",
    url: "https://www.yulon-group.com/tw/story",
  },
  cnaYulon: {
    label: "中央社（2023-08-02）",
    url: "https://www.cna.com.tw/news/afe/202308020362.aspx",
  },
  osmNominatim: {
    label: "OpenStreetMap（Nominatim 查詢）",
    url: "https://www.openstreetmap.org/",
  },
} satisfies Record<string, Source>;

/** 舊新店線經過這一帶的大概走向：沿今天的北新路（依維基百科），以捷運站位置連線示意 */
export const railLine: [number, number][] = [
  [24.98292, 121.54134], // 捷運大坪林站（維基百科座標）
  [24.975073, 121.543296], // 捷運七張站（維基百科座標）
  [24.967842, 121.541429], // 捷運新店區公所站（維基百科座標）
  [24.96206, 121.53954], // 光明街與北新路一帶（OpenStreetMap 街道座標）
];

export const places: Place[] = [
  {
    id: "old-dapinglin",
    name: "舊大坪林站（大約位置）",
    lat: 24.9762,
    lng: 121.5429,
    coordNote:
      "依維基百科「七張站」與「大坪林站」條目的描述，放在捷運七張站北邊一點；不是精確位置。",
    kind: "rail",
    label: { text: "舊大坪林站", side: "right" },
    summary:
      "舊新店線的大坪林站。維基百科說它在今天捷運七張站一帶，北新路和永新街口附近；萬新鐵路資料庫則寫在新店郵局附近。",
    sources: [SRC.wikiQizhang, SRC.wikiDapinglinStn, SRC.wxrailway],
  },
  {
    id: "old-xindian",
    name: "舊新店站（大約位置）",
    lat: 24.96206,
    lng: 121.53954,
    coordNote:
      "維基百科內文說站址在今天光明街 47、49 號（車站表寫 45 號）；座標用 OpenStreetMap 上光明街的位置，是大約位置。",
    kind: "rail",
    summary: "舊新店線的終點站，站址在今天的光明街 45 到 49 號一帶。",
    sources: [SRC.wikiXindianLine],
  },
  {
    id: "shisizhang-park",
    name: "十四張歷史建築園區（劉氏古厝群、斯馨祠新址）",
    lat: 24.97932,
    lng: 121.52819,
    coordNote:
      "OpenStreetMap 上「十四張歷史公園」的位置。斯馨祠新址的地址（央北二路 206 巷 2 號）就在園區（206 巷 6 號）旁邊，所以放在同一個點。",
    kind: "visit",
    summary:
      "劉氏家廟（啟文堂）、劉氏利記公厝、大坪林劉氏文記堂三棟歷史建築，因為環狀線機廠和區段徵收拆下來，構件編號保存，在這裡重新組回去，2024 年 4 月 27 日開園。隔壁是斯馨祠的新址（2021 年取得門牌），是否已經完工安座還沒查到。",
    visit:
      "每天 09:00–17:00；每月第一個週一休園（遇國定假日照常開放、隔天休），除夕到初四和政府公告停班的天然災害日不開放。地址：央北二路 206 巷 6 號。",
    mrt: "環狀線十四張站",
    sources: [
      SRC.cnaLiu2023,
      SRC.cnaLiu2024,
      SRC.ntpcCulture,
      SRC.ntpcTravel,
      SRC.wikiSixin,
    ],
  },
  {
    id: "stone-tunnel",
    name: "瑠公圳引水石硿（開天宮下方）",
    lat: 24.95209,
    lng: 121.53895,
    coordNote:
      "OpenStreetMap 上新店開天宮（新店路 65 號）的位置；石硿在廟的下方。",
    kind: "visit",
    summary:
      "大坪林圳在 1760 年鑿通的引水石洞，2002 年指定為直轄市定古蹟。地方文史團體主張應該正名為「大坪林圳引水石腔」。",
    visit: "維基百科寫目前因為崩壞暫停開放，可以到開天宮一帶看外觀。",
    mrt: "松山新店線新店站",
    sources: [SRC.wikiLiugong, SRC.wikiDapinglinCanal, SRC.peopo],
  },
  {
    id: "yulon-city",
    name: "裕隆城（舊裕隆新店廠）",
    lat: 24.97811,
    lng: 121.54678,
    coordNote:
      "OpenStreetMap 上「Yes!Life 裕隆城」（中興路三段 70 號）的位置。",
    kind: "visit",
    summary:
      "裕隆汽車 1953 年在大坪林設廠，1960 年推出「青鳥」小轎車，裕隆集團稱它是台灣第一次自製房車。工廠後來集中到苗栗三義；中興路北側的部分原址在 2023 年 9 月開幕成為裕隆城商場，原本規劃的住宅 2019 年暫停開發。",
    visit: "購物中心，營業時間依官方公告。",
    mrt: "松山新店線大坪林站 5 號出口步行約 9 分鐘，或七張站 1 號出口約 10 分鐘（依遠見雜誌）",
    sources: [
      SRC.yulonGroup,
      SRC.cnaYulon,
      SRC.udnYulon,
      SRC.gvmYulon,
      SRC.wikiYulonCity,
    ],
  },
  {
    id: "temple",
    name: "寶斗厝顯應祖師廟（依街名推估）",
    lat: 24.98673,
    lng: 121.54171,
    coordNote:
      "維基百科寫地址是寶慶街 32 巷 5 弄 5 號；OpenStreetMap 查不到門牌，只放在寶慶街上，可能有一兩百公尺的誤差。",
    kind: "story",
    summary:
      "大坪林五庄的信仰中心之一，現在的廟 1981 年落成。1929 年開始的放軍遶境，現在每年農曆三月廿三日舉行，2025 年登錄為新北市無形文化資產。",
    mrt: "松山新店線、環狀線大坪林站",
    sources: [SRC.wikiTemple, SRC.ltnTemple, SRC.ltn2025],
  },
  {
    id: "mrt-dapinglin",
    name: "捷運大坪林站",
    lat: 24.98292,
    lng: 121.54134,
    coordNote: "維基百科座標。",
    kind: "mrt",
    label: { text: "捷運大坪林站", side: "left" },
    summary:
      "松山新店線和環狀線的轉乘站。站名取自地名，施工時暫名「江陵里」；位置比較接近舊鐵路的二十張站，不是舊的大坪林站。",
    sources: [SRC.wikiDapinglinStn],
  },
  {
    id: "mrt-qizhang",
    name: "捷運七張站",
    lat: 24.975073,
    lng: 121.543296,
    coordNote: "維基百科座標。",
    kind: "mrt",
    summary:
      "松山新店線，小碧潭支線從這裡分出。維基百科說這裡是舊大坪林站的原址。",
    sources: [SRC.wikiQizhang],
  },
  {
    id: "mrt-shisizhang",
    name: "捷運十四張站",
    lat: 24.98448,
    lng: 121.52795,
    coordNote: "OpenStreetMap 上捷運十四張站的位置。",
    kind: "mrt",
    summary: "環狀線和安坑輕軌，在民權路和溪園路口。",
    sources: [SRC.wikiShisizhang],
  },
];

/** 中研院百年歷史地圖圖層（CC BY-NC，中央研究院人社中心 GIS 專題中心） */
export const historicLayers = [
  {
    id: "liugong_1957",
    city: "taipei",
    name: "瑠公水利委員會灌溉區域圖",
    year: "1957",
  },
  {
    id: "Dapinglin_1962",
    city: "newtaipei",
    name: "大坪林圳灌溉區域圖",
    year: "1962",
  },
  {
    id: "Dapinglin_1960s",
    city: "newtaipei",
    name: "大坪林圳灌溉系統圖",
    year: "1960 年代",
  },
] as const;
