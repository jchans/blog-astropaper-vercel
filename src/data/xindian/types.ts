export type Source = { label: string; url: string };

export type Place = {
  id: string;
  name: string;
  lat: number;
  lng: number;
  /** 座標從哪裡來、準不準 */
  coordNote: string;
  kind: "rail" | "visit" | "mrt" | "story";
  /** 地圖上常駐的名稱標籤，和它放在點的哪一邊 */
  label?: { text: string; side: "left" | "right" };
  summary: string;
  visit?: string;
  mrt?: string;
  sources: Source[];
};

export type Photo = {
  /** src/assets/xindian/ 底下的檔名 */
  file: string;
  alt: string;
  caption: string;
  author: string;
  license: string;
  licenseUrl: string;
  /** 原始檔案頁（Wikimedia Commons 等） */
  sourceUrl: string;
};

export type Section = {
  id: string;
  title: string;
  /** 收起時顯示的一句話 */
  summary: string;
  /** 段落，可用 <strong>、<em>、<ul><li> */
  body: string[];
  sources: Source[];
  photo?: Photo;
};

export type HistoricLayer = {
  id: string;
  city: "taipei" | "newtaipei";
  name: string;
  year: string;
};

export type Station = {
  slug: string;
  name: string;
  /** 卡片和標題用的一句話副標 */
  tagline: string;
  /** 開場段落，可用 <strong> */
  lead: string[];
  checkedAt: string;
  places: Place[];
  /** 這一站附近的舊鐵路大概走向 */
  railLine: [number, number][];
  railNote: string;
  layers: HistoricLayer[];
  sections: Section[];
  disputes: string[];
  /** 全線總覽地圖上的站點 */
  pin: { lat: number; lng: number };
};
