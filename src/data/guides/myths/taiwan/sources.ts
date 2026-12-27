import type { Source } from "../../types";

/** 原住民族委員會「原住民族16族簡介」各族頁 */
export const cip = (name: string, url: string): Source => ({
  label: `原住民族委員會：${name}`,
  url,
});
export const CIP = {
  amis: cip(
    "阿美族",
    "https://www.cip.gov.tw/zh-tw/tribe/grid-list/DBADF0287998968BD0636733C6861689/info.html?cumid=8F19BF08AE220D65"
  ),
  atayal: cip(
    "泰雅族",
    "https://www.cip.gov.tw/zh-tw/tribe/grid-list/8C87B4AF56B788EED0636733C6861689/info.html?cumid=8F19BF08AE220D65"
  ),
  paiwan: cip(
    "排灣族",
    "https://www.cip.gov.tw/zh-tw/tribe/grid-list/67E3CC5AE2F10A8BD0636733C6861689/info.html?cumid=8F19BF08AE220D65"
  ),
  bunun: cip(
    "布農族",
    "https://www.cip.gov.tw/zh-tw/tribe/grid-list/F39C8394699DD2D6D0636733C6861689/info.html?cumid=8F19BF08AE220D65"
  ),
  puyuma: cip(
    "卑南族",
    "https://www.cip.gov.tw/zh-tw/tribe/grid-list/913F9B9D35D49AC3D0636733C6861689/info.html?cumid=8F19BF08AE220D65"
  ),
  rukai: cip(
    "魯凱族",
    "https://www.cip.gov.tw/zh-tw/tribe/grid-list/409F703B4E592A82D0636733C6861689/info.html?cumid=8F19BF08AE220D65"
  ),
  tsou: cip(
    "鄒族",
    "https://www.cip.gov.tw/zh-tw/tribe/grid-list/AE6EE12F5F284D59D0636733C6861689/info.html?cumid=8F19BF08AE220D65"
  ),
  saisiyat: cip(
    "賽夏族",
    "https://www.cip.gov.tw/zh-tw/tribe/grid-list/8DF9561F4FCC6AF4D0636733C6861689/info.html?cumid=8F19BF08AE220D65"
  ),
  yami: cip(
    "雅美族",
    "https://www.cip.gov.tw/zh-tw/tribe/grid-list/5839F78F6C869EE4D0636733C6861689/info.html?cumid=8F19BF08AE220D65"
  ),
  thau: cip(
    "邵族",
    "https://www.cip.gov.tw/zh-tw/tribe/grid-list/3343FD21497CA007D0636733C6861689/info.html?cumid=8F19BF08AE220D65"
  ),
  kavalan: cip(
    "噶瑪蘭族",
    "https://www.cip.gov.tw/zh-tw/tribe/grid-list/7088C08FB51F3383D0636733C6861689/info.html?cumid=8F19BF08AE220D65"
  ),
  truku: cip(
    "太魯閣族",
    "https://www.cip.gov.tw/zh-tw/tribe/grid-list/F0736660B8023670D0636733C6861689/info.html?cumid=8F19BF08AE220D65"
  ),
  sakizaya: cip(
    "撒奇萊雅族",
    "https://www.cip.gov.tw/zh-tw/tribe/grid-list/588FAD20D4E16D65D0636733C6861689/info.html?cumid=8F19BF08AE220D65"
  ),
  seediq: cip(
    "賽德克族",
    "https://www.cip.gov.tw/zh-tw/tribe/grid-list/F35F3EBC7CE2E1BCD0636733C6861689/info.html?cumid=8F19BF08AE220D65"
  ),
  hlaalua: cip(
    "拉阿魯哇族",
    "https://www.cip.gov.tw/zh-tw/tribe/grid-list/DE7E75BDD1F53F90D0636733C6861689/info.html?cumid=8F19BF08AE220D65"
  ),
  kanakanavu: cip(
    "卡那卡那富族",
    "https://www.cip.gov.tw/zh-tw/tribe/grid-list/91A2A514F76BAEACD0636733C6861689/info.html?cumid=8F19BF08AE220D65"
  ),
};
const KIDS = "https://www.cip.gov.tw/kids/zh-tw/menu/data-list/";
const kids = (name: string, id: string): Source => ({
  label: `原住民族委員會兒童網：${name}`,
  url: `${KIDS}${id}-info.html`,
});

export const S = {
  list16: {
    label: "原住民族委員會：原住民族16族簡介",
    url: "https://www.cip.gov.tw/zh-tw/tribe/grid-list/index.html?cumid=8F19BF08AE220D65",
  },
  ey2014: {
    label:
      "行政院新聞稿：拉阿魯哇族及卡那卡那富族成為第15族、第16族（2014-06-26）",
    url: "https://www.ey.gov.tw/Page/9277F759E41CCD91/66709823-8a18-4895-b9e9-d95ef0a324f3",
  },
  aya: {
    label:
      "中研院民族所「阿美族、雅美族口語傳說採錄翻譯」：台東真柄01 洪水世界",
    url: "https://aya.ioe.sinica.edu.tw/index.php/Frontend/loreDetail/222",
  },
  nmpFu: {
    label:
      "國立臺灣史前文化博物館電子報 524 期：傅鳳琴〈臺灣原住民族的人類起源傳說〉",
    url: "https://icloud.nmp.gov.tw/Library/EPaperContent?a=212&id=312&nid=1180",
  },
  gulou: {
    label:
      "國家文化記憶庫／數位典藏：高芳逢耆老訪談（古樓部落的起源與傳說，2009）",
    url: "https://catalog.digitalarchives.tw/item/00/45/b9/27.html",
  },
  kidsBunun: kids("布農族", "FF8E0A73EBC8DFA24E66F0E927324A87"),
  ysnp: {
    label: "玉山國家公園管理處：神話",
    url: "https://www.ysnp.gov.tw/StaticPage/Myth",
  },
  kidsPuyuma: kids(
    "卑南族「石生」和「竹生」傳說",
    "FF8E0A73EBC8DFA2D8ACCE195A05047E"
  ),
  ipPuyuma: {
    label: "臺灣原住民族事典：南王系統／竹生系統（陳文德）",
    url: "https://indigenapedia-alcd.nccu.edu.tw/detail?cat=32&id=11826&race=0&search=&writer=",
  },
  haocha: {
    label: "國家文化記憶庫：雲豹的傳人（屏東縣政府文化處）",
    url: "https://tcmb.culture.tw/zh-tw/detail?indexCode=Culture_Invisible&id=594511",
  },
  chashan: {
    label: "部落e樂園 茶山部落：故事傳說",
    url: "https://www.e-tribe.org.tw/cayamavana/?page_id=51",
  },
  saisiyat: {
    label: "國家文化記憶庫：賽夏族起源傳說：截屍化人（苗栗縣政府）",
    url: "https://tcmb.culture.tw/zh-tw/detail?indexCode=Culture_Invisible&id=258653",
  },
  wumao: {
    label: "國家文化記憶庫：武茂說故事──創世神話（2019）",
    url: "https://tcmb.culture.tw/zh-tw/detail?indexCode=Culture_Media&id=178604",
  },
  boch: {
    label: "文化部文化資產局：賽夏族矮靈祭",
    url: "https://twh.boch.gov.tw/non_material/intro.aspx?id=749",
  },
  nmp208: {
    label:
      "史前館電子報 208 期：楊政賢〈如何「災難」、怎樣「神話」？〉（2011）",
    url: "https://beta.nmp.gov.tw/enews/no208/page_02.html",
  },
  insight25: {
    label:
      "原視界（原住民族文化事業基金會）：〈從前從前 我們也曾射下好多太陽〉（2018）",
    url: "https://insight.ipcf.org.tw/article/25",
  },
  kidsThau: kids("邵族", "FF8E0A73EBC8DFA26FEA09499C50A842"),
  lym: {
    label: "蘭陽博物館電子報 122 期（摘自陳淑華《噶瑪蘭族》）",
    url: "https://www.lym.gov.tw/ch/collection/epaper/epaper-detail/53c25b1c-ffd3-11ea-94d3-2760f1289ae7/",
  },
  ipcfTruku: {
    label: "原住民族文化事業基金會新聞：太魯閣族始祖石生說（2020）",
    url: "https://www.ipcf.org.tw/zh-TW/News/Detail?newsId=20200827155654195",
  },
  ipSakizaya: {
    label: "臺灣原住民族事典：撒奇萊雅族",
    url: "https://indigenapedia-alcd.nccu.edu.tw/detail?id=11732&search=&cat=32&race=0&writer=",
  },
  kidsSakizaya: kids("撒奇萊雅族洪水傳奇", "FF8E0A73EBC8DFA2B21944CE3FDD5F08"),
  kidsSeediq: kids("賽德克族白石傳說", "FF8E0A73EBC8DFA285F6CC6E744615B4"),
  hlaaluaPdf: {
    label: "拉阿魯哇族族群簡介（郭基鼎撰，2014 審查）",
    url: "https://www.hwuri.taichung.gov.tw/media/371101/71028637139.pdf",
  },
  kanaPdf: {
    label: "卡那卡那富族族群簡介（孔賢傑撰，2015 審查）",
    url: "https://www.hdaan.taichung.gov.tw/media/371102/710286373281.pdf",
  },
  sayama: {
    label: "中研院民族所《蕃族調查報告書》第五冊編序（呂心純，2012）",
    url: "https://ianthro.ioe.sinica.edu.tw/wp-content/uploads/2012/07/%E7%AC%AC%E4%BA%94%E5%86%8A%E7%B7%A8%E5%BA%8F.pdf",
  },
  sayama4: {
    label: "中研院民族所《蕃族調查報告書》第四冊編序（劉璧榛，2011）",
    url: "https://www.ioe.sinica.edu.tw/WebTools/FilesDownload.ashx?Siteid=530167135246736660&Menuid=530167136406372131&fd=ResearcherPublication&Pname=2011%E8%95%83%E6%97%8F%E5%A0%B1%E5%91%8A%E6%9B%B8%E7%B7%A8%E5%BA%8F+iii-+viii+.pdf",
  },
  ogawa: {
    label: "陳文之〈「梳理」與「原貌」〉，政治大學機構典藏",
    url: "https://ah.lib.nccu.edu.tw/bitstream/140.119/110392/1/06.pdf",
  },
  law: {
    label: "全國法規資料庫：原住民族傳統智慧創作保護條例",
    url: "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0130021",
  },
  law16: {
    label: "全國法規資料庫：原住民族傳統智慧創作保護條例 第 16 條",
    url: "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0130021&flno=16",
  },
  titic: {
    label:
      "政府資料開放平台：原住民族傳統智慧創作專用權登記總表（原民會，2024-07-18 上架，95 項）",
    url: "https://data.gov.tw/dataset/137779",
  },
  titicCsv: {
    label: "同上，CSV 原始檔",
    url: "https://data.cip.gov.tw/API/v1/dump/datastore/A53000000A-110023-003",
  },
  ntuLiu: {
    label:
      "劉璧榛〈從祭儀到劇場、文創與文化資產〉，《考古人類學刊》80 期（2014）",
    url: "http://homepage.ntu.edu.tw/~anthro/download/journal/80-5.pdf",
  },
  pingpuLaw: {
    label: "全國法規資料庫：平埔原住民族群身分法",
    url: "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0130053",
  },
  cons: {
    label: "憲法法庭 111 年憲判字第 17 號判決",
    url: "https://cons.judicial.gov.tw/docdata.aspx?fid=38&id=310021",
  },
  eySiraya: {
    label: "行政院新聞：西拉雅族核定為臺灣原住民族（2026-07-30）",
    url: "https://www.ey.gov.tw/Page/9277F759E41CCD91/b0fda7dc-8875-40bd-af09-b3b0b0e02bcd",
  },
  cipPingpu: {
    label: "原住民族委員會新聞稿（2025-10-28）",
    url: "https://www.cip.gov.tw/data/news/202510/T-44934149.pdf?s=A78EB5DB79FD7BBB&c=7A6FD3AD8D9C239019510075FE9F96C5&fn=C2A9E6D0ACD3B6CEDCD60A7F7461FC8395F0B5E06D61F7B46650D72E0C971224DC43EBEBFDE52ABB8D184AF3FF67EC8CC95E10D33372697EE5312A971F4E0FD8A1AB66DB4DFD360212C87D0FBA0944EF84968AF82ED5FE39BA5390869E1FBBF34A03E0BCA0C71AB5",
  },
} satisfies Record<string, Source>;
