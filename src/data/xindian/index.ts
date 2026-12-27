import type { Station } from "./types";
import { station as guting } from "./guting";
import { station as gongguan } from "./gongguan";
import { station as wanlong } from "./wanlong";
import { station as jingmei } from "./jingmei";
import { station as dapinglin } from "./dapinglin";
import { station as xindian } from "./xindian";

/** 由北往南排列 */
/** 系列名稱和網址。之後的作品都放在 /projects/<名稱>/ 底下。 */
export const SERIES = {
  title: "走讀舊新店線",
  base: "/projects/xindian-line",
} as const;

export const stations: Station[] = [
  guting,
  gongguan,
  wanlong,
  jingmei,
  dapinglin,
  xindian,
];

/** 舊新店線大概走向（示意），各站舊站和橋的大約位置連線，用於總覽地圖 */
export const fullLine: [number, number][] = [
  [25.0233, 121.5218],
  [25.01533, 121.53179],
  [25.01104, 121.53626],
  [25.0063, 121.53824],
  [25.0, 121.5399],
  [24.9951, 121.5412],
  [24.9914, 121.5408],
  [24.98795, 121.53975],
  ...dapinglin.railLine,
  [24.95797, 121.53771],
];
