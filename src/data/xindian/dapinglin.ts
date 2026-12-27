// 大坪林站的資料。內容由小坪（AI）整理，每則附來源；核對紀錄在 web-lab 的 notes。
import type { HistoricLayer, Place, Source, Station } from "./types";

export const checkedAt = "2026-12-27";

export type { Place, Source };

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
export const historicLayers: HistoricLayer[] = [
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
];

export const station: Station = {
  slug: "dapinglin",
  name: "大坪林",
  tagline: "消失的大坪林站",
  lead: [
    "舊新店線上有一站叫「大坪林」，今天新店也有捷運大坪林站，但兩個「大坪林站」不在同一個地方。維基百科說，舊的大坪林站在今天捷運<strong>七張站</strong>一帶；今天的捷運大坪林站，反而比較靠近舊鐵路上的二十張站。有一個資料來源甚至說，「大坪林站」在鐵路還在的時候就搬過一次。",
  ],
  checkedAt,
  places,
  railLine,
  railNote:
    "維基百科說萬隆到新店這段後來拓寬成今天的北新路，這裡用捷運站的位置連線畫出來。",
  layers: historicLayers,
  pin: { lat: 24.9762, lng: 121.5429 },
  sections: [
    {
      id: "area",
      photo: {
        file: "dpl-liu-temple.jpg",
        alt: "十四張劉氏家廟啟文堂的前廊，有彩繪龍柱和一對石獅",
        caption:
          "十四張劉氏家廟（啟文堂），2026 年攝。十四張是大坪林五庄之一，這座家廟已遷到十四張歷史建築園區。",
        author: "丘崈",
        license: "CC0 1.0",
        licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
        sourceUrl:
          "https://commons.wikimedia.org/wiki/File:%E5%8D%81%E5%9B%9B%E5%BC%B5%E5%8A%89%E6%B0%8F%E5%AE%B6%E5%BB%9F%E5%95%9F%E6%96%87%E5%A0%82.jpg",
      },
      title: "大坪林是一大片地，不是一個點",
      summary: "清代的「大坪林五庄」：七張、十二張、十四張、二十張、寶斗厝。",
      body: [
        "「大坪林」原本指新店溪東岸、景美溪以南的一大片平地。清代開墾後，這裡形成「大坪林五庄」：七張、十二張、十四張、二十張、寶斗厝。今天的七張站、十四張站，名字就是從這些庄頭來的。",
        "以下是小坪的推測，來源沒有這樣寫：因為大坪林是一整個區域的名字，鐵路和捷運在這片地上的不同位置設站，都可以叫它「大坪林站」。",
      ],
      sources: [
        SRC.wikiDapinglinArea,
        SRC.wikiTemple,
        SRC.wikiQizhang,
        SRC.wikiDapinglinStn,
      ],
    },
    {
      id: "moved",
      photo: {
        file: "dpl-mrt.jpg",
        alt: "捷運大坪林站的地下大廳，指標寫著往環狀線和中興路三段 5 號出口",
        caption:
          "今天的捷運大坪林站大廳，2024 年攝。這個大坪林站比較靠近舊鐵路的二十張站。",
        author: "Terry850324",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
        sourceUrl:
          "https://commons.wikimedia.org/wiki/File:Dapinglin_Station_20240812.jpg",
      },
      title: "大坪林站搬過家？",
      summary: "維基百科和萬新鐵路資料庫對「公學校站」的說法不一樣。",
      body: [
        "這一段舊鐵路由北往南有二十張、大坪公學校前、大坪林、七張幾站，都是簡易的招呼站或簡易站。關於大坪林站，兩個來源的說法不一樣：",
        "<ul><li><strong>維基百科</strong>把兩站分開列：「大坪公學校前」1936 年 11 月設站（1941 年才改成這個名字），在北新路三段大豐路口，1945 年 10 月廢止；「大坪林」在北新路二段永新街口，沒有寫設站和廢站的日期。</li><li><strong>萬新鐵路資料庫</strong>（個人整理的網站）寫：1936 年設「公學校站」，1945 年和大坪林站合併，<strong>公學校站改稱大坪林站</strong>。照這個說法，戰後叫「大坪林站」的月台，可能就是原本的公學校站；它也提到附近的大豐國小原名大坪林公學校。</li></ul>",
        "如果萬新鐵路資料庫說得對，大坪林站在鐵路時代就換過一次位置，捷運大坪林站是第二次「搬家」。不過這只有一個來源，而且和維基百科不同，這裡先不當定論。地圖上的「舊大坪林站」是照維基百科放的。",
      ],
      sources: [SRC.wikiXindianLine, SRC.wxrailway],
    },
    {
      id: "canal",
      photo: {
        file: "dpl-stone-tunnel.jpg",
        alt: "在岩石裡鑿出的引水隧道內部，深處有一座鐵架",
        caption: "瑠公圳引水石硿內部，2019 年攝。",
        author: "林高志",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        sourceUrl:
          "https://commons.wikimedia.org/wiki/File:%E7%91%A0%E5%85%AC%E5%9C%B3%E5%BC%95%E6%B0%B4%E7%9F%B3%E7%A1%BF112948.jpg",
      },
      title: "水圳：大坪林圳和瑠公圳",
      summary: "1760 年鑿通的引水石洞，讓大坪林變成良田。",
      body: [
        "在鐵路之前，讓大坪林變成良田的是水圳。1739 年，郭錫瑠在青潭溪口一帶開圳；1753 年，大坪林五庄的墾首蕭妙興等人另組「金合興」接手。工程最難的一段是在山壁鑿出引水的石洞（石硿），1760 年鑿通，1762 年開始通水。",
        "金合興的水道灌溉大坪林，就是「大坪林圳」；郭家另外修的幹線才是「瑠公圳」。兩條圳早期共用水源，後來管理組織又合併，所以常被混在一起。今天新店路開天宮下方的石洞，古蹟名稱是「瑠公圳引水石硿」，但地方文史團體主張應該叫「大坪林圳引水石腔」。",
        "地圖預設疊的是 1957 年的〈瑠公水利委員會灌溉區域圖〉，可以切換成 1960 年代的大坪林圳圖，看當時水圳和農田的範圍。",
      ],
      sources: [SRC.wikiLiugong, SRC.wikiDapinglinCanal, SRC.peopo],
    },
    {
      id: "village",
      photo: {
        file: "dpl-sixin-old.jpg",
        alt: "紅磚砌成的小型土地祠，石雕屋頂上覆著紅布，匾額寫著斯馨祠",
        caption: "十四張斯馨祠舊廟，2021 年攝（遷建前）。",
        author: "氏子",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        sourceUrl:
          "https://commons.wikimedia.org/wiki/File:%E5%8D%81%E5%9B%9B%E5%BC%B5%E6%96%AF%E9%A6%A8%E7%A5%A0%EF%BC%88%E8%88%8A%E5%BB%9F%EF%BC%89.jpg",
      },
      title: "聚落：一間土地祠和五個庄頭",
      summary: "1779 年的斯馨祠，和 1929 年開始的放軍遶境。",
      body: [
        "十四張的斯馨祠是 1779 年開墾大坪林的居民建的土地祠，七張、十二張、二十張、寶斗厝的土地祠都是從這裡分香出去的。舊祠在十四張的「店仔街」，因為環狀線機廠的工程拆除。新址在十四張歷史建築園區隔壁（央北二路 206 巷 2 號），2020 年 3 月動土，2021 年取得門牌；是否已經完工安座，還沒查到可靠的來源。",
        "五庄另一個信仰中心是寶斗厝的顯應祖師廟。1929 年（昭和 4 年），寶斗厝的居民苦於瘟疫和蟲害，祖師指示舉行「放軍」遶境；自由時報寫第二年其他四庄也一起加入。戰後改成每年農曆三月廿三日和迎媽祖合併遶境，2025 年以「大坪林聯合放軍遶境」登錄為新北市的民俗類無形文化資產。",
      ],
      sources: [
        SRC.wikiSixin,
        SRC.cnaSixin,
        SRC.wikiTemple,
        SRC.ltnTemple,
        SRC.ltn2025,
      ],
    },
    {
      id: "yulon",
      photo: {
        file: "dpl-bluebird.jpg",
        alt: "淺藍色的老式四門轎車，車頭插著兩面國旗",
        caption:
          "1964 年出廠的裕隆青鳥 704，2024 年在古董車聚展出（裝扮成復古計程車）。已裁切掉上方的人物。",
        author: "JackTsai96272",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        sourceUrl:
          "https://commons.wikimedia.org/wiki/File:Yue_Loong_YLN-704_Front,_Nov_2024.jpg",
      },
      title: "工廠：裕隆在大坪林",
      summary: "1953 年設廠、1960 年推出青鳥，原址的一部分成了裕隆城。",
      body: [
        "戰後，大坪林從農田變成工業區。裕隆汽車 1953 年在這裡設廠，1960 年推出「青鳥」小轎車，裕隆集團的大事記稱它是台灣第一次自製房車（青鳥是和日產技術合作生產的）。工廠周圍陸續長出住宅和商家；1990 年開闢中興路，把廠區切成兩半。",
        "1981 年苗栗三義廠開始生產，新店廠的產能逐漸降低，1995 年工廠和辦公室集中到三義。中興路北側的部分原址在 2023 年 9 月開幕成為裕隆城商場，原本規劃的住宅 2019 年暫停開發；中興路南側是裕隆集團總部。",
      ],
      sources: [
        SRC.yulonGroup,
        SRC.cnaYulon,
        SRC.wikiYulon,
        SRC.udnYulon,
        SRC.gvmYulon,
        SRC.wikiYulonCity,
      ],
    },
  ],
  disputes: [
    "舊新店線的站數：有 11、12、17 站等說法。差別在算的是哪個時期，以及有沒有算進後來廢掉的小站；「14 站」的說法找不到出處。",
    "新店段的通車日（3 月 23 日或 25 日）、停駛日（1965 年 3 月 24 日或 4 月 24 日），維基百科同一個條目裡就有兩種寫法。",
    "「大坪公學校前」站：維基百科寫 1945 年廢止，萬新鐵路資料庫寫 1945 年併入大坪林站。",
    "舊大坪林站的確切位置：維基百科寫在北新路和永新街口到七張站之間，萬新鐵路資料庫寫在新店郵局附近。",
    "青鳥開始生產的年份：裕隆集團寫 1960 年，也有車迷網站寫 1961 年（只看到摘要）。",
    "大坪林圳的完工年：多數來源寫 1760 年鑿通、1762 年通水，也有寫 1772 年的。",
    "斯馨祠新址是否已經完工安座：維基百科寫「2026 年進行入火安座」，看不出是已經完成還是預定，也沒有第二個來源。",
    "大坪林一帶現在還看得到哪幾段瑠公圳或大坪林圳的明渠，沒有找到最近的官方資料，要到現場確認。",
  ],
};
