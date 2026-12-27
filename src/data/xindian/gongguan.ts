// 公館站（含水源地站）的資料。內容由小坪（AI）整理，每則附來源；核對紀錄在 web-lab 的 notes。
import type { Station } from "./types";

const SRC = {
  wikiShuiyuan: {
    label: "維基百科：水源地車站",
    url: "https://zh.wikipedia.org/zh-tw/水源地車站",
  },
  wxrShuiyuan: {
    label: "萬新鐵路資料庫（個人整理）：水源地",
    url: "https://sites.google.com/view/wxrailway/車站目錄/水源地",
  },
  wikiGongguanStn: {
    label: "維基百科：公館站",
    url: "https://zh.wikipedia.org/zh-tw/公館站",
  },
  wxrGongguan: {
    label: "萬新鐵路資料庫（個人整理）：公館",
    url: "https://sites.google.com/view/wxrailway/車站目錄/公館",
  },
  wenshan: {
    label: "文山社區大學：萬新鐵路文史",
    url: "https://wenshan.org.tw/wss/index.php/文史/item/984-2013-10-31-10-35-12",
  },
  waterpark: {
    label: "臺北自來水園區：園區簡介",
    url: "https://waterpark.water.gov.taipei/cp.aspx?n=0873D01E4124E52B",
  },
  waterparkVisit: {
    label: "臺北自來水園區：開放時間與票價",
    url: "https://waterpark.water.gov.taipei/cp.aspx?n=83AB9156FF18845C",
  },
  wikiWater: {
    label: "維基百科：臺北水道水源地",
    url: "https://zh.wikipedia.org/zh-tw/臺北水道水源地",
  },
  artistVillage: {
    label: "寶藏巖國際藝術村：關於",
    url: "https://www.artistvillage.org/about.php",
  },
  artistVisit: {
    label: "寶藏巖國際藝術村：參觀資訊",
    url: "https://www.artistvillage.org/visit.php",
  },
  wikiTreasure: {
    label: "維基百科：寶藏巖國際藝術村",
    url: "https://zh.wikipedia.org/zh-tw/寶藏巖國際藝術村",
  },
  wikiGongguanArea: {
    label: "維基百科：公館 (臺北市)",
    url: "https://zh.wikipedia.org/zh-tw/公館_(臺北市)",
  },
  wikiLiugong: {
    label: "維基百科：瑠公圳",
    url: "https://zh.wikipedia.org/zh-tw/瑠公圳",
  },
  huanmin: {
    label: "蟾蜍山煥民新村：關於",
    url: "https://huanminvillage.taipei/about",
  },
  huanminVisit: {
    label: "蟾蜍山煥民新村：參觀資訊",
    url: "https://huanminvillage.taipei/visit",
  },
  cultureTpe: {
    label: "臺北市文化局：蟾蜍山文化景觀",
    url: "https://culture.gov.taipei/cp.aspx?n=66A2914C14F403C7",
  },
};

export const station: Station = {
  slug: "gongguan",
  name: "公館",
  tagline: "相隔六百公尺的兩座車站",
  lead: [
    "從古亭往南，舊鐵路在公館一帶有兩個站：先到<strong>水源地站</strong>，再到<strong>公館站</strong>。水源地站的名字來自 1907 年起建的臺北水道水源地，也就是今天的自來水園區；公館站則在今天捷運公館站的東南方。兩站都在 1965 年隨新店線停駛廢站。",
  ],
  checkedAt: "2026-12-27",
  pin: { lat: 25.01104, lng: 121.53626 },
  railLine: [
    [25.0233, 121.5218],
    [25.01533, 121.53179],
    [25.01104, 121.53626],
    [25.0063, 121.53824],
  ],
  railNote:
    "依維基百科和文山社大，舊線沿汀州路經過水源地、公館，再經羅斯福路五段 150 巷往南；這裡用舊站和巷道的大約位置連線畫出來。",
  layers: [
    { id: "Taipei_1932b", city: "taipei", name: "臺北市街圖", year: "1932" },
    {
      id: "Taipei_aerialphoto_1956",
      city: "taipei",
      name: "臺北市舊航照影像",
      year: "1956",
    },
    {
      id: "Taipei_12.5K_1960",
      city: "taipei",
      name: "臺北市城市圖",
      year: "1960",
    },
  ],
  places: [
    {
      id: "old-shuiyuan",
      name: "舊水源地站（大約位置）",
      lat: 25.01533,
      lng: 121.53179,
      coordNote:
        "小坪判讀：維基百科的座標和里程對不上（水源地到公館應該約 600 公尺），沒有採用。改看 1932 年臺北市街圖，鐵路和道路交叉口旁標著「(水源地)」，取那個位置；它在汀州路三段、思源街口一帶，離羅斯福路三段 316 巷口約 100 公尺，和兩種站址描述都對得上。到舊古亭站約 1.3 公里、到舊公館站約 650 公尺，和里程相符。老地圖本身的定位也有誤差，可能差幾十公尺。",
      kind: "rail",
      label: { text: "舊水源地站", side: "left" },
      summary: "1921 年設的乘降場，1945 年升為三等客貨運站。",
      sources: [SRC.wikiShuiyuan, SRC.wxrShuiyuan],
    },
    {
      id: "old-gongguan",
      name: "舊公館站（大約位置）",
      lat: 25.01104,
      lng: 121.53626,
      coordNote: "維基百科座標，依據是 1959 年臺北市圖上的位置。",
      kind: "rail",
      label: { text: "舊公館站", side: "right" },
      summary: "木造站房的三等客貨運站，1963 年降為簡易站。",
      sources: [SRC.wikiGongguanStn, SRC.wxrGongguan],
    },
    {
      id: "waterpark",
      name: "臺北自來水園區（自來水博物館）",
      lat: 25.0125,
      lng: 121.5336,
      coordNote: "維基百科上唧筒室的座標。",
      kind: "visit",
      summary:
        "1907 年起建的臺北水道水源地。唧筒室 1977 年停用，修護後成為自來水博物館，是直轄市定古蹟。",
      visit:
        "思源街 1 號。7–8 月 09:00–18:00，其他月份 09:00–17:00，售票到閉園前 1 小時；週一休（遇連假照常開放）。全票非夏季 50 元、夏季 80 元（依官網）。",
      mrt: "公館站 4 號出口，約 5 分鐘（依官網）",
      sources: [SRC.waterpark, SRC.waterparkVisit, SRC.wikiWater],
    },
    {
      id: "treasure-hill",
      name: "寶藏巖國際藝術村",
      lat: 25.0108,
      lng: 121.53335,
      coordNote: "維基百科座標。",
      kind: "visit",
      summary:
        "山坡上的戰後聚落，2004 年登錄為歷史聚落，2010 年起成為國際藝術村。",
      visit:
        "汀州路三段 230 巷 14 弄 2 號。戶外週二到週日 11:00–22:00，室內 11:00–18:00，週一休（依官網）。",
      mrt: "公館站 1 號出口，約 5–7 分鐘（依官網）",
      sources: [SRC.artistVillage, SRC.artistVisit, SRC.wikiTreasure],
    },
    {
      id: "huanmin",
      name: "蟾蜍山煥民新村",
      lat: 25.00833,
      lng: 121.54417,
      coordNote: "維基百科「蟾蜍山」的座標（山的位置，不是村子的入口）。",
      kind: "visit",
      summary:
        "臺北市唯一完整保留的空軍眷村，2016 年和蟾蜍山一起公告為文化景觀。",
      visit:
        "羅斯福路四段 119 巷 66 弄 12 號。官網寫週二到週日 10:00–18:00、週一休；文化局頁面寫的時間不同，去之前請再確認。",
      mrt: "公館站 2 號出口，過基隆路進 119 巷（依官網）",
      sources: [SRC.huanmin, SRC.huanminVisit, SRC.cultureTpe],
    },
    {
      id: "mrt-gongguan",
      name: "捷運公館站",
      lat: 25.01477,
      lng: 121.53425,
      coordNote: "維基百科座標。",
      kind: "mrt",
      summary: "在羅斯福路底下。舊公館站在它的東南方。",
      sources: [SRC.wikiGongguanStn],
    },
  ],
  sections: [
    {
      id: "stations",
      title: "水源地站與公館站",
      summary: "水源地站和公館站，一個升級、一個降級。",
      body: [
        "<strong>水源地站</strong>：1921 年 1 月設為乘降場，1945 年升為三等客貨運站，維基百科和萬新鐵路資料庫的說法一致。站址的寫法有兩種：維基百科寫汀州路三段思源街口，萬新鐵路資料庫寫羅斯福路三段 316 巷 20 號門前的廣場。",
        "<strong>公館站</strong>：木造站房的三等客貨運站，距萬華 4.5 公里。1963 年 11 月降為簡易站，改由水源地站管理（維基百科、文山社大）。站址大約在汀州路三段 230 巷口和羅斯福路四段 196 巷交叉口附近，在今天捷運公館站的東南方。",
        "1965 年 3 月，兩站隨新店線停駛廢站。維基百科寫公館站是 3 月 24 日、水源地站是 3 月 25 日。",
      ],
      sources: [
        SRC.wikiShuiyuan,
        SRC.wxrShuiyuan,
        SRC.wikiGongguanStn,
        SRC.wenshan,
      ],
    },
    {
      id: "water",
      title: "臺北水道水源地",
      summary: "1909 年開始供水的慢濾場，今天的自來水博物館。",
      photo: {
        file: "gg-water-1910.jpg",
        alt: "黑白老照片，空曠的平地上有圓形和方形的水池與幾棟建築，遠方是山",
        caption:
          "明治時期（約 1908–1911 年）的臺北水道水源地，出自 1911 年出版的《台湾風景写真帖》。",
        author: "葛西虎次郎",
        license: "公有領域（PD-Japan-oldphoto）",
        licenseUrl:
          "https://commons.wikimedia.org/wiki/Template:PD-Japan-oldphoto",
        sourceUrl:
          "https://commons.wikimedia.org/wiki/File:Taihoku_water_source_Meiji_era.jpg",
      },
      body: [
        "1907 年，這裡開始興建臺北的自來水取水設施；1908 年唧筒室和設備完工，1909 年全部完工供水，命名「臺北水源地慢濾場」。水源地站的站名就是從這裡來的。",
        "唧筒室在 1977 年停用，1993 年列為古蹟並首次開放，1998 年修護後成為全國第一座自來水博物館（依官網；維基百科寫 2000 年正式開館）。",
      ],
      sources: [SRC.waterpark, SRC.wikiWater],
    },
    {
      id: "name",
      title: "公館地名與瑠公圳",
      summary: "蟾蜍山下收租的「館」，和瑠公圳幹線的終點。",
      body: [
        "比較主流的說法是：清乾隆年間，墾首在蟾蜍山下設「館」，用來收租和跟原住民交易，「公館」因此得名；日治時期設站之後，這個地名的範圍往北移（維基百科）。",
        "瑠公圳的幹線經過景美、沿羅斯福路到公館，在公館以下分成東、西兩條幹線（維基百科）。維基百科也提醒，霧裡薛圳常被誤算進瑠公圳，兩者的水源和管理者都不同。",
      ],
      sources: [SRC.wikiGongguanArea, SRC.wikiLiugong],
    },
    {
      id: "hills",
      title: "依山而建的聚落",
      summary: "寶藏巖和蟾蜍山煥民新村，兩個保存下來的戰後聚落。",
      photo: {
        file: "gg-treasure-hill.jpg",
        alt: "山坡上層層疊疊的低矮房子，前面是菜園和樹",
        caption: "寶藏巖聚落，2016 年攝。",
        author: "林高志",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        sourceUrl:
          "https://commons.wikimedia.org/wiki/File:%E5%AF%B6%E8%97%8F%E5%B7%96%E8%81%9A%E8%90%BD_0851.jpg",
      },
      body: [
        "舊公館站附近、新店溪畔的山坡上是寶藏巖，入口和舊公館站的站址在同一條汀州路三段 230 巷。聚落的房子多半是 1960、70 年代蓋的違章建築；2004 年登錄為歷史聚落，2010 年 10 月起成為國際藝術村（官網）。",
        "公館東南邊的蟾蜍山，日治時期設有農業試驗所，戰後設空軍作戰司令部，蓋了煥民新村。2016 年蟾蜍山公告為文化景觀，煥民新村是臺北市目前唯一完整保留的空軍眷村，2020 年起陸續修復開放（文化局）。",
      ],
      sources: [
        SRC.artistVillage,
        SRC.wikiTreasure,
        SRC.huanmin,
        SRC.cultureTpe,
      ],
    },
  ],
  disputes: [
    "設站日期：維基百科公館站寫 1921 年 1 月 21 日，水源地站寫 1 月 22 日，萬新鐵路資料庫寫 1 月 23 日。",
    "廢站日期：公館站 1965 年 3 月 24 日，水源地站 3 月 25 日，原因沒有查到。",
    "水源地站站址：「汀州路三段思源街口」和「羅斯福路三段 316 巷 20 號前廣場」兩種寫法，兩處相距不遠。維基百科條目的座標在自來水園區南方，和里程、站址描述都對不上，地圖上沒有採用。",
    "自來水博物館開館：官網寫 1998 年完成修護，維基百科寫 2000 年正式開館。",
    "寶藏巖的登錄：維基百科寫 2004 年評定為歷史建築、2011 年登錄為聚落建築群；官網寫 2004 年登錄為歷史聚落。",
    "煥民新村開放時間：官網和文化局頁面寫的不同。",
    "瑠公圳在公館分成東西幹線，只有維基百科一個來源。",
  ],
};
