import type { Source } from "../types";

const wiki = (lang: "ja" | "en" | "zh", t: string, label?: string): Source => ({
  label: `${{ ja: "日文", en: "英文", zh: "中文" }[lang]}維基百科：${label ?? t.replace(/_/g, " ")}`,
  url:
    lang === "zh"
      ? `https://zh.wikipedia.org/zh-tw/${t}`
      : `https://${lang}.wikipedia.org/wiki/${t}`,
});
export const jw = (t: string, l?: string) => wiki("ja", t, l);
export const ew = (t: string, l?: string) => wiki("en", t, l);
export const zw = (t: string, l?: string) => wiki("zh", t, l);

export const S = {
  offTw: {
    label: "鋼彈官方網站（台灣）：作品一覽",
    url: "https://tw.gundam-official.com/series",
  },
  offJa: {
    label: "ガンダム公式サイト：作品一覧",
    url: "https://gundam-official.com/series",
  },
  bnfwCopy: {
    label: "萬代南夢宮影業：著作權相關說明",
    url: "https://www.bnfw.co.jp/security/copyright/",
  },
  ann2009: {
    label: "Anime News Network：富野由悠季記者會（2009）",
    url: "https://www.animenewsnetwork.com/interview/2009-09-14/yoshiyuki-tomino-press-conference/2",
  },
  ann2026: {
    label: "Anime News Network：富野談戰爭（2026-04-25）",
    url: "https://www.animenewsnetwork.com/interest/2026-04-25/gundam-creator-yoshiyuki-tomino-offers-thoughts-on-ongoing-wars/.236763",
  },
  cbChild: {
    label: "ComicBook.com：富野談少年兵（2024-12-18）",
    url: "https://comicbook.com/anime/news/mobile-suit-gundam-creator-child-soldiers-controversy",
  },
  hw8: {
    label: "HOBBY Watch：鋼普拉累計出貨 8 億個（2025-02-21）",
    url: "https://hobby.watch.impress.co.jp/docs/news/1664837.html",
  },
  bnPress: {
    label: "萬代南夢宮新聞稿（2020-02-21）",
    url: "https://www.bandainamco.co.jp/cgi-bin/releases/index.cgi/press/9699?entry_id=6772",
  },
  itm: {
    label: "ITmedia：PG UNLEASHED 與 40 週年（2020）",
    url: "https://www.itmedia.co.jp/business/articles/2010/12/news119.html",
  },
  gbBlog: {
    label: "THE GUNDAM BASE 官方部落格：入門工具",
    url: "https://www.gundam-base.net/staffblog/38671.html",
  },
  techbang: {
    label: "T 客邦：THE GUNDAM BASE TAIWAN 改裝開幕（2024-02-02）",
    url: "https://www.techbang.com/posts/112933-the-gundam-base-taiwan-2-8",
  },
  bandaiTw: {
    label: "萬代台灣：THE GUNDAM BASE TAIWAN 地址",
    url: "https://bandaihobby.tw/the-gundam-base%E7%8D%A8%E5%AE%B6%E9%99%90%E5%AE%9A%E5%93%81-%E9%A6%96%E6%B3%A2%E4%B8%8A%E5%B8%82%E5%93%81%E9%A0%85%E5%A4%A7%E5%85%AC%E9%96%8B/",
  },
  gnnDocks: {
    label: "巴哈姆特：GUNDAM docks at TAIWAN（2017）",
    url: "https://gnn.gamer.com.tw/detail.php?sn=152075",
  },
  huashan: {
    label: "華山 1914：萬代組裝模型巡迴特展（2025）",
    url: "https://www.huashan1914.com/w/huashan1914/exhibition_25081211435780513",
  },
  g4Seed: {
    label: "4Gamers：《SEED FREEDOM》4 月 19 日在台上映",
    url: "https://www.4gamers.com.tw/news/detail/62956/mobile-suit-gundam-seed-freedom-come-out-on-april19th",
  },
  gnnGqx: {
    label: "巴哈姆特：《GQuuuuuuX -Beginning-》在台上映",
    url: "https://gnn.gamer.com.tw/detail.php?sn=279829",
  },
  acgMercury: {
    label: "巴哈姆特 ACG 資料庫：水星的魔女",
    url: "https://acg.gamer.com.tw/acgDetail.php?s=119702",
  },
  proware: {
    label: "普威爾官網（2019）",
    url: "https://www.prowaremedia.com.tw/index-2-2019.htm",
  },
  booksOrigin: {
    label: "博客來：機動戰士 GUNDAM THE ORIGIN 第 1 集（台灣角川）",
    url: "https://www.books.com.tw/products/0010199814",
  },
} satisfies Record<string, Source>;
