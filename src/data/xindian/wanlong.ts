// 萬隆站的資料。內容由小坪（AI）整理，每則附來源；核對紀錄在 web-lab 的 notes。
import type { Station } from "./types";

const SRC = {
  wikiStation: {
    label: "維基百科：萬隆車站",
    url: "https://zh.wikipedia.org/zh-tw/萬隆車站",
  },
  jaWiki: {
    label: "日文維基百科：万隆駅",
    url: "https://ja.wikipedia.org/wiki/万隆駅",
  },
  wenshan1737: {
    label: "文山社區大學：十五分火車站",
    url: "https://wenshan.org.tw/wss/index.php/文史/item/1737-十五分火車站",
  },
  wenshan2058: {
    label: "文山社區大學：萬新鐵路（高怡仁）",
    url: "https://wenshan.org.tw/wss/index.php/文史/item/2058",
  },
  wenshan984: {
    label: "文山社區大學：萬新鐵路文史",
    url: "https://wenshan.org.tw/wss/index.php/文史/item/984-2013-10-31-10-35-12",
  },
  wenshan865: {
    label: "文山社區大學：十五分庄地景環境變遷研究",
    url: "https://www.wenshan.org.tw/index.php/最新消息/item/865-2013-09-24-14-42-19",
  },
  wenshan1722: {
    label: "文山社區大學：景美 1965 年改建鐵路為羅斯福路五、六段",
    url: "https://wenshan.org.tw/wss/index.php/地理/item/1722-景美1965年改建鐵路為羅斯福路五、六段",
  },
  wikiZhitan: {
    label: "維基百科：製壜會社前車站",
    url: "https://zh.wikipedia.org/zh-tw/製壜會社前車站",
  },
  wikiLine: {
    label: "維基百科：新店線 (台鐵)",
    url: "https://zh.wikipedia.org/zh-tw/新店線_(台鐵)",
  },
  districtHistory: {
    label: "《臺北市文山區志》卷一（PDF）",
    url: "https://www-ws.gov.taipei/001/Upload/320/relfile/15588/2523406/a1eb847f-6c2c-4f24-89fd-bb7fbcf49a8a.pdf",
  },
  tcmbTemple: {
    label: "國家文化記憶庫：萬隆集應廟",
    url: "https://tcmb.culture.tw/zh-tw/detail?indexCode=Culture_Place&id=325758",
  },
  wenshanTemple: {
    label: "文山社區大學：萬隆集應廟",
    url: "https://wenshan.org.tw/wss/index.php/文史/item/932-2013-10-30-13-11-30",
  },
  geoXianjiyan: {
    label: "臺北市大地工程處新聞稿（仙跡岩）",
    url: "https://www.geo.gov.taipei/News_Content.aspx?n=23285747C0511EC4&s=1056CFF95B891065",
  },
};

export const station: Station = {
  slug: "wanlong",
  name: "萬隆",
  tagline: "十五份的煤，和接不上的汀州路",
  lead: [
    "萬隆站原本叫「<strong>十五份</strong>」，1955 年才改名萬隆。這個沒有售票亭的小站旁邊是儲煤場，附近煤礦的煤用台車運到這裡上火車。站址在今天羅斯福路六段、景隆街口一帶，維基百科說在捷運萬隆站南方的景隆街口。",
  ],
  checkedAt: "2026-12-27",
  pin: { lat: 25.0, lng: 121.5399 },
  railLine: [
    [25.01104, 121.53626],
    [25.0063, 121.53824],
    [25.0, 121.5399],
    [24.9951, 121.5412],
    [24.9914, 121.5408],
  ],
  railNote:
    "依維基百科和文山社大，舊線從汀州路四段 23 巷、羅斯福路五段 150 巷接到羅斯福路，萬隆以南配合原有公路拓寬成羅斯福路五、六段；這裡用舊站和巷道的大約位置連線畫出來。",
  layers: [
    {
      id: "Taipei_10K_1966",
      city: "taipei",
      name: "臺北市市郊地形圖",
      year: "1966",
    },
    {
      id: "Taipei_aerialphoto_1956",
      city: "taipei",
      name: "臺北市舊航照影像",
      year: "1956",
    },
    { id: "Taipei_1932b", city: "taipei", name: "臺北市街圖", year: "1932" },
  ],
  places: [
    {
      id: "old-wanlong",
      name: "舊萬隆（十五份）站（大約位置）",
      lat: 25.0,
      lng: 121.5399,
      coordNote:
        "研究子代理判讀：OpenStreetMap 上景隆街接羅斯福路的端點，配合「景隆街口」的描述，誤差可能有數十公尺。",
      kind: "rail",
      label: { text: "舊萬隆站", side: "right" },
      summary: "日治時期的十五份乘降場，1955 年改名萬隆，簡易站。",
      sources: [SRC.wikiStation, SRC.wenshan1737],
    },
    {
      id: "old-zhitan",
      name: "舊製壜會社前招呼站（大約位置）",
      lat: 24.9951,
      lng: 121.5412,
      coordNote:
        "研究子代理判讀：OpenStreetMap 上景華街西端接羅斯福路六段的位置。",
      kind: "rail",
      summary: "1936 年設的招呼站，戰後裁撤。",
      sources: [SRC.wikiZhitan],
    },
    {
      id: "lane150",
      name: "羅斯福路五段 150 巷（舊鐵路路段）",
      lat: 25.0063,
      lng: 121.53824,
      coordNote: "OpenStreetMap 上巷道的中點。",
      kind: "story",
      summary: "舊鐵路從師大分部前經過的一段，今天是巷道。",
      sources: [SRC.wenshan984],
    },
    {
      id: "temple",
      name: "萬隆集應廟",
      lat: 25.00226,
      lng: 121.53935,
      coordNote: "Commons 上一張照片的拍攝位置（不是廟本身的座標），大約位置。",
      kind: "visit",
      summary:
        "林姓族人奉祀尪公保儀尊王的廟，1921 年遷到現址旁，1985 年蓋成現在的廟，神明供在二樓。",
      visit:
        "羅斯福路五段 211 巷 1 號 2 樓。開放時間沒有查到可靠的來源，去之前請先洽廟方。",
      mrt: "萬隆站 3 號出口",
      sources: [SRC.tcmbTemple, SRC.wenshanTemple],
    },
    {
      id: "xianjiyan",
      name: "仙跡岩步道",
      lat: 24.99091,
      lng: 121.5436,
      coordNote: "OpenStreetMap 上景興路 243 巷的位置（主要登山口）。",
      kind: "visit",
      summary: "傳說呂洞賓留下足跡的岩石所在的小山，從景美、萬隆一帶都走得到。",
      visit:
        "主要登山口在景興路 243 巷。沒有查到公告的開放或關閉時間，晚上照明不足。",
      mrt: "景美站",
      sources: [SRC.geoXianjiyan],
    },
    {
      id: "mrt-wanlong",
      name: "捷運萬隆站",
      lat: 25.001884,
      lng: 121.539001,
      coordNote: "維基百科座標。",
      kind: "mrt",
      label: { text: "捷運萬隆站", side: "left" },
      summary: "舊萬隆站在它南方的景隆街口。",
      sources: [SRC.wikiStation],
    },
  ],
  sections: [
    {
      id: "name",
      title: "十五份和萬隆",
      summary: "初墾時分成 15 股，所以叫十五份。",
      photo: {
        file: "wl-temple.jpg",
        alt: "萬隆集應廟的正面，二樓是有龍形屋脊裝飾的廟殿，一樓是店面",
        caption: "萬隆集應廟，2021 年攝。",
        author: "Outlookxp",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
        sourceUrl:
          "https://commons.wikimedia.org/wiki/File:%E8%90%AC%E9%9A%86%E9%9B%86%E6%87%89%E5%BB%9F%E6%AD%A3%E9%9D%A2%E7%85%A7.jpg",
      },
      body: [
        "《臺北市文山區志》說，十五份庄又稱興福庄，名字和初墾時分成 15 股有關。文山社大引《臺北縣志》，說是安溪移民十五股合墾。",
        "車站在日治時期叫「十五份乘降場」，1955 年 3 月 1 日改名萬隆（中、日文維基百科都引當年的報紙，文山社大也寫 1955 年）。「萬隆」這兩個字本身怎麼來的，沒有查到。",
        "附近的萬隆集應廟供奉尪公保儀尊王，是林姓族人的廟，1921 年遷到現址旁，每年農曆二月初一、初二遶境。",
      ],
      sources: [
        SRC.districtHistory,
        SRC.wenshan865,
        SRC.wikiStation,
        SRC.jaWiki,
        SRC.tcmbTemple,
        SRC.wenshanTemple,
      ],
    },
    {
      id: "coal",
      title: "運煤的台車",
      summary: "附近煤礦的煤，用台車沿景隆街運到車站旁的儲煤場。",
      body: [
        "萬隆站是簡易站，沒有售票亭。站旁有儲煤場：輕便車從景隆街直走，接到今天的興隆路二段一帶，把新益、萬隆等煤礦的煤運到這裡，再用火車運出去（文山社大）。",
        "文山社大另一篇研究說，這一帶最早的礦是 1907 年的「十五分炭坑」；萬隆煤礦 1974 年停業，新益煤礦 1980 年停採。",
        "萬隆和景美之間，1936 年還設過一個「製壜會社前」招呼站，大約在羅斯福路六段、景華街口，戰後裁撤（維基百科）。站名的意思一般解釋成「製瓶工廠前」，但這個解釋只找到部落格的說法。",
      ],
      sources: [SRC.wenshan1737, SRC.wenshan865, SRC.wikiZhitan],
    },
    {
      id: "road",
      title: "鐵路變成羅斯福路",
      summary: "公館到萬隆的舊線變成巷子，萬隆以南併進羅斯福路。",
      body: [
        "舊線從汀州路四段 23 巷，經過師大分部前的羅斯福路五段 150 巷，再接到羅斯福路（文山社大）。",
        "維基百科和文山社大〈萬新鐵路〉都寫，公館到萬隆的舊線變成了汀州路四段 23 巷和羅斯福路五段 150 巷；萬隆到新店這一段，則配合原有的公路拓寬，成了今天的羅斯福路五、六段和北新路。文山社大引用顏文魁的文章，則把拓寬的範圍寫成「公館到景美」（見「說法不一」）。",
      ],
      sources: [SRC.wenshan984, SRC.wikiLine, SRC.wenshan2058, SRC.wenshan1722],
    },
    {
      id: "tingzhou",
      title: "接不上的汀州路",
      summary: "原本想讓汀州路通到新店，最後沒有接上。（單一來源）",
      body: [
        "萬華到公館的鐵路改成了汀州路，當時有意讓汀州路一路接到新店，當作台北和新店之間的替代道路。",
        "維基百科引用時任台北市長高玉樹的回憶錄說：景美附近有居民陳情取得了原本的鐵路用地，汀州路的末端接不上羅斯福路五段，這個計畫就作罷了。今天汀州路的南端停在羅斯福路五段的巷子附近。",
        "這件事目前只找到維基百科轉述回憶錄這一個來源（文山社大的文章也是引維基百科），先當作一種說法。",
      ],
      sources: [SRC.wikiLine],
    },
  ],
  disputes: [
    "鐵路和公路合併拓寬的範圍：維基百科和文山社大〈萬新鐵路〉寫萬隆以南；文山社大引顏文魁的文章寫「公館到景美」。",
    "設站日期：1921 年 3 月 24 日（中文維基百科）、25 日（日文維基百科）、23 日（萬新鐵路資料庫）。",
    "停駛日期：1965 年 3 月 24 日或 25 日；新店線條目裡還有「4 月 24 日」的寫法。",
    "「萬隆」名稱的由來：沒有查到。",
    "汀州路沒接上羅斯福路的原因：只有維基百科轉述高玉樹回憶錄，沒有第二個來源。",
    "汀州路的南端：維基百科條目裡有羅斯福路五段 150 巷和六段 142 巷兩種寫法。",
    "萬隆集應廟：維基百科寫 1863 年在三塊厝建廟，其他來源沒寫這個年份；開放時間沒有可靠的來源。",
    "「製壜會社前」的站名解釋只有部落格的說法。",
    "日文維基百科說舊站在「北平路、景隆街一帶」，文山區附近查不到北平路，沒有採用。",
  ],
};
