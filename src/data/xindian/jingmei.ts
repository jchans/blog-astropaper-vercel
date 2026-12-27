// 景美站的資料。內容由小坪（AI）整理，每則附來源；核對紀錄在 web-lab 的 notes。
import type { Station } from "./types";

const SRC = {
  wikiStation: {
    label: "維基百科：景美站 (臺北市)",
    url: "https://zh.wikipedia.org/zh-tw/景美站_(臺北市)",
  },
  jaWiki: {
    label: "日文維基百科：景美駅 (台北市)",
    url: "https://ja.wikipedia.org/wiki/景美駅_(台北市)",
  },
  wikiLine: {
    label: "維基百科：新店線 (台鐵)",
    url: "https://zh.wikipedia.org/zh-tw/新店線_(台鐵)",
  },
  wenshan984: {
    label: "文山社區大學：萬新鐵路文史",
    url: "https://wenshan.org.tw/wss/index.php/文史/item/984-2013-10-31-10-35-12",
  },
  wenshanBridge: {
    label: "文山社區大學：北新橋與鳴遠橋",
    url: "https://wenshan.org.tw/wss/index.php/地理/item/1081-2013-10-29-14-45-37",
  },
  wenshanName: {
    label: "文山社區大學：景美地名由來",
    url: "https://wenshan.org.tw/wss/index.php/文史/item/2105",
  },
  sinicaGis: {
    label: "中研院 GIS 專題中心：景美地名",
    url: "https://gis.rchss.sinica.edu.tw/mapdap/archives/6777/",
  },
  ialgo: {
    label: "農業部農田水利署瑠公管理處：歷史沿革",
    url: "https://www.ialgo.nat.gov.tw/about/Articles?a=10853",
  },
  peopo: {
    label: "PeoPo 公民新聞（2019）：景美木梘",
    url: "https://www.peopo.org/news/433849",
  },
  tcmbTemple: {
    label: "國家文化記憶庫：景美集應廟",
    url: "https://tcmb.culture.tw/zh-tw/detail?indexCode=BOCH_CountryCulture_11&id=19850819000024",
  },
  nhrm: {
    label: "國家人權博物館：參觀資訊",
    url: "https://accessibility.moc.gov.tw/NHRMNEW/cp.aspx?n=4780",
  },
};

export const station: Station = {
  slug: "jingmei",
  name: "景美",
  tagline: "梘尾的木梘，和變成公路橋的鐵橋",
  lead: [
    "景美在日治時期寫作「景尾」，更早叫「<strong>梘尾</strong>」：瑠公圳用木造的水槽（木梘）跨過景美溪，這裡就在木梘的尾端。舊景美站在羅斯福路六段一帶，站前兩側是儲煤場；火車過了車站就要跨過景美溪，那座鐵橋在停駛後改建成了公路橋「北新橋」。",
  ],
  checkedAt: "2026-12-27",
  pin: { lat: 24.9914, lng: 121.5408 },
  railLine: [
    [25.0, 121.5399],
    [24.9951, 121.5412],
    [24.9914, 121.5408],
    [24.98795, 121.53975],
    [24.98292, 121.54134],
  ],
  railNote:
    "依文山社大，舊線沿今天的羅斯福路六段，在北新橋的位置跨過景美溪；這裡用舊站和橋的大約位置連線畫出來。",
  layers: [
    {
      id: "liugong_1957",
      city: "taipei",
      name: "瑠公水利委員會灌溉區域圖",
      year: "1957",
    },
    {
      id: "liugong_1939",
      city: "taipei",
      name: "瑠公水利組合區域圖",
      year: "1939",
    },
    {
      id: "Taipei_10K_1966",
      city: "taipei",
      name: "臺北市市郊地形圖",
      year: "1966",
    },
  ],
  places: [
    {
      id: "old-jingmei",
      name: "舊景美（景尾）站（大約位置）",
      lat: 24.9914,
      lng: 121.5408,
      coordNote:
        "研究子代理判讀：文山社大、維基百科新店線車站表和景美站條目都寫在羅斯福路六段、車前路口；取 OpenStreetMap 上車前路（只有約 83 公尺長）的中心點。",
      kind: "rail",
      label: { text: "舊景美站", side: "right" },
      summary: "1921 年設的景尾驛，木造平房站房；月台和股道數各來源不同。",
      sources: [SRC.wenshan984, SRC.wikiStation],
    },
    {
      id: "beixin-bridge",
      name: "北新橋（舊鐵橋位置）",
      lat: 24.98795,
      lng: 121.53975,
      coordNote: "OpenStreetMap 上「北新橋」的位置。",
      kind: "rail",
      summary: "原本只給火車走的鐵橋，1965 年停駛後改建成公路橋。",
      sources: [SRC.wenshanBridge],
    },
    {
      id: "temple",
      name: "景美集應廟",
      lat: 24.99169,
      lng: 121.54183,
      coordNote: "內政部臺灣宗教文化地圖的座標（研究子代理查得）。",
      kind: "visit",
      summary: "主祀保儀尊王（尪公），1867 年遷到現址，直轄市定古蹟。",
      visit:
        "景美街 37 號。沒有查到官方公告的開放時間，各網站寫的不同，去之前請先確認。",
      mrt: "景美站",
      sources: [SRC.tcmbTemple],
    },
    {
      id: "nhrm",
      name: "白色恐怖景美紀念園區",
      lat: 24.987296,
      lng: 121.532328,
      coordNote: "OpenStreetMap（Nominatim）查詢的位置。",
      kind: "visit",
      summary:
        "國家人權博物館的園區之一。名字有「景美」，但其實在溪對岸的新店。",
      visit:
        "新北市新店區復興路 131 號。週二到週日 09:00–17:00，週一休館（依國家人權博物館網站）。",
      mrt: "大坪林站 1 號出口，步行約 10 分鐘（依館方網站）",
      sources: [SRC.nhrm],
    },
    {
      id: "mrt-jingmei",
      name: "捷運景美站",
      lat: 24.99266,
      lng: 121.54062,
      coordNote: "維基百科座標。",
      kind: "mrt",
      label: { text: "捷運景美站", side: "left" },
      summary: "羅斯福路六段 393 號，1999 年啟用。舊站大約在它南方。",
      sources: [SRC.wikiStation],
    },
  ],
  sections: [
    {
      id: "name",
      title: "梘尾、景尾、景美",
      summary: "木梘的尾端叫梘尾，後來改寫成景尾，1950 年再改成景美。",
      body: [
        "瑠公圳用大型的木造水槽（木梘）跨過霧裡薛溪，也就是今天的景美溪。景美在木梘的尾端，所以叫「梘尾」（文山社大）。",
        "日治時期因為「梘」字少見，改寫成同音的「景尾」，中研院 GIS 中心介紹的臺灣堡圖上就同時標著「景尾」和「梘頭」。1950 年設鎮時嫌「尾」字不好聽，改成「景美」（文山社大）。台語到今天還是唸「景尾」。",
      ],
      sources: [SRC.wenshanName, SRC.sinicaGis],
    },
    {
      id: "station",
      title: "站前的儲煤場",
      summary: "木造站房，台車從深坑、石碇運煤過來。",
      body: [
        "景尾驛在 1921 年隨公館到新店段通車設站。文山社大說：木造平房，月台兩列、六組鐵軌，站前兩側是儲煤場（維基百科的車站資料則寫 1 座側式月台、2 股道，見「說法不一」），台車沿景文街往深坑、石碇方向運煤。車站拆除後，原址拓寬成羅斯福路六段；附近的「車前路」，路名就是「車站前」的意思（維基百科）。",
        "戰後站名改成「景美」，維基百科景美站條目只寫「戰後」，新店線條目寫 1950 年。",
      ],
      sources: [SRC.wenshan984, SRC.wikiStation, SRC.wikiLine],
    },
    {
      id: "bridge",
      title: "鐵橋變成北新橋",
      summary: "只給火車走的鐵橋，停駛後改建成公路橋。",
      photo: {
        file: "jm-beixin-bridge.jpg",
        alt: "跨越河面的水泥公路橋，河岸有自行車道和綠地，背景是大樓",
        caption: "北新橋，2015 年攝。原本是新店線的鐵道橋。",
        author: "Ianbu",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        sourceUrl:
          "https://commons.wikimedia.org/wiki/File:%E5%8C%97%E6%96%B0%E6%A9%8B.JPG",
      },
      body: [
        "新店線在景美站南邊跨過景美溪。這座鐵橋只給火車走，行人和車輛走旁邊的景美橋。1965 年停駛後，鐵橋改建成公路橋「北新橋」，同年 10 月完工，往南接鳴遠橋到新店的北新路（文山社大）。",
      ],
      sources: [SRC.wenshanBridge],
    },
    {
      id: "canal",
      title: "霧裡薛圳和瑠公圳",
      summary: "比瑠公圳更早的霧裡薛圳，和跨溪的木梘。",
      photo: {
        file: "jm-jingmei-bridge.jpg",
        alt: "白色拱形的橋跨過河面，橋上有車道，背景是樓房",
        caption: "景美橋，2011 年攝。",
        author: "Ianbu",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        sourceUrl:
          "https://commons.wikimedia.org/wiki/File:%E6%99%AF%E7%BE%8E%E6%A9%8B_2.JPG",
      },
      body: [
        "瑠公管理處的資料說：霧裡薛圳 1724 年開工、1735 年完工通水，比瑠公圳還早；「霧裡薛」是平埔族語。1767 年，郭錫瑠的兒子郭元芬「築木梘導水跨景美溪」。1907 年兩條圳合併成「瑠公水利組合」。",
        "PeoPo 公民新聞 2019 年報導，木梘的舊址在景美街靠近溪岸的地方，景美河濱公園裡有木梘模型和解說牌。把地圖切換到 1939 年的瑠公水利組合圖、放大到景美一帶，可以看到當年的鐵路和「けいび」（景尾）站。",
      ],
      sources: [SRC.ialgo, SRC.peopo],
    },
    {
      id: "temple",
      title: "景美集應廟",
      summary: "1867 年遷到現址的尪公廟，直轄市定古蹟。",
      photo: {
        file: "jm-temple.jpg",
        alt: "傳統閩南式廟宇的正面，紅色屋頂和燕尾，兩旁是高樓",
        caption: "景美集應廟，2025 年攝。",
        author: "阿道",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        sourceUrl:
          "https://commons.wikimedia.org/wiki/File:Jingmei_Jiying_Temple-01.2025-01-18.jpg",
      },
      body: [
        "景美街 37 號的集應廟，主祀保儀尊王（尪公）。1860 年高姓族人在竹圍內（今景美國小南側）建廟，1867 年遷到現址。1985 年指定為古蹟，現在是直轄市定古蹟（國家文化記憶庫）。",
      ],
      sources: [SRC.tcmbTemple],
    },
  ],
  disputes: [
    "開業、廢止日期：1921 年 3 月 24 日或 25 日開業；1965 年 3 月 24 日或 25 日廢止。",
    "站場規模：文山社大寫月台兩列、六組鐵軌；維基百科景美站條目的車站資料寫 1 座側式月台、2 股道。",
    "改名「景美站」的年份：「戰後」或 1950 年。",
    "木梘的建造年份：瑠公管理處寫 1767 年，其他來源有 1761、1762 年。",
    "集應廟：文山區公所寫「國家級古蹟」，和文化部的「直轄市定古蹟」不一致；開放時間沒有官方來源。",
    "景美河濱公園的木梘模型：只有 2019 年的公民新聞報導，現況沒有查證。",
  ],
};
