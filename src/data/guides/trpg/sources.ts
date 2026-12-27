import type { Source } from "../types";

const wiki = (
  lang: "ja" | "en" | "zh" | "fr" | "sv" | "pl" | "de",
  t: string,
  label?: string
): Source => ({
  label: `${{ ja: "日文", en: "英文", zh: "中文", fr: "法文", sv: "瑞典文", pl: "波蘭文", de: "德文" }[lang]}維基百科：${label ?? decodeURIComponent(t).replace(/_/g, " ")}`,
  url:
    lang === "zh"
      ? `https://zh.wikipedia.org/zh-tw/${t}`
      : `https://${lang}.wikipedia.org/wiki/${t}`,
});
export const ew = (t: string, l?: string) => wiki("en", t, l);
export const jw = (t: string, l?: string) => wiki("ja", t, l);
export const zw = (t: string, l?: string) => wiki("zh", t, l);
export const fw = (t: string, l?: string) => wiki("fr", t, l);
export const sw = (t: string, l?: string) => wiki("sv", t, l);
export const pw = (t: string, l?: string) => wiki("pl", t, l);

export const S = {
  bnf: {
    label: "法國國家圖書館：D&D，當兵棋遇上奇幻",
    url: "https://fantasy.bnf.fr/en/understand/dungeons-dragons-when-wargames-are-inspired-fantasy/",
  },
  umsl: {
    label: "密蘇里大學聖路易分校圖書館：TTRPG 指南",
    url: "https://libguides.umsl.edu/ttrpg",
  },
  txst: {
    label: "德州州立大學圖書館：TTRPG 指南",
    url: "https://guides.library.txstate.edu/ttrpg",
  },
  wsl: {
    label: "華盛頓州立圖書館：TTRPGs for All",
    url: "https://washstatelib.libguides.com/ttrpg4all/trainings",
  },
  cnbcCR: {
    label: "CNBC：Critical Role 帶動 D&D 復興（2020-03-14）",
    url: "https://www.cnbc.com/2020/03/14/critical-role-helped-spark-a-dungeons-dragons-renaissance.html",
  },
  cnbcOGL: {
    label: "CNBC：Hasbro 延後新授權條款（2023-01-13）",
    url: "https://www.cnbc.com/2023/01/13/hasbro-delays-new-dungeons-dragons-licensing-rules.html",
  },
  gizOGL: {
    label: "Gizmodo：OGL 發表取消、Paizo 宣布新授權（2023-01-12）",
    url: "https://gizmodo.com/dungeons-dragons-ogl-announcement-wizards-of-the-coast-1849981365",
  },
  ddbOGL: {
    label: "D&D Beyond：OGL 1.0a 不變、SRD 改用創用 CC（2023-01-27）",
    url: "https://www.dndbeyond.com/posts/1439-ogl-1-0a-creative-commons",
  },
  tgnORC: {
    label: "Tabletop Gaming News：ORC 授權最終版（2023-06-30）",
    url: "https://www.tabletopgamingnews.com/final-version-of-the-open-rpg-creative-license-released-by-paizo/",
  },
  icvAvatar: {
    label: "ICv2：Avatar Legends 募資破 950 萬美元（2021）",
    url: "https://icv2.com/articles/news/view/49234/avatar-legends-rpg-kickstarter-campaign-rakes-over-9-5-million",
  },
  icvCosmere: {
    label:
      "ICv2：Cosmere RPG 成為 Kickstarter 募資最多的桌上遊戲（2024-09-09）",
    url: "https://icv2.com/articles/news/view/57734/cosmere-rpg-is-most-funded-tabletop-game-kickstarter",
  },
  tgNeon: {
    label: "Tabletop Gaming：Neon Odyssey 成為募資最多的 TRPG（2026-06-04）",
    url: "https://www.tabletopgaming.co.uk/news/neon-odyssey-most-funded-ttrpg-kickstarter-ever/",
  },
  icv2015: {
    label: "ICv2：2015 年北美 hobby games 市場",
    url: "https://icv2.com/articles/news/view/35150/hobby-games-market-nearly-1-2-billion",
  },
  icv2019: {
    label: "ICv2：2019 年北美 hobby games 市場",
    url: "https://icv2.com/articles/markets/view/46196/hobby-game-sales-hit-1-675-billion-2019",
  },
  icv2022: {
    label: "ICv2：2022 年北美 hobby games 市場",
    url: "https://icv2.com/articles/markets/view/54762/hobby-game-sales-up-7-2022",
  },
  icv2023: {
    label: "ICv2：2023 年北美 hobby games 市場",
    url: "https://icv2.com/articles/markets/view/56589/hobby-game-sales-eke-out-tough-win-2023",
  },
  icv2024: {
    label: "ICv2：2024 年北美 hobby games 市場",
    url: "https://icv2.com/articles/markets/view/59119/2024-was-year-stabilization-hobby-games-market",
  },
  origins: {
    label: "Origins Awards 官方網站",
    url: "https://www.originsawards.net/",
  },
  // 日本
  dengekiLodoss: {
    label: "電撃オンライン：《ロードス島戦記》的起點",
    url: "https://dengekionline.com/articles/36846/",
  },
  fg4Mizuno: {
    label: "4Gamer.net：水野良訪談（2018-12-26）",
    url: "https://www.4gamer.net/games/999/G999905/20181226095/",
  },
  kadoCoC2019: {
    label: "KADOKAWA：新クトゥルフ神話TRPG 發售（2019）",
    url: "https://www.kadokawa.co.jp/topics/3636/",
  },
  kadoCoC2022: {
    label: "KADOKAWA：克蘇魯神話 TRPG 相關書籍累計 110 萬冊（2022-07-27）",
    url: "https://www.kadokawa.co.jp/topics/8128/",
  },
  sparkCoC: {
    label: "Game*Spark：克蘇魯神話 TRPG 在日本（2025-10-24）",
    url: "https://www.gamespark.jp/article/2025/10/24/158726.html",
  },
  kaiyou: {
    label: "KAI-YOU Premium：まにむ的 CoC 影片",
    url: "https://premium.kai-you.net/article/725",
  },
  dengekiManimu: {
    label: "電撃オンライン：影片播放超過 500 萬次（2024-07）",
    url: "https://dengekionline.com/article/202407/10471",
  },
  fg4Ccfolia: {
    label: "4Gamer.net：CCFOLIA 訪談（2023-04-07）",
    url: "https://www.4gamer.net/games/487/G048727/20230407028/",
  },
  fg4Emo: {
    label: "4Gamer.net：エモクロアTRPG（2021-12-07）",
    url: "https://www.4gamer.net/games/608/G060822/20211207001/",
  },
  insane: {
    label: "新紀元社：インセイン",
    url: "https://www.shinkigensha.co.jp/book/978-4-7753-1176-9/",
  },
  gmReport: {
    label: "ゲームマーケット：開催データ",
    url: "https://gamemarket.jp/report",
  },
  // 台灣
  gbDnd3: {
    label: "Google 圖書：龍與地下城 怪物圖鑑（第三波，2002）",
    url: "https://books.google.com.tw/books/about/%E9%BE%8D%E8%88%87%E5%9C%B0%E4%B8%8B%E5%9F%8E.html?id=_qX6tgAACAAJ&redir_esc=y",
  },
  cite35: {
    label: "城邦：龍與地下城 玩者手冊 3.5 版（奇幻基地）",
    url: "https://www.cite.com.tw/book?id=12004",
  },
  sanmin35: {
    label: "三民網路書店：龍與地下城 玩者手冊 3.5 版",
    url: "https://www.sanmin.com.tw/product/index/000505230",
  },
  okapi: {
    label:
      "博客來 OKAPI：台灣角川輕小說《我就是要玩TRPG！異端法庭閃邊去》宣傳文（2016-03-09）",
    url: "https://okapi.books.com.tw/article/8498",
  },
  arcCoC: {
    label: "Arclight 中文官方網站：克蘇魯的呼喚年表",
    url: "https://www.arclight.co.jp/cn/coc/index.php?page=map&id=01",
  },
  darkelfCoC: {
    label: "桌遊黑白講（blog）：克蘇魯的呼喚起始組合預購（2020-07-28）",
    url: "https://darkelfbg.blogspot.com/2020/07/728-steven-universe-beach-palooza-card.html",
  },
  punchCoC: {
    label: "桌遊店 blog：克蘇魯的呼喚起始組合繁體中文版開箱（2021-01-06）",
    url: "https://punchboardgame.pixnet.net/blog/posts/9556547036",
  },
  geekShadow: {
    label: "Geek Native：Shadowdark 免費入門版（2022）",
    url: "https://www.geeknative.com/149053/free-to-download-136-page-shadowdark-quickstart-set/",
  },
  doujinTaipei: {
    label: "台灣同人誌中心：台北地城的冒險者們",
    url: "https://www.doujin.com.tw/books/info/60401",
  },
  trpgTw: {
    label: "臺灣桌上角色扮演遊戲協會（KKTIX）",
    url: "https://trpgtaiwan.kktix.cc/",
  },
  udnVL: {
    label: "聯合新聞網遊戲角落：台灣 TRPG 協會線上企劃（2025-12-01）",
    url: "https://game.udn.com/game/story/122089/9175164",
  },
  gbVL2: {
    label: "遊戲基地：VirtualLive TRPG 線上推廣企劃 02（2026-10-22）",
    url: "https://news.gamebase.com.tw/news/detail/99441769",
  },
  fes2026: {
    label: "Accupass：2026 TRPG FES. 桌上角色扮演嘉年華",
    url: "https://www.accupass.com/event/2603191209191161308510",
  },
  ccuNews: {
    label: "中正E報：TRPG 報導（2023-04-16）",
    url: "https://enews.ccu.edu.tw/p/405-1089-39156,c179.php?Lang=zh-tw",
  },
  // 其他國家
  spiel2025: {
    label: "SPIEL 官方新聞稿（2025-10-27）",
    url: "https://spiel-essen.de/de/presse?id=303&view=article",
  },
  invenCoC: {
    label: "Inven：克蘇魯的呼喚韓文版募資（2016-06-27）",
    url: "https://www.inven.co.kr/webzine/news/?news=159059&site=genesis4",
  },
  gcoresCoC: {
    label: "機核網（投稿）：克蘇魯的呼喚中文版出版（2020-07-22）",
    url: "https://www.gcores.com/articles/126699",
  },
  paperKhan: {
    label: "澎湃新聞（轉載虎嗅）：跑團在中國（2023-03-14）",
    url: "https://www.thepaper.cn/newsDetail_forward_22203424",
  },
  xinhuaGlobe: {
    label: "新華網《環球》：跑團升溫（2023-05-11）",
    url: "http://www.xinhuanet.com/globe/2023-05/11/c_1310715931.htm",
  },
  // OSR
  primer: {
    label:
      "Matthew Finch：A Quick Primer for Old School Gaming（2008，第三方轉載 PDF）",
    url: "https://spartans.org.uk/wp-content/uploads/2013/08/quick_primer_for_old_school_gaming.pdf",
  },
  primer2024: {
    label: "Mythmere Games：Quick Primer for Old School Gaming（2024，免費）",
    url: "https://www.mythmeregames.com/products/quick-primer-for-old-school-gaming-pdf-free",
  },
  primerLulu: {
    label: "Lulu：Quick Primer for Old School Gaming（2008-07-09）",
    url: "https://www.lulu.com/shop/matthew-finch/quick-primer-for-old-school-gaming/ebook/product-1qm8y7m.html",
  },
  principia: {
    label: "Principia Apocrypha",
    url: "https://lithyscaphe.blogspot.com/p/principia-apocrypha.html",
  },
  grognardia2026: {
    label: "Grognardia：Reconsiderations: Old School（2026-06）",
    url: "https://grognardia.blogspot.com/2026/06/reconsiderations-old-school.html",
  },
  ruckerworks: {
    label: "Ruckerworks（個人 blog）：5e D&D 和 OSR 的比較（2025-05）",
    url: "https://ruckerworks.com/2025/05/a-comparison-between-5e-dd-and-osr/",
  },
  osric: { label: "OSRIC 官方網站", url: "https://osricrpg.com/" },
  ose: {
    label: "Necrotic Gnome（Old-School Essentials）",
    url: "https://necroticgnome.com/",
  },
  shadowdark: {
    label: "The Arcane Library：Shadowdark RPG",
    url: "https://www.thearcanelibrary.com/pages/shadowdark",
  },
  morkborg: { label: "MÖRK BORG 官方網站", url: "https://morkborg.com/" },
  knave: {
    label: "Questing Beast：Knave（itch.io）",
    url: "https://questingbeast.itch.io/knave",
  },
  cairn: { label: "Cairn 官方網站", url: "https://cairnrpg.com/" },
  bastionland: {
    label: "Bastionland（Chris McDowall 的 blog）",
    url: "https://www.bastionland.com/",
  },
  // 開始玩
  fateSrd: { label: "Fate SRD（CC BY 3.0）", url: "https://fate-srd.com/" },
  ddbFree: {
    label: "D&D Beyond：Free Rules",
    url: "https://www.dndbeyond.com/sources/dnd/free-rules",
  },
} satisfies Record<string, Source>;
