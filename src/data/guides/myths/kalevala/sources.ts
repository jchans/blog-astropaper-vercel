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

export const S = {
  kirby1: {
    label:
      "W. F. Kirby 英譯《Kalevala, the Land of the Heroes》第一冊（1907，古騰堡計畫）",
    url: "https://www.gutenberg.org/ebooks/25953",
  },
  kirby2: {
    label:
      "W. F. Kirby 英譯《Kalevala, the Land of the Heroes》第二冊（1907，古騰堡計畫）",
    url: "https://www.gutenberg.org/ebooks/33089",
  },
  process: {
    label: "芬蘭卡勒瓦拉學會：Elias Lönnrot's Kalevala process",
    url: "https://kalevalaseura.fi/en/elias-lonnrots-kalevala-process/",
  },
  life: {
    label: "芬蘭卡勒瓦拉學會：Elias Lönnrot 1802–1884（年表）",
    url: "https://kalevalaseura.fi/en/elias-lonnrot-1802-1884/",
  },
  singers: {
    label: "芬蘭卡勒瓦拉學會：The singers",
    url: "https://kalevalaseura.fi/en/the-singers",
  },
  kirbyK: {
    label: "芬蘭卡勒瓦拉學會（Kalevala in the world）：W. F. Kirby",
    url: "https://kalevalamaailmalla.kalevalaseura.fi/en/w-f-kirby",
  },
  crawford: {
    label:
      "芬蘭卡勒瓦拉學會（Kalevala in the world）：John Martin Crawford 1888",
    url: "https://kalevalamaailmalla.kalevalaseura.fi/en/john-martin-crawford-1888",
  },
  harvilahti: {
    label: "Folklore Fellows：The five performances of the Kalevala",
    url: "https://www.folklorefellows.fi/the-five-performances-of-the-kalevala",
  },
  juminkeko: {
    label: "Juminkeko 基金會：Lönnrot 的採集旅行",
    url: "https://www.juminkeko.fi/en/folklore/lonnrotin-matkat",
  },
  finland: {
    label: "This is Finland（芬蘭外交部）：Kalevala",
    url: "https://finland.fi/?p=3399",
  },
  inkila: {
    label:
      "Arvo Inkilä〈Maailman synty ja elämän alku Kalevalan mukaan〉，收在《Kalevala Suomen kansan hengentuotteena》（1910，古騰堡計畫，芬蘭文）",
    url: "https://www.gutenberg.org/ebooks/72027",
  },
  kallio: {
    label:
      "Kallio、Janicki、Mäkelä、Sarv〈Recognising Intertextuality in the Digital Corpus of Finnic Oral Poetry〉（2022，PDF）",
    url: "https://ceur-ws.org/Vol-3232/paper26.pdf",
  },
  frog: {
    label:
      "Frog〈From Proto-Germanic *þur(i)saz to Karelian Iku Turso〉（RMN Newsletter 17，赫爾辛基大學，PDF）",
    url: "https://www.helsinki.fi/assets/drupal/2023-12/RMN17a_2_Frog.pdf",
  },
  lindow: {
    label:
      "John Lindow〈Comparing Balto-Finnic and Nordic Mythologies〉（哈佛大學 Center for Hellenic Studies）",
    url: "https://www-current.chs.harvard.edu/chapter/john-lindow-comparing-balto-finnic-and-nordic-mythologies",
  },
  sibKullervo: {
    label: "Sibelius 學會：Kullervo, Op. 7",
    url: "https://sibelius.klubi.fi/english/musiikki/ork_kullervo.htm",
  },
  sibLemminkainen: {
    label: "Sibelius 學會：Lemminkäinen Suite, Op. 22",
    url: "https://sibelius.klubi.fi/english/musiikki/ork_lemminkainen.htm",
  },
  tolkienAuden: {
    label: "托爾金遺產會：致 W. H. Auden 的信（1955 年 6 月 7 日）",
    url: "https://www.tolkienestate.com/letters/letter-to-the-poet-w-h-auden-7-jun-1955/",
  },
  tolkienBretherton: {
    label: "托爾金遺產會：致 Christopher Bretherton 的信（1964 年 7 月 16 日）",
    url: "https://www.tolkienestate.com/letters/letter-to-christopher-bretherton-a-reader-16-july-1964/",
  },
  almanac: {
    label: "赫爾辛基大學曆書：Flag days in Finland",
    url: "https://almanakka.helsinki.fi/en/flag-days-and-holidays/flag-days-in-finland/",
  },
  wKalevalaDay: ew("Kalevala_Day"),
  wIlmatar: ew("Ilmatar"),
  wKullervoStory: ew("The_Story_of_Kullervo"),
  wKalevala: ew("Kalevala"),
  wKullervo: ew("Kullervo"),
} satisfies Record<string, Source>;
