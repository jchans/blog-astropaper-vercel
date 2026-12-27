import type { Source } from "../../types";

const wiki = (lang: "en" | "zh", t: string, label?: string): Source => ({
  label: `${lang === "en" ? "英文" : "中文"}維基百科：${label ?? decodeURIComponent(t).replace(/_/g, " ")}`,
  url:
    lang === "zh"
      ? `https://zh.wikipedia.org/zh-tw/${t}`
      : `https://en.wikipedia.org/wiki/${t}`,
});
export const ew = (t: string, l?: string) => wiki("en", t, l);
export const zw = (t: string, l?: string) => wiki("zh", t, l);
const CAM = "https://d.lib.rochester.edu/camelot/";
const cam = (path: string, label: string, author?: string): Source => ({
  label: `Camelot Project（羅徹斯特大學）：${label}${author ? `（${author}）` : ""}`,
  url: CAM + path,
});
const gut = (id: number, label: string): Source => ({
  label: `古騰堡計畫：${label}`,
  url: `https://www.gutenberg.org/ebooks/${id}`,
});

export const S = {
  // 原典（公有領域英譯）
  giles: gut(
    37848,
    "Giles 編《Old English Chronicles》（Gildas、Nennius、蒙茅斯的傑佛瑞，Thompson 譯、Giles 修訂）"
  ),
  wace: gut(10472, "Eugene Mason 譯《Arthurian Chronicles》（Wace、Layamon）"),
  comfort: gut(
    831,
    "W. W. Comfort 譯 Chrétien de Troyes《Four Arthurian Romances》"
  ),
  malory1: gut(
    1251,
    "Malory《Le Morte d'Arthur》第一冊（Caxton 本，Pollard 編）"
  ),
  malory2: gut(1252, "Malory《Le Morte d'Arthur》第二冊"),
  mabin: gut(5160, "Charlotte Guest 譯《The Mabinogion》"),
  tennyson: gut(610, "Tennyson《Idylls of the King》"),

  // 研究和機構
  faq: cam(
    "text/frequently-asked-questions.html",
    "Frequently Asked Questions"
  ),
  ac: cam(
    "text/arthurian-references-in-annales-cambriae.html",
    "Annales Cambriae 裡的亞瑟",
    "Alan Lupack 譯"
  ),
  camGeo: cam("text/geoffrey.html", "Geoffrey of Monmouth"),
  camLay: cam("publication/layamons-brut.html", "Layamon's Brut"),
  camIdy: cam(
    "publication/idylls-of-the-king-1859-1885.html",
    "Idylls of the King"
  ),
  camCulhwch: cam(
    "text/collins-arthurian-court-list-in-culhwch-and-olwen.html",
    "Culhwch and Olwen 的亞瑟宮廷名單"
  ),
  roundTable: cam("theme/round-table.html", "Round Table", "Alan Lupack"),
  camelot: cam("theme/camelot.html", "Camelot", "Alan Lupack"),
  lady: cam("theme/lady-of-the-lake.html", "Lady of the Lake", "Jenny Boyar"),
  avalon: cam("theme/avalon.html", "Avalon", "Leila K. Norako"),
  swords: cam(
    "theme/Excalibur-and-sword-in-the-stone.html",
    "Excalibur and the Sword in the Stone",
    "Alan Lupack"
  ),
  bedivere: cam("theme/bedivere.html", "Bedivere"),
  tArthur: cam("theme/arthur.html", "Arthur", "Alan Lupack"),
  tGuinevere: cam("theme/guinevere.html", "Guinevere", "Alan Lupack"),
  tLancelot: cam("theme/lancelot.html", "Lancelot", "Alan Lupack"),
  tMerlin: cam("theme/merlin.html", "Merlin", "Alan Lupack"),
  tMorgan: cam("theme/morgan.html", "Morgan le Fay", "Leila K. Norako"),
  tMordred: cam("theme/mordred.html", "Mordred", "Emily Rebekah Huber"),
  tGawain: cam("theme/gawain.html", "Gawain", "Ryan Harper"),
  tTristan: cam("theme/tristanisolt.html", "Tristan and Isolt", "N. M. Heckel"),
  tGalahad: cam("theme/galahad.html", "Galahad", "Kara L. McShane"),
  tPerceval: {
    label: "Camelot Project（羅徹斯特大學）：Perceval（Kyle Ann Huskin）",
    url: "https://d.lib.rochester.edu/camelot-project/theme/perceval.html",
  },
  gododdin: {
    label: "英屬哥倫比亞大學 Siân Echard 課程頁：Y Gododdin",
    url: "https://faculty.arts.ubc.ca/sechard/492godo.htm",
  },
  bnfGraal: {
    label: "法國國家圖書館（BnF Essentiels）：Le Graal et sa quête",
    url: "https://essentiels.bnf.fr/fr/litterature/moyen-age-1/ed6c3713-b2d5-4b94-8cac-a35fbd9471b1-mythe-arthurien/article/5b08fd7a-10aa-4347-be36-f623b5bddf1c-graal-et-sa-quete",
  },
  uscBoron: {
    label: "南加州大學 Mysteries of the Grail：Robert de Boron",
    url: "https://scalar.usc.edu/works/mysteries-of-the-grail/robert-de-boron",
  },
  ehHistory: {
    label: "English Heritage：Tintagel Castle 的歷史",
    url: "https://www.english-heritage.org.uk/visit/places/tintagel-castle/history-and-legend/history/",
  },
  ehResearch: {
    label: "English Heritage：Tintagel Castle 的研究（Artognou 石）",
    url: "https://www.english-heritage.org.uk/visit/places/tintagel-castle/history-and-legend/history/research/",
  },
  readingMyths: {
    label: "雷丁大學 Glastonbury Abbey 考古計畫：Myths",
    url: "https://ourresearch.reading.ac.uk/glastonburyabbeyarchaeology/myths/",
  },
  readingCross: {
    label: "雷丁大學 Glastonbury Abbey 考古計畫：Arthurian myth",
    url: "https://ourresearch.reading.ac.uk/glastonburyabbeyarchaeology/digital/arthurs-tomb-c-1331/arthurian-myth/",
  },
  winchester: {
    label: "Historic Winchester：The Great Hall",
    url: "https://historicwinchester.co.uk/our-attractions/the-great-hall-with-westgate-museum/",
  },
  maloryProject: {
    label: "The Malory Project：Winchester 抄本",
    url: "http://www.maloryproject.com/winchester_more.php",
  },
  sggk: {
    label:
      "Database of Middle English Romance：Sir Gawain and the Green Knight",
    url: "https://www.middleenglishromance.org.uk/romances/sir-gawain-and-green-knight",
  },

  wHB: ew("Historia_Brittonum"),
  wGildas: ew("Gildas"),
  wExcalibur: ew("Excalibur"),
  wAC: ew("Annales_Cambriae"),
  wWinCastle: ew("Winchester_Castle"),
  wBeardsley: ew("Aubrey_Beardsley"),
} satisfies Record<string, Source>;
