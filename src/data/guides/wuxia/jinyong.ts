// 金庸十五部。連載年份、報刊、朝代取自中文維基百科「金庸作品」；
// 冊數是遠流「亮彩映象修訂版」（2024，全 36 冊）的分冊；字數是中文維基「金庸」條目的約略數字（萬字）。
export type JY = {
  title: string;
  year: number;
  paper: string;
  era: string;
  /** 故事年代排序用：數字小的在前；同一朝代裡的先後沒有一致的說法 */
  eraOrder: number;
  eraNote?: string;
  vols: string;
  wan: number;
};

export const jinyong: JY[] = [
  {
    title: "書劍恩仇錄",
    year: 1955,
    paper: "新晚報",
    era: "清",
    eraOrder: 6,
    vols: "2 冊",
    wan: 51.3,
  },
  {
    title: "碧血劍",
    year: 1956,
    paper: "香港商報",
    era: "明",
    eraOrder: 5,
    vols: "2 冊",
    wan: 48.8,
  },
  {
    title: "射鵰英雄傳",
    year: 1957,
    paper: "香港商報",
    era: "南宋",
    eraOrder: 3,
    vols: "4 冊",
    wan: 91.8,
  },
  {
    title: "雪山飛狐",
    year: 1959,
    paper: "新晚報",
    era: "清",
    eraOrder: 6,
    vols: "1 冊（和兩個短篇合一冊）",
    wan: 13,
  },
  {
    title: "神鵰俠侶",
    year: 1959,
    paper: "明報",
    era: "南宋",
    eraOrder: 3.1,
    eraNote: "接在《射鵰》之後",
    vols: "4 冊",
    wan: 97.9,
  },
  {
    title: "飛狐外傳",
    year: 1960,
    paper: "武俠與歷史",
    era: "清",
    eraOrder: 6,
    vols: "2 冊",
    wan: 43.9,
  },
  {
    title: "鴛鴦刀",
    year: 1961,
    paper: "明報",
    era: "清",
    eraOrder: 6,
    eraNote: "書中影射雍正年間",
    vols: "附在《雪山飛狐》",
    wan: 3.4,
  },
  {
    title: "白馬嘯西風",
    year: 1961,
    paper: "明報",
    era: "清",
    eraOrder: 6,
    eraNote: "依細節推測",
    vols: "附在《雪山飛狐》",
    wan: 6.7,
  },
  {
    title: "倚天屠龍記",
    year: 1961,
    paper: "明報",
    era: "元",
    eraOrder: 4,
    vols: "4 冊",
    wan: 95.6,
  },
  {
    title: "連城訣",
    year: 1963,
    paper: "東南亞周刊",
    era: "清",
    eraOrder: 6,
    vols: "1 冊",
    wan: 22.9,
  },
  {
    title: "天龍八部",
    year: 1963,
    paper: "明報、南洋商報",
    era: "北宋",
    eraOrder: 2,
    vols: "5 冊",
    wan: 121.1,
  },
  {
    title: "俠客行",
    year: 1966,
    paper: "明報",
    era: "明",
    eraOrder: 5,
    eraNote: "推測",
    vols: "2 冊（含《越女劍》）",
    wan: 36.4,
  },
  {
    title: "笑傲江湖",
    year: 1967,
    paper: "明報",
    era: "明",
    eraOrder: 5,
    eraNote: "推測，書中沒寫朝代",
    vols: "4 冊",
    wan: 97.9,
  },
  {
    title: "鹿鼎記",
    year: 1969,
    paper: "明報",
    era: "清",
    eraOrder: 6,
    vols: "5 冊",
    wan: 123,
  },
  {
    title: "越女劍",
    year: 1970,
    paper: "明報晚報",
    era: "春秋",
    eraOrder: 1,
    vols: "附在《俠客行》",
    wan: 1.6,
  },
];
