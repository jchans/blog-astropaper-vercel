import type { Source } from "../../types";

const wiki = (lang: "en" | "zh" | "ja", t: string, label?: string): Source => ({
  label: `${{ en: "英文", zh: "中文", ja: "日文" }[lang]}維基百科：${label ?? decodeURIComponent(t).replace(/_/g, " ")}`,
  url:
    lang === "zh"
      ? `https://zh.wikipedia.org/zh-tw/${t}`
      : `https://${lang}.wikipedia.org/wiki/${t}`,
});
export const ew = (t: string, l?: string) => wiki("en", t, l);
export const zw = (t: string, l?: string) => wiki("zh", t, l);
export const jw = (t: string, l?: string) => wiki("ja", t, l);
const kb = (path: string, word: string): Source => ({
  label: `コトバンク：${word}（各辭典）`,
  url: `https://kotobank.jp/word/${path}`,
});

/** 原文（維基文庫） */
export const T = {
  kojiki: {
    label: "維基文庫：《古事記》上卷",
    url: "https://zh.wikisource.org/wiki/%E5%8F%A4%E4%BA%8B%E8%A8%98/%E4%B8%8A%E5%8D%B7",
  },
  shoki1: {
    label: "維基文庫：《日本書紀》卷第一（神代上）",
    url: "https://zh.wikisource.org/wiki/%E6%97%A5%E6%9C%AC%E6%9B%B8%E7%B4%80/%E5%8D%B7%E7%AC%AC%E4%B8%80",
  },
  shoki2: {
    label: "維基文庫：《日本書紀》卷第二（神代下）",
    url: "https://zh.wikisource.org/wiki/%E6%97%A5%E6%9C%AC%E6%9B%B8%E7%B4%80/%E5%8D%B7%E7%AC%AC%E4%BA%8C",
  },
} satisfies Record<string, Source>;

export const S = {
  kbKojiki: kb("%E5%8F%A4%E4%BA%8B%E8%A8%98-64668", "古事記"),
  kbShoki: kb("%E6%97%A5%E6%9C%AC%E6%9B%B8%E7%B4%80-110190", "日本書紀"),
  kbToneri: kb("%E8%88%8E%E4%BA%BA%E8%A6%AA%E7%8E%8B-105554", "舎人親王"),
  kbFudoki: kb("%E9%A2%A8%E5%9C%9F%E8%A8%98-125439", "風土記"),
  kbIzumoFudoki: kb(
    "%E5%87%BA%E9%9B%B2%E5%9B%BD%E9%A2%A8%E5%9C%9F%E8%A8%98-30899",
    "出雲国風土記"
  ),
  kbKogo: kb("%E5%8F%A4%E8%AA%9E%E6%8B%BE%E9%81%BA-64540", "古語拾遺"),
  kbKuji: kb(
    "%E5%85%88%E4%BB%A3%E6%97%A7%E4%BA%8B%E6%9C%AC%E7%B4%80-88530",
    "先代旧事本紀"
  ),
  kbKokka: kb("%E5%9B%BD%E5%AE%B6%E7%A5%9E%E9%81%93-65214", "国家神道"),
  kbKokoku: kb("%E7%9A%87%E5%9B%BD%E5%8F%B2%E8%A6%B3-495157", "皇国史観"),
  kbTsuda: kb(
    "%E6%B4%A5%E7%94%B0%E5%B7%A6%E5%8F%B3%E5%90%89-99255",
    "津田左右吉"
  ),
  kbKiki: kb("%E8%A8%98%E7%B4%80%E6%89%B9%E5%88%A4-1291437", "記紀批判"),
  kbShinto: kb("%E7%A5%9E%E9%81%93%E6%8C%87%E4%BB%A4-82121", "神道指令"),
  kbKenkoku: kb(
    "%E5%BB%BA%E5%9B%BD%E8%A8%98%E5%BF%B5%E3%81%AE%E6%97%A5-60457",
    "建国記念の日"
  ),
  kbKenkoku2: kb(
    "%E5%BB%BA%E5%9B%BD%E8%A8%98%E5%BF%B5%E6%97%A5-1163665",
    "建国記念日"
  ),
  kokuKojiki: {
    label: "國學院大學 古典文化學事業：古事記について",
    url: "https://kojiki.kokugakuin.ac.jp/about-kojiki/",
  },
  kokuArticle: {
    label: "國學院大學（谷口雅博）：《古事記》與《日本書紀》",
    url: "https://www.kokugakuin.ac.jp/article/82153",
  },
  kokuAre: {
    label: "國學院大學：稗田阿禮",
    url: "https://www.kokugakuin.ac.jp/article/432300",
  },
  kokuIssho: {
    label: "國學院大學（渡邉卓）：《日本書紀》的寫本和「一書」",
    url: "https://www.kokugakuin.ac.jp/article/190298",
  },
  ndlIssho: {
    label: "國立國會圖書館 參考諮詢紀錄：「一書」是什麼",
    url: "https://crd.ndl.go.jp/reference/entry/index.php?page=ref_view&id=1000265367",
  },
  bunkaShinpukuji: {
    label: "文化廳 文化遺產資料庫：真福寺本古事記",
    url: "https://online.bunka.go.jp/db/heritages/detail/203889",
  },
  aichiShinpukuji: {
    label: "愛知縣文化財：古事記（真福寺本）",
    url: "https://jmapps.ne.jp/aichi_bunkazai/det.html?data_id=1446",
  },
  ndlTsuda: {
    label: "國立國會圖書館「近代日本人的肖像」：津田左右吉",
    url: "https://www.ndl.go.jp/portrait/datas/6351",
  },
  caoHoliday: {
    label: "內閣府：國民の祝日について",
    url: "https://www8.cao.go.jp/chosei/shukujitsu/gaiyou.html",
  },
  jpStamp: {
    label: "日本郵便：特殊切手「古事記編纂1300年」（2012）",
    url: "https://www.post.japanpost.jp/kitte_hagaki/stamp/tokusyu/2012/h240720_t.html",
  },
  museumIzumo: {
    label: "博物館資訊網站：特別展「出雲と大和」（2020）",
    url: "https://www.museum.or.jp/report/4515",
  },
  ise: {
    label: "伊勢神宮官網：神宮について",
    url: "https://www.isejingu.or.jp/about/",
  },
  izumo: {
    label: "出雲大社官網：大國主大神",
    url: "https://izumooyashiro.or.jp/about/ookami",
  },
  kunaicho: {
    label: "宮內廳：2019 年 5 月的日程",
    url: "https://www.kunaicho.go.jp/watch/activity/schedule01/201905/index.html",
  },
  kenjiNotice: {
    label:
      "維基文庫：剣璽等承継の儀を国の儀式として行う件（令和元年内閣告示第五号）",
    url: "https://ja.wikisource.org/wiki/%E5%89%A3%E7%92%BD%E7%AD%89%E6%89%BF%E7%B6%99%E3%81%AE%E5%84%80%E3%82%92%E5%9B%BD%E3%81%AE%E5%84%80%E5%BC%8F%E3%81%A8%E3%81%97%E3%81%A6%E8%A1%8C%E3%81%86%E4%BB%B6(%E4%BB%A4%E5%92%8C%E5%85%83%E5%B9%B4%E5%86%85%E9%96%A3%E5%91%8A%E7%A4%BA%E7%AC%AC%E4%BA%94%E5%8F%B7)",
  },
  norinaga: {
    label: "本居宣長記念館：宣長的生涯",
    url: "https://www.norinagakinenkan.com/pages/40/",
  },
  textbook1934: {
    label: "維基文庫：《尋常小學國史》上卷（1934）",
    url: "https://ja.wikisource.org/wiki/Page:%E5%B0%8B%E5%B8%B8%E5%B0%8F%E5%AD%B8%E5%9C%8B%E5%8F%B2_%E4%B8%8A%E5%B7%BB_1934.pdf/6",
  },
  showakan: {
    label: "昭和館：《小學國史 上》（1940）",
    url: "https://search.showakan.go.jp/search/book/detail.php?material_cord=060000359",
  },
  okami: {
    label: "文化廳媒體藝術祭：第 10 回娛樂部門大賞《大神》",
    url: "https://www.bunka.go.jp/j-mediaarts-festival/award/previous/10th/entertainment/index.html",
  },
  booksKojiki: {
    label: "博客來：《古事記》周作人譯（商周出版，2018）",
    url: "https://www.books.com.tw/products/0010802527",
  },
  zhian: {
    label: "止庵（財新網部落格）：周作人譯《古事記》的出版",
    url: "https://zhian.blog.caixin.com/archives/45268",
  },
} satisfies Record<string, Source>;
