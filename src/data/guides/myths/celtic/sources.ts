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
const guest = (part: string, label: string): Source => ({
  label: `Charlotte Guest 英譯《The Mabinogion》（1877）：${label}（維基文庫）`,
  url: `https://en.wikisource.org/wiki/The_Mabinogion_(Guest_1877)${part}`,
});

export const S = {
  // 原典（公有領域英譯）
  cmt: {
    label:
      "CELT：Cath Maige Tuired（第二次 Mag Tuired 戰役），Whitley Stokes 英譯（1891）",
    url: "https://celt.ucc.ie/published/T300011.html",
  },
  finn: {
    label: "CELT：The Boyish Exploits of Finn（芬恩少年事蹟），Kuno Meyer 英譯",
    url: "https://celt.ucc.ie/published/T303023.html",
  },
  lir: {
    label:
      "CELT：Oidheadh Chloinne Lir（李爾的孩子），Eugene O'Curry 英譯（1863）",
    url: "https://celt.ucc.ie/published/T300014.html",
  },
  deirdre: {
    label: "CELT：Longes mac nUislenn（烏斯涅之子的流亡）導言",
    url: "https://celt.ucc.ie/published/T301020B.html",
  },
  lnh: {
    label: "CELT：Lebor na hUidre（褐牛之書）",
    url: "https://celt.ucc.ie/published/G301900.html",
  },
  gregory: {
    label:
      "Lady Gregory《Gods and Fighting Men》（1904），第十一卷 Oisin and Patrick（古騰堡計畫）",
    url: "https://www.gutenberg.org/files/14465/14465-h/14465-h.htm",
  },
  caesar1: {
    label: "凱撒《高盧戰記》1.1，McDevitte 與 Bohn 英譯（MIT Classics）",
    url: "https://classics.mit.edu/Caesar/gallic.1.1.html",
  },
  caesar6: {
    label: "凱撒《高盧戰記》6.13–6.18，McDevitte 與 Bohn 英譯（MIT Classics）",
    url: "https://classics.mit.edu/Caesar/gallic.6.6.html",
  },
  lucan: {
    label: "盧坎《內戰記》卷一，Edward Ridley 英譯（1896，維基文庫）",
    url: "https://en.wikisource.org/wiki/The_Pharsalia_of_Lucan_(Ridley)/Book_1",
  },
  guestIdx: guest("", "目錄"),
  pwyll: guest("/Pwyll_Prince_of_Dyved", "Pwyll Prince of Dyved"),
  branwen: guest(
    "/Branwen_the_Daughter_of_Llyr",
    "Branwen the Daughter of Llyr"
  ),
  manawydan: guest("/Manawyddan_the_Son_of_Llyr", "Manawyddan the Son of Llyr"),
  math: guest("/Math_the_Son_of_Mathonwy", "Math the Son of Mathonwy"),
  culhwch: guest("/Kilhwch_and_Olwen", "Kilhwch and Olwen"),
  taliesin: guest("/Taliesin", "Taliesin"),

  // 研究和機構
  poppe: {
    label:
      "Erich Poppe, Of Cycles and Other Critical Matters（劍橋大學 ASNC 系，2008，PDF）",
    url: "https://www.asnc.cam.ac.uk/publications/Quiggin/ECQ%20Vol%209%202008%20Poppe.pdf",
  },
  natmus: {
    label: "丹麥國家博物館：The Gundestrup Cauldron",
    url: "https://en.natmus.dk/historical-knowledge/denmark/prehistoric-period-until-1050-ad/the-early-iron-age/the-gundestrup-cauldron/",
  },
  jesus: {
    label: "牛津大學耶穌學院：Manuscripts（赫傑斯特紅書）",
    url: "https://www.jesus.ox.ac.uk/about-jesus-college/history/libraries-and-archives/manuscripts/",
  },
  dwbGuest: {
    label: "威爾斯人物辭典：Charlotte Guest",
    url: "https://biography.wales/article/s-GUES-ELI-1812.html",
  },
  dwbIolo: {
    label: "威爾斯人物辭典：Edward Williams（Iolo Morganwg）",
    url: "https://biography.wales/article/s-WILL-EDW-1747",
  },
  eisteddfod: {
    label: "威爾斯國家藝文節：Gorsedd Cymru",
    url: "https://eisteddfod.wales/gorsedd-cymru",
  },
  ioloProject: {
    label: "威爾斯大學：Iolo Morganwg and the Romantic Tradition in Wales",
    url: "https://www.iolomorganwg.wales.ac.uk/dylanwad-bardism.php",
  },
  yale: {
    label: "耶魯大學出版社：Ronald Hutton《Blood and Mistletoe》簡介",
    url: "https://yalebooks.yale.edu/book/9780300267754/blood-and-mistletoe/",
  },
  uwpTriads: {
    label: "威爾斯大學出版社：Trioedd Ynys Prydein（Rachel Bromwich 編）",
    url: "https://www.uwp.co.uk/book/trioedd-ynys-prydein/",
  },

  // 維基百科（線索，附它引用的研究）
  wCelticLang: ew("Celtic_languages"),
  wIrish: ew("Irish_mythology"),
  wLge: ew("Lebor_Gab%C3%A1la_%C3%89renn", "Lebor Gabála Érenn"),
  wTdd: ew("Tuatha_D%C3%A9_Danann", "Tuatha Dé Danann"),
  wCmt: ew("Cath_Maige_Tuired"),
  wTain: ew("T%C3%A1in_B%C3%B3_C%C3%BAailnge", "Táin Bó Cúailnge"),
  wCu: ew("C%C3%BA_Chulainn", "Cú Chulainn"),
  wMor: ew("The_Morr%C3%ADgan", "The Morrígan"),
  wBrigid: ew("Brigid"),
  wOisin: ew("Ois%C3%ADn", "Oisín"),
  wLir: ew("Children_of_Lir"),
  wLeinster: ew("Book_of_Leinster"),
  wLnh: ew("Lebor_na_hUidre"),
  wYbl: ew("Yellow_Book_of_Lecan"),
  wWhite: ew("White_Book_of_Rhydderch"),
  wMab: ew("Mabinogion"),
  wCulhwch: ew("Culhwch_and_Olwen"),
  wTaliesinBook: ew("Book_of_Taliesin"),
  wTriads: ew("Welsh_Triads"),
  wAnnwn: ew("Annwn"),
  wPillar: ew("Pillar_of_the_Boatmen"),
  wLugus: ew("Lugus"),
  wEpona: ew("Epona"),
  wGundestrup: ew("Gundestrup_cauldron"),
  wSamhain: ew("Samhain"),
  wHalloween: ew("Halloween"),
  wWhiteGoddess: ew("The_White_Goddess"),
  wOgham: ew("Ogham"),
  wIolo: ew("Iolo_Morganwg"),
} satisfies Record<string, Source>;
