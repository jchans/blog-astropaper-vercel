import type { Source } from "../../types";

const wiki = (lang: "en" | "zh", t: string, label?: string): Source => ({
  label: `${{ en: "英文", zh: "中文" }[lang]}維基百科：${label ?? decodeURIComponent(t).replace(/_/g, " ")}`,
  url:
    lang === "zh"
      ? `https://zh.wikipedia.org/zh-tw/${t}`
      : `https://${lang}.wikipedia.org/wiki/${t}`,
});
export const ew = (t: string, l?: string) => wiki("en", t, l);
export const zw = (t: string, l?: string) => wiki("zh", t, l);

const PS = "http://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A";
const GB = "https://www.gutenberg.org/ebooks/";

/** 原典（公有領域英譯） */
export const T = {
  theog: {
    label: "海希奧德《神譜》，Evelyn-White 英譯（1914），Perseus",
    url: PS + "1999.01.0130",
  },
  wd: {
    label: "海希奧德《工作與時日》，Evelyn-White 英譯（1914），Perseus",
    url: PS + "1999.01.0132",
  },
  hesiodGb: {
    label:
      "海希奧德、荷馬詩頌、史詩殘篇，Evelyn-White 英譯（1914），古騰堡計畫",
    url: GB + "348",
  },
  hymns: {
    label: "《荷馬詩頌》，Evelyn-White 英譯（1914），Perseus",
    url: PS + "1999.01.0138",
  },
  iliad: {
    label: "荷馬《伊里亞德》，Murray 英譯（1924），Perseus",
    url: PS + "1999.01.0134",
  },
  iliadGb: {
    label: "荷馬《伊里亞德》，Butler 英譯，古騰堡計畫",
    url: GB + "2199",
  },
  odyssey: {
    label: "荷馬《奧德賽》，Butler 英譯，古騰堡計畫",
    url: GB + "1727",
  },
  apollod: {
    label: "阿波羅多洛斯《書庫》，Frazer 英譯（1921），Perseus",
    url: PS + "1999.01.0022",
  },
  paus: {
    label: "保薩尼亞斯《希臘志》，Jones 英譯（1918），Perseus",
    url: PS + "1999.01.0160",
  },
  ot: {
    label: "索福克勒斯《伊底帕斯王》，Gilbert Murray 英譯（1911），古騰堡計畫",
    url: GB + "27673",
  },
  ovid1: {
    label: "奧維德《變形記》卷 1–7，Riley 英譯，古騰堡計畫",
    url: GB + "21765",
  },
  ovid2: {
    label: "奧維德《變形記》卷 8–15，Riley 英譯，古騰堡計畫",
    url: GB + "26073",
  },
  georgics: {
    label: "維吉爾《農事詩》，Rhoades 英譯，古騰堡計畫",
    url: GB + "232",
  },
  pindar: {
    label: "品達頌詩，Sandys 英譯（1915），Internet Archive",
    url: "https://archive.org/details/odesofpindarsand00pinduoft",
  },
  phaedrus: {
    label: "柏拉圖《斐德羅篇》，Fowler 英譯（1925），Perseus",
    url: PS + "1999.01.0174%3Atext%3DPhaedrus%3Asection%3D247a",
  },
  symposium: {
    label: "柏拉圖《會飲篇》，Fowler 英譯（1925），Perseus",
    url: PS + "1999.01.0174%3Atext%3DSym.%3Asection%3D179d",
  },
  herodotus: {
    label: "希羅多德《歷史》卷 2，Macaulay 英譯，Wikisource",
    url: "https://en.wikisource.org/wiki/The_History_of_Herodotus_(Macaulay)/Book_II",
  },
} satisfies Record<string, Source>;

const AHD = "https://www.ahdictionary.com/word/search.html?q=";
/** 其他資料 */
export const S = {
  uffizi: {
    label: "烏菲茲美術館：維納斯的誕生",
    url: "https://www.uffizi.it/en/artworks/birth-of-venus",
  },
  ahdPanic: {
    label: "American Heritage Dictionary：panic",
    url: AHD + "panic",
  },
  ahdNarc: {
    label: "American Heritage Dictionary：narcissism",
    url: AHD + "narcissism",
  },
  ahdEcho: { label: "American Heritage Dictionary：echo", url: AHD + "echo" },
  ahdPandora: {
    label: "American Heritage Dictionary：Pandora's box",
    url: AHD + "Pandora%27s+box",
  },
  nasaEarth: {
    label: "NASA：Earth Facts",
    url: "https://science.nasa.gov/earth/facts/",
  },
  nasaVenus: {
    label: "NASA：Venus Facts",
    url: "https://science.nasa.gov/venus/venus-facts/",
  },
  nasaJupiter: {
    label: "NASA：Jupiter Facts",
    url: "https://science.nasa.gov/jupiter/facts/",
  },
  nasaApollo: {
    label: "NASA SP-4402《Origins of NASA Names》第 4 章",
    url: "https://www.nasa.gov/wp-content/uploads/static/history/SP-4402/ch4.htm",
  },
  nasaArtemis: {
    label: "NASA：What is Artemis?",
    url: "https://www.nasa.gov/general/what-is-artemis/",
  },
  unescoOlympia: {
    label: "UNESCO 世界遺產：Archaeological Site of Olympia",
    url: "https://whc.unesco.org/en/list/517/",
  },
  luIliad: {
    label: "TAAZE 讀冊：《伊里亞德》呂健忠譯注（書林，2021）",
    url: "https://www.taaze.tw/products/11100962181.html",
  },
  luOdyssey: {
    label: "三民網路書店：《奧德賽》呂健忠譯（書林）",
    url: "https://www.sanmin.com.tw/product/index/006648155",
  },
  caoOdyssey: {
    label: "金石堂：《奧德賽》曹鴻昭譯（聯經，2026）",
    url: "https://www.kingstone.com.tw/basic/2018710027505/",
  },
  cpTheogony: {
    label: "TAAZE 讀冊：《工作與時日‧神譜》（臺灣商務，1999）",
    url: "https://www.taaze.tw/products/11100125046.html",
  },
  wuTheogony: {
    label: "豆瓣讀書：《神谱》吴雅凌译（华夏出版社，2022）",
    url: "https://book.douban.com/subject/36137485/",
  },
} satisfies Record<string, Source>;
