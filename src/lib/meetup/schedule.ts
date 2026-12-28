// 找聚會時間的計算規則。跟畫面分開，以後可以直接搬到正式版。
import {
  addDays,
  datesBetween,
  rangeProblem,
  weekday,
  type DateStr,
} from "./dates.ts";

/** 一格幾分鐘。要改精度只改這裡。 */
export const SLOT_MINUTES = 30;
export const SLOTS_PER_DAY = (24 * 60) / SLOT_MINUTES;

/** 可以、勉強、不行。「還沒填」是沒有值（null），不等於不行。 */
export type Avail = "yes" | "maybe" | "no";
export type Status = Avail | "unset";

export interface Person {
  id: string;
  name: string;
  /** 每週固定，key 是 weeklyKey(星期, 第幾格)。一次性聚會是空的。 */
  weekly: Record<string, Avail>;
  /** 單日例外：日期 → 第幾格 → 值。有填的格子蓋過每週固定。 */
  overrides: Record<DateStr, Record<number, Avail>>;
}

export function weeklyKey(wd: number, slot: number): string {
  return wd + "-" + slot;
}

/** 第幾格的開始時間 "HH:MM"；超過一天的取當天以內的時間。 */
export function slotTime(slot: number): string {
  const m = (((slot * SLOT_MINUTES) % 1440) + 1440) % 1440;
  return (
    String(Math.floor(m / 60)).padStart(2, "0") +
    ":" +
    String(m % 60).padStart(2, "0")
  );
}

/** "HH:MM" 落在第幾格（無條件捨去）。 */
export function slotOf(time: string): number {
  const [h, m] = time.split(":").map(Number);
  return Math.floor((h * 60 + m) / SLOT_MINUTES);
}

/** 從某天的第 slot 格往後算，第 slot 格可以超過一天，回傳實際的日期和格子。 */
export function normalize(date: DateStr, slot: number): [DateStr, number] {
  const dayShift = Math.floor(slot / SLOTS_PER_DAY);
  return [
    dayShift ? addDays(date, dayShift) : date,
    slot - dayShift * SLOTS_PER_DAY,
  ];
}

/** 有例外用例外，沒有才用每週固定；都沒有是 null（還沒填）。 */
export function availabilityOn(
  p: Person,
  date: DateStr,
  slot: number
): Avail | null {
  const o = p.overrides[date]?.[slot];
  if (o) return o;
  return p.weekly[weeklyKey(weekday(date), slot)] ?? null;
}

const RANK: Record<Status, number> = { yes: 0, maybe: 1, unset: 2, no: 3 };

/** 一段連續時間的狀態：有一格不行就不行，否則有還沒填就還沒填，否則有勉強就勉強。 */
export function statusOver(
  p: Person,
  date: DateStr,
  start: number,
  length: number
): Status {
  let worst: Status = "yes";
  for (let k = 0; k < length; k++) {
    const [d, s] = normalize(date, start + k);
    const a: Status = availabilityOn(p, d, s) ?? "unset";
    if (RANK[a] > RANK[worst]) worst = a;
    if (worst === "no") break;
  }
  return worst;
}

/** 一次性聚會的候選格子：日期 → 格子編號。 */
export type CandidateCells = Record<DateStr, number[]>;

export interface Criteria {
  from: DateStr;
  to: DateStr;
  /** 聚會要幾格（半小時為一格）。 */
  length: number;
  /** 能到（可以＋勉強）至少幾人。 */
  minPeople: number;
  /** 一定要到的人；不行或還沒填就不算符合。名單裡找不到的人算還沒填。 */
  required: string[];
  /** 一次性聚會：只算整段都落在候選格子裡的開始時間。固定的團不用給。 */
  candidates?: CandidateCells;
  /**
   * 只從這些開始時間找：日期 → 格子編號（可以超過一天，例如週六的第 48 格是週日 00:00）。
   * 主揪選的時段跨午夜時，結果仍然算在原本那一天。不給就是範圍裡每一天的每一格。
   */
  starts?: Record<DateStr, number[]>;
}

export interface Option {
  date: DateStr;
  /** 可以開始的第一格和最後一格（同一天，出席狀況都一樣）。 */
  startFrom: number;
  startTo: number;
  length: number;
  yes: string[];
  maybe: string[];
  no: string[];
  unset: string[];
  /** 能到的人數＝可以＋勉強。 */
  attending: number;
  missingRequired: { id: string; status: "no" | "unset" }[];
  /** 離最少人數還差幾人。 */
  shortBy: number;
  ok: boolean;
}

function inCandidates(
  c: CandidateCells,
  date: DateStr,
  start: number,
  length: number
) {
  for (let k = 0; k < length; k++) {
    const [d, s] = normalize(date, start + k);
    if (!c[d]?.includes(s)) return false;
  }
  return true;
}

/** 從 date 的第 start 格開始、長 criteria.length 格的出席狀況。 */
export function evaluate(
  people: readonly Person[],
  date: DateStr,
  start: number,
  criteria: Criteria
): Option {
  const o: Option = {
    date,
    startFrom: start,
    startTo: start,
    length: criteria.length,
    yes: [],
    maybe: [],
    no: [],
    unset: [],
    attending: 0,
    missingRequired: [],
    shortBy: 0,
    ok: false,
  };
  const status = new Map<string, Status>();
  for (const p of people) {
    const s = statusOver(p, date, start, criteria.length);
    status.set(p.id, s);
    o[s].push(p.id);
  }
  o.attending = o.yes.length + o.maybe.length;
  for (const id of criteria.required) {
    const s = status.get(id) ?? "unset";
    if (s === "no" || s === "unset") o.missingRequired.push({ id, status: s });
  }
  o.shortBy = Math.max(0, criteria.minPeople - o.attending);
  o.ok = o.shortBy === 0 && o.missingRequired.length === 0;
  return o;
}

const sameStatus = (a: Option, b: Option) =>
  (["yes", "maybe", "no", "unset"] as const).every(
    k => a[k].length === b[k].length && a[k].every((id, i) => id === b[k][i])
  );

/** 所有可以開始的時間，同一天、出席狀況相同、相鄰的開始時間合併成一筆。 */
export function allOptions(
  people: readonly Person[],
  criteria: Criteria
): Option[] {
  const out: Option[] = [];
  // 範圍有問題（太長、顛倒）就不算，由畫面用 rangeProblem 顯示說明
  if (criteria.length < 1 || rangeProblem(criteria.from, criteria.to))
    return out;
  const plan: [DateStr, number[]][] = criteria.starts
    ? Object.keys(criteria.starts)
        .sort()
        .map(d => [d, [...new Set(criteria.starts![d])].sort((a, b) => a - b)])
    : datesBetween(criteria.from, criteria.to).map(d => [
        d,
        Array.from({ length: SLOTS_PER_DAY }, (_, i) => i),
      ]);
  for (const [date, starts] of plan) {
    let prev: Option | null = null;
    for (const start of starts) {
      if (
        criteria.candidates &&
        !inCandidates(criteria.candidates, date, start, criteria.length)
      ) {
        prev = null;
        continue;
      }
      const o = evaluate(people, date, start, criteria);
      if (prev && prev.startTo === start - 1 && sameStatus(prev, o)) {
        prev.startTo = start;
      } else {
        out.push(o);
        prev = o;
      }
    }
  }
  return out;
}

/** 能到的人多的在前 → 勉強少的在前 → 日期、開始時間早的在前。 */
export function compareOptions(a: Option, b: Option): number {
  return (
    b.attending - a.attending ||
    a.maybe.length - b.maybe.length ||
    (a.date < b.date ? -1 : a.date > b.date ? 1 : 0) ||
    a.startFrom - b.startFrom
  );
}

/** 差多少才符合：缺的必到人數＋差的人數。 */
export function gap(o: Option): number {
  return o.missingRequired.length + o.shortBy;
}

export interface FindResult {
  /** 符合條件的，照 compareOptions 排序，最多 limit 筆。 */
  matches: Option[];
  /** 沒有符合的時候，最接近的幾筆（差得少的在前）；有符合的時候是空的。 */
  closest: Option[];
}

export function findTimes(
  people: readonly Person[],
  criteria: Criteria,
  limit = 5,
  closestLimit = 3
): FindResult {
  const all = allOptions(people, criteria);
  const matches = all.filter(o => o.ok).sort(compareOptions);
  if (matches.length > 0)
    return { matches: matches.slice(0, limit), closest: [] };
  all.sort((a, b) => gap(a) - gap(b) || compareOptions(a, b));
  return { matches: [], closest: all.slice(0, closestLimit) };
}

/** 填一段格子，給畫面和範例資料用。from、to 是格子編號，含頭不含尾。 */
export function fillRange(
  target: Record<string | number, Avail>,
  key: (slot: number) => string | number,
  from: number,
  to: number,
  value: Avail | null
) {
  for (let s = from; s < to; s++) {
    if (value) target[key(s)] = value;
    else delete target[key(s)];
  }
}
