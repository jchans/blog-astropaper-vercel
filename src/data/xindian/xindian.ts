// 新店站（碧潭）的資料。內容由小坪（AI）整理，每則附來源；核對紀錄在 web-lab 的 notes。
import type { Station } from "./types";

const SRC = {
  wikiLine: {
    label: "維基百科：新店線 (台鐵)",
    url: "https://zh.wikipedia.org/zh-tw/新店線_(台鐵)",
  },
  jaWiki: {
    label: "日文維基百科：新店線 (台湾鉄路管理局)",
    url: "https://ja.wikipedia.org/wiki/新店線_(台湾鉄路管理局)",
  },
  wenshan984: {
    label: "文山社區大學：萬新鐵路文史",
    url: "https://wenshan.org.tw/wss/index.php/文史/item/984-2013-10-31-10-35-12",
  },
  wenshan2058: {
    label: "文山社區大學：萬新鐵路",
    url: "https://wenshan.org.tw/wss/index.php/文史/item/2058-萬新鐵路",
  },
  dorts: {
    label: "新北市捷運局：工頭誌",
    url: "https://www.dorts.ntpc.gov.tw/documentary/articleInfo/VKgmOlr42nxA?page=24",
  },
  housefun: {
    label: "好房網：張哲生專欄",
    url: "https://news.housefun.com.tw/jasonz/article/621239370557",
  },
  wikiXindianStn: {
    label: "維基百科：新店站 (新北市)",
    url: "https://zh.wikipedia.org/zh-tw/新店站_(新北市)",
  },
  ascdc: {
    label: "中研院數位文化中心：臺灣八景",
    url: "https://ascdc.digitalarchives.tw/subject_1999.html",
  },
  tcmbBitan: {
    label: "國家文化記憶庫：碧潭",
    url: "https://tcmb.culture.tw/zh-tw/detail?id=612807&indexCode=Culture_Place",
  },
  tcmbBridge: {
    label: "國家文化記憶庫：碧潭吊橋",
    url: "https://tcmb.culture.tw/zh-tw/detail?indexCode=Culture_Place&id=607894",
  },
  wikiBridge: {
    label: "維基百科：碧潭吊橋",
    url: "https://zh.wikipedia.org/zh-tw/碧潭吊橋",
  },
  udn: {
    label: "聯合報 udn 時光",
    url: "https://time.udn.com/udntime/story/122835/6324997",
  },
  ntpcFerry: {
    label: "新北市民政局：新店渡",
    url: "https://www.ca.ntpc.gov.tw/home.jsp?id=b9cc1a9bf4ecaca5",
  },
  wikiFerry: {
    label: "維基百科：新店渡",
    url: "https://zh.wikipedia.org/zh-tw/新店渡",
  },
  ntpcTravel: {
    label: "新北旅客：碧潭風景區",
    url: "https://newtaipei.travel/zh-tw/attractions/detail/109613",
  },
};

export const station: Station = {
  slug: "xindian",
  name: "新店",
  tagline: "坐到終點遊碧潭",
  lead: [
    "新店線的終點新店站，站址在今天的<strong>光明街</strong>一帶，日式木造站房，距萬華 10.4 公里。軌道一路延伸到碧潭的堤防邊，也就是今天捷運新店站旁的新店路。假日常有遊客坐火車來碧潭，或轉乘台車往烏來。",
  ],
  checkedAt: "2026-12-27",
  pin: { lat: 24.96206, lng: 121.53954 },
  railLine: [
    [24.975073, 121.543296],
    [24.967842, 121.541429],
    [24.96206, 121.53954],
    [24.95797, 121.53771],
  ],
  railNote:
    "依維基百科，舊線沿北新路到光明街的新店站，軌道延伸到今天捷運新店站旁的新店路；這裡用捷運站和舊站的大約位置連線畫出來。",
  layers: [
    {
      id: "liugong_1957",
      city: "taipei",
      name: "瑠公水利委員會灌溉區域圖",
      year: "1957",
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
      id: "old-xindian",
      name: "舊新店站（大約位置）",
      lat: 24.96206,
      lng: 121.53954,
      coordNote:
        "各來源寫光明街 45 號或 47、49 號；這裡用 OpenStreetMap 上光明街的一點，門牌的確切位置沒有查到。",
      kind: "rail",
      label: { text: "舊新店站", side: "right" },
      summary: "日式木造站房的三等站，新店線的終點。",
      sources: [SRC.wikiLine, SRC.dorts, SRC.wenshan984],
    },
    {
      id: "bridge",
      name: "碧潭吊橋",
      lat: 24.956572,
      lng: 121.536044,
      coordNote: "維基百科座標。",
      kind: "visit",
      summary:
        "1937 年完工的吊橋，當時叫「碧橋」，2013 年公告為新北市市定古蹟。",
      visit:
        "碧潭風景區在新店路一帶，新北市觀光旅遊網寫全天開放；吊橋本身的開放時間沒有查到官方資料。",
      mrt: "新店站",
      sources: [SRC.tcmbBridge, SRC.wikiBridge, SRC.ntpcTravel],
    },
    {
      id: "ferry",
      name: "新店渡（碧潭渡船頭）",
      lat: 24.951472,
      lng: 121.537917,
      coordNote: "維基百科座標。",
      kind: "visit",
      summary: "1881 年開始營運的渡口，新店溪流域僅存的人力擺渡。",
      visit:
        "新店路 69 號（依新北市民政局）。服務時間沒有官方資料，民間網站寫 06:00–19:00，去之前請再確認。",
      mrt: "新店站",
      sources: [SRC.ntpcFerry, SRC.wikiFerry],
    },
    {
      id: "mrt-xindian",
      name: "捷運新店站",
      lat: 24.95797,
      lng: 121.53771,
      coordNote: "維基百科座標。",
      kind: "mrt",
      label: { text: "捷運新店站", side: "left" },
      summary: "北宜路一段 2 號。舊鐵路的軌道延伸到它旁邊的新店路。",
      sources: [SRC.wikiXindianStn],
    },
  ],
  sections: [
    {
      id: "terminal",
      title: "終點新店站",
      summary: "光明街上的日式木造站房，1931 年還往前延伸過 300 公尺。",
      body: [
        "新店站（日治時期叫新店驛）是三等站，距萬華 10.4 公里，日式木造站房（新北市捷運局工頭誌）。站址的門牌各來源寫法不同：有的寫光明街 45 號，有的寫 47、49 號，維基百科新店線條目自己就前後不一。這裡寫「光明街 45 到 49 號一帶」。",
        "1931 年 8 月 1 日，鐵路從新店站再往前延伸約 300 公尺，到「郡役所前」招呼站，全線變成 10.7 公里；1945 年 10 月 31 日這一站廢止，新店站又成為終點（維基百科、文山社大）。郡役所前站的確切位置沒有查到。",
        "新店站的軌道最遠延伸到碧潭堤防邊，大約是今天捷運新店站旁的新店路（維基百科、文山社大）。",
      ],
      sources: [
        SRC.dorts,
        SRC.wikiLine,
        SRC.wenshan984,
        SRC.wenshan2058,
        SRC.housefun,
      ],
    },
    {
      id: "bitan",
      title: "碧潭與吊橋",
      summary: "1927 年列入臺灣八景十二勝，1937 年蓋好吊橋。",
      photo: {
        file: "xd-bridge.jpg",
        alt: "吊橋橫跨碧綠色的潭水，岸邊是山壁和樓房，水面停著天鵝船",
        caption: "碧潭吊橋，2013 年攝。",
        author: "王彥翔",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        sourceUrl:
          "https://commons.wikimedia.org/wiki/File:%E6%96%B0%E5%BA%97_%E7%A2%A7%E6%BD%AD%E5%90%8A%E6%A9%8B.JPG",
      },
      body: [
        "中研院數位文化中心的文章說，碧潭在 1927 年（昭和 2 年）審定為「臺灣八景十二勝」之一。國家文化記憶庫則寫碧潭在日治時期是「臺灣八景之一」。",
        "碧潭吊橋 1937 年完工，當時叫「碧橋」（維基百科、中研院數位文化中心）。國家文化記憶庫說它由臺北州技手江石定設計，2013 年 8 月公告為新北市市定古蹟。橋的長度，國家文化記憶庫寫約 200 公尺，維基百科寫 186.6 公尺。",
      ],
      sources: [SRC.ascdc, SRC.tcmbBitan, SRC.tcmbBridge, SRC.wikiBridge],
    },
    {
      id: "tourists",
      title: "搭火車遊碧潭",
      summary: "假日的遊客，和「戀愛線」的暱稱。",
      body: [
        "鐵路通車後，假日常有遊客坐火車到碧潭玩，或轉乘台車往烏來（維基百科、文山社大）。聯合報 udn 時光的文章說，情侶常搭這條線約會：到西門町聽歌舞秀、到螢橋看螢火蟲、到碧潭散步，所以新店線有個暱稱叫「戀愛線」（只有這一個來源）。",
        "1950 年代北新公路完工、公路局客運開始行駛以後，坐火車的人越來越少，1965 年 3 月新店線停駛（維基百科；工頭誌寫 3 月 20 日）。",
      ],
      sources: [SRC.wikiLine, SRC.wenshan984, SRC.udn],
    },
    {
      id: "ferry",
      title: "新店渡",
      summary: "1881 年開始的人力渡船，到今天還在划。",
      photo: {
        file: "xd-ferry.jpg",
        alt: "碧綠的溪面上有一艘小船，岸邊有碼頭和步道，對岸是山和房子",
        caption: "新店渡，左邊是新店老街岸，右邊是灣潭岸，2026 年攝。",
        author: "Outlookxp",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
        sourceUrl:
          "https://commons.wikimedia.org/wiki/File:%E6%96%B0%E5%BA%97%E6%B8%A1%E6%96%B0%E5%BA%97%E8%80%81%E8%A1%97%E5%B2%B8(%E5%B7%A6)%E8%88%87%E7%81%A3%E6%BD%AD%E5%B2%B8(%E5%8F%B3).jpg",
      },
      body: [
        "新店渡從 1881 年（清光緒 7 年）開始營運。吊橋蓋好以前，這裡是往灣潭、直潭、屈尺、安坑一帶的交通要道，現在是新店溪流域僅存的人力擺渡（新北市民政局）。",
        "新店渡已登錄為新北市的文化景觀；登錄日期，維基百科同一個條目裡有 2019 年 3 月和 6 月兩種寫法。",
      ],
      sources: [SRC.ntpcFerry, SRC.wikiFerry],
    },
  ],
  disputes: [
    "站址門牌：光明街 45 號（工頭誌、好房網、維基百科車站表）或 47、49 號（文山社大、萬新鐵路資料庫、維基百科內文）。",
    "通車日：1921 年 3 月 23 日或 25 日。",
    "停駛日：1965 年 3 月 20 日（工頭誌）、24 日（中文維基百科、文山社大）或 25 日（日文維基百科）。",
    "郡役所前站和文山郡役所的確切位置：沒有查到。",
    "碧潭吊橋的長度：約 200 公尺或 186.6 公尺。",
    "新店渡登錄文化景觀的日期：維基百科內文和資訊欄不同。",
    "「戀愛線」的暱稱只有一個來源；茶葉走鐵路運出的說法沒有找到具體文獻，頁面沒有寫。",
    "吊橋和新店渡的開放、服務時間：沒有官方資料。",
  ],
};
