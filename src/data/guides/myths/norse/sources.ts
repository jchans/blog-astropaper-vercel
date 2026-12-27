import type { Source } from "../../types";

const wiki = (lang: "en" | "zh" | "is", t: string, label?: string): Source => ({
  label: `${{ en: "英文", zh: "中文", is: "冰島文" }[lang]}維基百科：${label ?? decodeURIComponent(t).replace(/_/g, " ")}`,
  url:
    lang === "zh"
      ? `https://zh.wikipedia.org/zh-tw/${t}`
      : `https://${lang}.wikipedia.org/wiki/${t}`,
});
export const ew = (t: string, l?: string) => wiki("en", t, l);
export const zw = (t: string, l?: string) => wiki("zh", t, l);

const PE = "https://en.wikisource.org/wiki/The_Poetic_Edda_(tr._Bellows)/";
const pe = (page: string, name: string): Source => ({
  label: `《詩體埃達》Bellows 英譯（1923）：${name}`,
  url: PE + page,
});
const BR =
  "https://en.wikisource.org/wiki/The_Prose_Edda_(1916_translation_by_Arthur_Gilchrist_Brodeur)/";

/** 原典（公有領域英譯，Wikisource） */
export const T = {
  vsp: pe("Voluspo", "Völuspá"),
  hav: pe("Hovamol", "Hávamál"),
  vaf: pe("Vafthruthnismol", "Vafþrúðnismál"),
  grm: pe("Grimnismol", "Grímnismál"),
  hym: pe("Hymiskvitha", "Hymiskviða"),
  lok: pe("Lokasenna", "Lokasenna"),
  thr: pe("Thrymskvitha", "Þrymskviða"),
  bdr: pe("Baldrs_Draumar", "Baldrs draumar"),
  hdl: pe("Hyndluljoth", "Hyndluljóð"),
  gylf: {
    label: "《散文埃達》Brodeur 英譯（1916）：Gylfaginning",
    url: BR + "Gylfaginning",
  },
  skm: {
    label: "《散文埃達》Brodeur 英譯（1916）：Skáldskaparmál",
    url: BR + "Sk%C3%A1ldskaparm%C3%A1l",
  },
  yng: {
    label: "Heimskringla，Laing 英譯（1844）：Ynglinga saga",
    url: "https://en.wikisource.org/wiki/Heimskringla/Ynglinga_Saga",
  },
  saxo: {
    label: "Saxo《丹麥人事蹟》第 1–9 卷，Elton 英譯（1905），古騰堡計畫",
    url: "https://www.gutenberg.org/ebooks/1150",
  },
  vspIs: {
    label: "冰島文維基文庫：Völuspá（Bugge 校本）",
    url: "https://is.wikisource.org/wiki/V%C3%B6lusp%C3%A1",
  },
} satisfies Record<string, Source>;

/** 研究機構、百科、媒體 */
export const S = {
  arnGks: {
    label: "冰島 Árni Magnússon 研究所：Konungsbók eddukvæða GKS 2365 4to",
    url: "https://arnastofnun.is/is/konungsbok-eddukvaeda-gks-2365-4to",
  },
  arnNew: {
    label: "Árni Magnússon 研究所：Codex Regius 新版",
    url: "https://www.arnastofnun.is/is/ny-utgafa-codex-regius-poetic-edda-konungsbok-eddukvaeda-gks-2365-4to",
  },
  arn2367: {
    label: "Árni Magnússon 研究所：Konungsbók Snorra-Eddu GKS 2367 4to",
    url: "https://arnastofnun.is/is/greinar/tvaer-drapur-i-konungsbok-snorra-eddu-gks-2367-4to",
  },
  arnMyth: {
    label: "Árni Magnússon 研究所：北歐神話世界",
    url: "https://www.arnastofnun.is/is/hinn-norraeni-godsagnaheimur",
  },
  snlEdda: {
    label: "挪威大百科（Store norske leksikon）：Snorres Edda",
    url: "https://snl.no/Snorres_Edda",
  },
  snlEldre: {
    label: "挪威大百科：Den eldre Edda",
    url: "https://snl.no/Den_eldre_Edda",
  },
  snlSnorre: {
    label: "挪威大百科：Snorre Sturlason",
    url: "https://snl.no/Snorre_Sturlason",
  },
  snlMyt: {
    label: "挪威大百科：norrøn mytologi",
    url: "https://snl.no/norr%C3%B8n_mytologi",
  },
  snlRegius: {
    label: "挪威大百科：Codex Regius",
    url: "https://snl.no/Codex_Regius",
  },
  uvicUps: {
    label: "維多利亞大學：Codex Upsaliensis",
    url: "https://myndir.uvic.ca/CodUps.html",
  },
  kuWorm: {
    label: "哥本哈根大學：本月手稿 Codex Wormianus",
    url: "https://manuscript.ku.dk/motm/codex_wormianus/",
  },
  uuTraj: {
    label: "烏得勒支大學圖書館：Codex Trajectinus",
    url: "https://www.uu.nl/en/special-collections/collections/manuscripts/modern-manuscripts/the-codex-trajectinus-of-the-prose-edda",
  },
  adlHammer: {
    label: "ADL 仇恨符號資料庫：Thor's Hammer",
    url: "https://www.adl.org/resources/hate-symbol/thors-hammer",
  },
  adlOthala: {
    label: "ADL 仇恨符號資料庫：Othala rune",
    url: "https://www.adl.org/resources/hate-symbol/othala-rune",
  },
  adlValknot: {
    label: "ADL 仇恨符號資料庫：Valknot",
    url: "https://www.adl.org/resources/hate-symbol/valknot",
  },
  gizLoki: {
    label: "Gizmodo：洛基從北歐傳說到漫威（2021）",
    url: "https://gizmodo.com/how-loki-shapeshifted-from-nordic-folklore-to-a-marvel-1846953783",
  },
  utWagner: {
    label: "德州大學奧斯汀分校教學網頁：《指環》的文學來源",
    url: "https://www.laits.utexas.edu/wagner/ringsources/RingLiterarySources.htm",
  },
  citeGaiman: {
    label: "城邦讀書花園：《北歐眾神》（木馬文化，2017）",
    url: "https://www.cite.com.tw/book?id=73092",
  },
  andLarrington: {
    label: "大雁出版基地：《冰與火之北歐神話》（日出出版，2020）",
    url: "https://www.andbooks.com.tw/book_detail/2435",
  },
  booksHerrmann: {
    label: "博客來：《北歐神話學》（商周出版，2018）",
    url: "https://www.books.com.tw/products/0010783413",
  },
  doubanEdda: {
    label: "豆瓣讀書：《埃達》石琴娥、斯文譯（譯林出版社，2000）",
    url: "https://book.douban.com/subject/1448632/",
  },
} satisfies Record<string, Source>;
