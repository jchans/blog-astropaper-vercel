import type { Station } from "./types";
import { station as dapinglin } from "./dapinglin";

/** 由北往南排列 */
export const stations: Station[] = [dapinglin];

/** 舊新店線全線大概走向（示意），用於總覽地圖 */
export const fullLine: [number, number][] = [...dapinglin.railLine];
