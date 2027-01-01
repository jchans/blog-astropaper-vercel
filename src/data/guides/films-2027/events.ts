// 2027 年的影展和頒獎日期。國外的多半已公布；台灣的還沒公布時，寫往年的日期當參考。
import type { Source } from "../types";

export type FilmEvent = {
  id: string;
  name: string;
  /** 排序用（YYYY-MM-DD）；還沒公布的寫往年大約的日子 */
  start: string;
  end?: string;
  /** 顯示的日期文字 */
  when: string;
  where: string;
  /** 已公布：主辦單位或報導已經寫出日期 */
  announced: boolean;
  note?: string;
  sources: Source[];
};

export const events: FilmEvent[] = [
  {
    id: "golden-globes",
    name: "第 84 屆金球獎",
    start: "2027-01-10",
    when: "1/10（日，美國時間），台灣是 1/11（一）上午",
    where: "美國比佛利山",
    announced: true,
    note: "入圍名單 2026 年 12/7 已公布。",
    sources: [
      {
        label: "AwardsWatch：2027 Golden Globes Reveal Key Dates",
        url: "https://awardswatch.com/2027-golden-globes-reveal-key-dates-adds-ai-rules-expands-podcast-pool/",
      },
    ],
  },
  {
    id: "oscars-nominations",
    name: "第 99 屆奧斯卡入圍名單公布",
    start: "2027-01-21",
    when: "1/21（四，美國時間）",
    where: "美國",
    announced: true,
    sources: [
      {
        label: "美國影藝學院：99th and 100th Oscars show dates",
        url: "https://press.oscars.org/news/academy-and-abc-announce-show-dates-99th-and-100th-oscarsr",
      },
    ],
  },
  {
    id: "berlinale",
    name: "第 77 屆柏林影展",
    start: "2027-02-10",
    end: "2027-02-21",
    when: "2/10–2/21，頒獎典禮 2/19",
    where: "德國柏林",
    announced: true,
    note: "比往年早一天開幕，最後兩天是新增的觀眾日。",
    sources: [
      {
        label: "Screen Daily：Berlinale sets 2027 dates",
        url: "https://www.screendaily.com/news/berlinale-sets-2027-dates-adding-extra-day-to-festival/5215124.article",
      },
    ],
  },
  {
    id: "oscars",
    name: "第 99 屆奧斯卡頒獎典禮",
    start: "2027-03-14",
    when: "3/14（日，美國時間），台灣是 3/15（一）",
    where: "美國洛杉磯",
    announced: true,
    note: "影藝學院說日期還可能調整。",
    sources: [
      {
        label: "美國影藝學院：99th and 100th Oscars show dates",
        url: "https://press.oscars.org/news/academy-and-abc-announce-show-dates-99th-and-100th-oscarsr",
      },
    ],
  },
  {
    id: "golden-horse-fantastic",
    name: "台北金馬奇幻影展",
    start: "2027-04-10",
    when: "還沒公布（2026 年是 4/10–4/19）",
    where: "台北",
    announced: false,
    sources: [
      {
        label: "BELLA 儂儂：2026 金馬奇幻影展",
        url: "https://www.bella.tw/articles/movies&culture/57049/golden-horse-fantastic-film-festival-2026",
      },
    ],
  },
  {
    id: "cannes",
    name: "第 80 屆坎城影展",
    start: "2027-05-11",
    end: "2027-05-22",
    when: "5/11–5/22",
    where: "法國坎城",
    announced: true,
    note: "片單預定 4 月公布。",
    sources: [
      {
        label: "Screen Daily：Cannes confirms 2027 dates for 80th edition",
        url: "https://www.screendaily.com/news/cannes-film-festival-confirms-2027-dates-for-80th-edition/5217448.article",
      },
    ],
  },
  {
    id: "taipei-film-festival",
    name: "台北電影節",
    start: "2027-06-26",
    when: "還沒公布（2026 年是 6/26–7/11，頒獎典禮因颱風延到 7/12）",
    where: "台北",
    announced: false,
    sources: [
      {
        label: "TVBS：北影28完整名單",
        url: "https://news.tvbs.com.tw/entertainment/movies/3255480",
      },
    ],
  },
  {
    id: "venice",
    name: "第 84 屆威尼斯影展",
    start: "2027-09-01",
    end: "2027-09-11",
    when: "9/1–9/11",
    where: "義大利威尼斯麗都島",
    announced: true,
    sources: [
      {
        label: "La Biennale di Venezia：Save the dates 2027",
        url: "https://www.labiennale.org/en/news/save-dates-2027",
      },
    ],
  },
  {
    id: "golden-horse",
    name: "金馬影展和第 64 屆金馬獎",
    start: "2027-11-21",
    when: "還沒公布（2026 年的金馬獎典禮是 11/22，金馬影展在典禮前後）",
    where: "台北",
    announced: false,
    sources: [
      {
        label: "BELLA 儂儂：2026 金馬獎",
        url: "https://www.bella.tw/articles/movies&culture/59600/gh63",
      },
    ],
  },
];
