import type { Source } from "../../types";

export const zw = (t: string, l?: string): Source => ({
  label: `中文維基百科：${l ?? t}`,
  url: `https://zh.wikipedia.org/zh-tw/${encodeURIComponent(t)}`,
});
/** 中文維基文庫 */
export const ws = (t: string, l?: string): Source => ({
  label: `維基文庫：${l ?? t}`,
  url: `https://zh.wikisource.org/zh-hant/${encodeURIComponent(t)}`,
});
const MOE =
  "https://dict.revised.moe.edu.tw/search.jsp?md=1&qMd=0&qCol=1&word=";
/** 教育部重編國語辭典修訂本 */
export const moe = (w: string): Source => ({
  label: `教育部《重編國語辭典修訂本》：${w}`,
  url: MOE + encodeURIComponent(w),
});
const REL = "https://religion.moi.gov.tw/Knowledge/Content?ci=2&cid=";
/** 內政部全國宗教資訊網 */
export const rel = (cid: number, name: string): Source => ({
  label: `全國宗教資訊網（內政部）：${name}`,
  url: REL + cid,
});
const PEDIA = "https://pedia.cloud.edu.tw/Entry/Detail/?title=";
/** 教育百科 */
export const pedia = (w: string): Source => ({
  label: `教育百科：${w}`,
  url: PEDIA + encodeURIComponent(w),
});

export const S = {
  lu: {
    label: "呂宗力〈盤古與中國的開闢神話〉，澳門《文化雜誌》第 105 期（2019）",
    url: "https://www.icm.gov.mo/rc/viewer/pdfViewerParts/10105/2556",
  },
  guizang: {
    label: "王寧〈傳本《歸藏》輯校〉，復旦大學出土文獻與古文字研究中心",
    url: "https://www.fdgwz.org.cn/Web/Show/1003",
  },
  maodun: {
    label: "澎湃新聞：茅盾與中國神話研究",
    url: "https://www.thepaper.cn/newsDetail_forward_16058016",
  },
  sinicaWu: {
    label: "中央研究院歷史文物陳列館：武氏祠畫像拓片（伏羲女媧）",
    url: "https://museum.sinica.edu.tw/collection/5/item/653/",
  },
  xiyou: {
    label: "暨南國際大學電子報：《西遊記》（2007）",
    url: "https://beaver.ncnu.edu.tw/projects/emag/article/200710/%E8%A5%BF%E9%81%8A%E8%A8%98.pdf",
  },
  yuXiyou: {
    label: "余國藩（Anthony C. Yu）論文，中研院史語所網站",
    url: "https://www1.ihp.sinica.edu.tw/storage/w2_file/1409FhVjiLG.pdf",
  },
  butian: {
    label: "國家文化記憶庫（文化部）：大福補天宮",
    url: "https://tcmb.culture.tw/zh-tw/detail?indexCode=Culture_Place&id=602940",
  },
  cihui: {
    label: "臺灣宗教文化地圖（內政部）：慈惠堂",
    url: "https://taiwangods.moi.gov.tw/html/landscape/1_0011.aspx?i=3",
  },
  nssdc: {
    label: "NASA NSSDC：Chronology of Lunar Exploration",
    url: "https://nssdc.gsfc.nasa.gov/planetary/lunar/lunartimeline.html",
  },
  nezha: {
    label: "NBC News（Reuters）：《哪吒 2》成為全球票房最高的動畫片（2025）",
    url: "https://www.nbcnews.com/news/world/chinese-film-nezha-2-becomes-worlds-highest-grossing-animated-movie-rcna192753",
  },
  wukong: {
    label: "Gulf News（AFP）：《黑神話：悟空》三天賣出一千萬套（2024）",
    url: "https://gulfnews.com/amp/gulfnews/technology/gaming/hit-chinese-video-game-black-myth-sells-10-million-copies-in-three-days-1.1724502887955",
  },
  ccu: {
    label: "中正大學校園電子報：嘉義吉聖宮",
    url: "https://enews.ccu.edu.tw/p/405-1089-65676,c178.php?Lang=zh-tw",
  },
  pediaMyth: {
    label: "教育百科：神話（《教育大辭書》）",
    url: "https://pedia.cloud.edu.tw/Entry/Detail/?title=%E7%A5%9E%E8%A9%B1",
  },
} satisfies Record<string, Source>;
