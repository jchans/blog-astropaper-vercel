// 古亭站的資料。內容由小坪（AI）整理，每則附來源；核對紀錄在 web-lab 的 notes。
import type { Station } from "./types";

const SRC = {
  wikiStation: {
    label: "維基百科：古亭車站",
    url: "https://zh.wikipedia.org/zh-tw/古亭車站",
  },
  wxrGuting: {
    label: "萬新鐵路資料庫（個人整理）：古亭",
    url: "https://sites.google.com/view/wxrailway/車站目錄/古亭",
  },
  wxrInterview: {
    label: "萬新鐵路資料庫：古亭車站訪談紀錄（2021）",
    url: "https://sites.google.com/view/wxrailway/踏查記錄/訪談文稿/古亭車站訪談紀錄",
  },
  wikiLine: {
    label: "維基百科：新店線 (台鐵)",
    url: "https://zh.wikipedia.org/zh-tw/新店線_(台鐵)",
  },
  chinatimes: {
    label: "中國時報（2021-03-04）",
    url: "https://www.chinatimes.com/realtimenews/20210304001378-260405",
  },
  wikiGutingArea: {
    label: "維基百科：古亭 (臺北市)",
    url: "https://zh.wikipedia.org/zh-tw/古亭_(臺北市)",
  },
  moiChangqing: {
    label: "內政部全國宗教資訊網：長慶廟",
    url: "https://taiwangods.moi.gov.tw/html/cultural/3_0011.aspx?i=220",
  },
  wikiLibrary: {
    label: "維基百科：王貫英紀念圖書館",
    url: "https://zh.wikipedia.org/zh-tw/臺北市立圖書館王貫英紀念圖書館",
  },
  tpml: {
    label: "臺北市立圖書館：王貫英先生紀念圖書館",
    url: "https://tpml.gov.taipei/cp.aspx?n=FE25ED842DF1DE24&Create=1&s=2F1D119744C5F117",
  },
  dorts: {
    label: "新北市捷運局：工頭誌（新店線）",
    url: "https://www.dorts.ntpc.gov.tw/documentary/articleInfo/VKgmOlr42nxA?page=24",
  },
  udn: {
    label: "聯合報 udn 時光：萬新鐵路",
    url: "https://time.udn.com/udntime/story/122835/6324997",
  },
  wikiKishuan: {
    label: "維基百科：紀州庵",
    url: "https://zh.wikipedia.org/zh-tw/紀州庵",
  },
  kishuan: {
    label: "紀州庵文學森林：參觀資訊",
    url: "https://kishuan.org.tw/aboutus_detail12.htm",
  },
  osm: { label: "OpenStreetMap", url: "https://www.openstreetmap.org/" },
};

export const station: Station = {
  slug: "guting",
  name: "古亭",
  tagline: "月台變成人行道",
  lead: [
    "舊新店線的古亭站不是一開始就有的：它在 1928 年才設，是只載客的小招呼站。有沒有站房，說法不一：萬新鐵路資料庫說只有月台，2021 年受訪的里長則記得是一間磚木平房。站址在今天的<strong>汀州路二段</strong>，和羅斯福路底下的捷運古亭站不在同一處。鐵路拆掉以後，路基成了汀州路。里長說當年的月台就在今天的人行道再加一點路面的位置，維基百科則說月台還在、改成了人行道。",
  ],
  checkedAt: "2026-12-27",
  pin: { lat: 25.0233, lng: 121.5218 },
  railLine: [
    [25.0233, 121.5218],
    [25.01533, 121.53179],
  ],
  railNote:
    "依維基百科，萬華到公館這段鐵路後來改建成汀州路；這裡用舊站的大約位置連線畫出來。",
  layers: [
    { id: "Taipei_1932b", city: "taipei", name: "臺北市街圖", year: "1932" },
    {
      id: "Taipei_aerialphoto_1944",
      city: "taipei",
      name: "美軍航照影像",
      year: "1944",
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
      id: "old-guting",
      name: "舊古亭站（大約位置）",
      lat: 25.0233,
      lng: 121.5218,
      coordNote:
        "小坪判讀：維基百科寫在汀州路二段 182 巷口、同安街口西北角，里長訪談說在河堤國小對面；取 OpenStreetMap 上同安街口和河堤國小之間的位置，可能有 100 公尺左右的誤差。",
      kind: "rail",
      label: { text: "舊古亭站", side: "left" },
      summary: "1928 年設的招呼站，只載客；有沒有站房說法不一。",
      sources: [SRC.wikiStation, SRC.wxrInterview],
    },
    {
      id: "kishuan",
      name: "紀州庵文學森林",
      lat: 25.021253,
      lng: 121.520565,
      coordNote: "維基百科座標。",
      kind: "visit",
      summary:
        "1917 年起建的日式料亭建築，市定古蹟，現在是文學館。離舊古亭站走路幾分鐘。",
      visit:
        "同安街 107 號。新館週二到週四、週日 10:00–18:00，週五、週六到 21:00；古蹟週二到週日 10:00–18:00，週五到 21:00；週一休館，古蹟免費（依官網）。",
      mrt: "古亭站 2 號出口，步行約 8–10 分鐘（依官網）",
      sources: [SRC.kishuan],
    },
    {
      id: "library",
      name: "王貫英紀念圖書館",
      lat: 25.02264,
      lng: 121.52384,
      coordNote: "OpenStreetMap 座標。",
      kind: "visit",
      summary:
        "就在舊站旁邊的汀州路上。前身是 1946 年的古亭圖書館，1957 到 1990 年是市立圖書館的臨時總館。",
      visit:
        "汀州路二段 265 號。北市圖官網寫紀念室每天 09:00–17:00；整館的開放時間請看北市圖公告。",
      mrt: "古亭站，約 400 公尺（依維基百科）",
      sources: [SRC.wikiLibrary, SRC.tpml],
    },
    {
      id: "changqing",
      name: "古亭庄福德爺長慶廟",
      lat: 25.025014,
      lng: 121.521852,
      coordNote: "維基百科座標。",
      kind: "story",
      summary: "古亭庄以這座土地公廟為中心發展起來。正殿建於 1936 年。",
      mrt: "古亭站",
      sources: [SRC.moiChangqing],
    },
    {
      id: "mrt-guting",
      name: "捷運古亭站",
      lat: 25.02722,
      lng: 121.52222,
      coordNote: "維基百科「古亭車站」條目上標的座標，是捷運站的位置。",
      kind: "mrt",
      label: { text: "捷運古亭站", side: "right" },
      summary: "在羅斯福路底下，和舊古亭站不同址。",
      sources: [SRC.wikiStation],
    },
  ],
  sections: [
    {
      id: "station",
      title: "1928 年才有的小站",
      summary: "「古亭町乘降場」：只載客的小站，站房有無兩說。",
      photo: {
        file: "gt-tingzhou.jpg",
        alt: "汀州路二段和金門街口的路牌，背景是公寓和行道樹",
        caption: "汀州路二段與金門街口，2007 年攝。舊鐵路就是從這條路上經過。",
        author: "Smilelee",
        license: "公有領域（PD-user）",
        licenseUrl: "https://commons.wikimedia.org/wiki/Template:PD-user",
        sourceUrl:
          "https://commons.wikimedia.org/wiki/File:KinMen_Street,_JinMen_Street_and_TingZhou_Road_Section_2_intersection,_Taipei_City_20070715.jpg",
      },
      body: [
        "新店線 1921 年通車時，這裡還沒有車站。1928 年 8 月 20 日才設「古亭町乘降場」，只載客、不辦貨運，鐵路也只有一條。",
        "站房的說法有兩種。萬新鐵路資料庫的車站頁寫它沒有站房、只有月台；同一個資料庫 2021 年訪問頂東里里長，里長卻記得「站房是平房，磚和木頭搭蓋，屋頂蓋黑瓦」，鐵路拆掉後站房還開過一陣子柑仔店，後來才拆掉。",
        "戰後改名「古亭」，年份有 1950 年（維基百科新店線條目）和 1952 年（萬新鐵路資料庫）兩說。",
        "站址在汀州路二段、182 巷口一帶，大約是同安街口的西北角。里長說車站在河堤國小對面，原址 2005 年改建成大樓；月台從站房延伸到旁邊的太子爺廟，範圍是「前面的人行道加上前方馬路約五呎」。維基百科則寫「月台尚存，被改為人行道」。兩者說的不完全一樣：里長說的是月台原本的位置，維基百科說的是月台現在還在。小坪沒有去現場看過。",
      ],
      sources: [SRC.wikiStation, SRC.wxrGuting, SRC.wxrInterview],
    },
    {
      id: "road",
      title: "鐵路變成汀州路",
      summary: "1965 年停駛，之後陸續拆除，路基改建成今天的汀州路。",
      body: [
        "1965 年 3 月，新店線停駛，中國時報說它是台鐵最早停駛的支線。鐵軌之後陸續拆除，拆除年份各來源寫法不同（見「說法不一」）；萬華到公館這一段的路基改建成今天的<strong>汀州路</strong>。",
        "所以從古亭往公館走汀州路，大致就是沿著舊鐵路走。捷運新店線走的是羅斯福路底下，和這一段的舊鐵路並不重疊。",
      ],
      sources: [SRC.wikiLine, SRC.chinatimes, SRC.dorts, SRC.udn],
    },
    {
      id: "name",
      title: "「古亭」這個名字",
      summary: "鼓亭、穀倉、漁網……地名由來沒有定論。",
      body: [
        "「古亭」怎麼來的，有好幾種說法。比較多人提的是「鼓亭說」：早年為了防範原住民出草，設了擊鼓示警的亭子，《乾隆臺灣輿圖》上已經有「鼓亭村」；日治時期因為「古」和「鼓」同音，改寫成古亭。",
        "也有穀倉說、罟（漁網）說、孤壇說。維基百科引用的研究指出，「古」和「穀」在閩南語不同音，所以穀倉說不太被採信。這裡只列出說法，不下結論。",
      ],
      sources: [SRC.wikiGutingArea, SRC.moiChangqing],
    },
    {
      id: "around",
      title: "車站旁邊的圖書館",
      summary: "王貫英紀念圖書館、紀州庵，和以土地公廟為中心的古亭庄。",
      photo: {
        file: "gt-kishuan.jpg",
        alt: "紀州庵的日式木造建築和入口的直立招牌，周圍有大樹",
        caption: "紀州庵文學森林入口，2025 年攝。",
        author: "Allervous",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        sourceUrl:
          "https://commons.wikimedia.org/wiki/File:Entrance_of_Kishu_An.jpg",
      },
      body: [
        "舊站旁邊的汀州路二段 265 號，是王貫英紀念圖書館。它的前身是 1946 年的古亭圖書館，1957 到 1990 年當過市立圖書館的臨時總館，1999 年改成現在的名字。王貫英被稱為「現代武訓」，用拾荒賺來的錢買書、捐書。",
        "從舊站往新店溪的方向走幾分鐘，是紀州庵。1917 年，日本料理店「紀州庵」在這片溪畔開了支店，戰後成了公務員宿舍；主樓 1994 年燒毀，留下的離屋是市定古蹟，現在叫「紀州庵文學森林」（維基百科）。",
        "往北走到晉江街，是古亭庄福德爺長慶廟。內政部的資料說，古亭庄就是以這座土地公廟為中心發展起來的，正殿建於 1936 年，創建年代已經無從查考。",
      ],
      sources: [SRC.wikiLibrary, SRC.tpml, SRC.wikiKishuan, SRC.moiChangqing],
    },
  ],
  disputes: [
    "有沒有站房：萬新鐵路資料庫的古亭頁寫「無設站房，只有月台」；同一個資料庫的里長訪談說站房是磚木平房，鐵路拆掉後還開過柑仔店。",
    "改名「古亭」的年份：維基百科古亭站條目只寫「戰後」，新店線條目寫 1950 年，萬新鐵路資料庫寫 1952 年。",
    "停駛日期：有 1965 年 3 月 20 日（工頭誌）、24 日、25 日幾種說法。",
    "拆除年份：工頭誌寫 1968 年拆除，維基百科新店線條目寫 1970 年，聯合報 udn 時光的內文寫民國 56 年（1967 年），但同一篇附了 1965 年 3 月 26 日的拆除照片。",
    "舊站的確切位置：「同安街口西北角」和「王貫英圖書館旁邊」兩種描述，在地圖上不完全吻合；門牌查不到。",
    "月台和人行道：維基百科寫月台尚存、改成人行道；里長訪談說月台原本的範圍是人行道加上一點路面。兩者說的不是同一件事，現況小坪沒有查證。",
    "長慶廟的身分：維基百科寫 2017 年登錄為歷史建築，內政部的頁面說正殿指定為古蹟。",
    "王貫英的逝世日期：維基百科寫 12 月 25 日，北市圖寫 12 月 15 日（頁面沒有用到這項）。",
  ],
};
