// 第二版流程：主揪選日期和時段，玩家逐日回答。這裡只放資料轉換（純函式），畫面在 app.ts。
import {
  MAX_RANGE_DAYS,
  isDate,
  rangeProblem,
  weekday,
  type DateStr,
} from "./dates.ts";
import {
  SLOTS_PER_DAY,
  normalize,
  slotTime,
  weeklyKey,
  type Avail,
  type CandidateCells,
  type Criteria,
  type Person,
} from "./schedule.ts";

/** 一段時間，從那天 00:00 起算的格子：含 start、不含 end。end 可以超過一天（跨到隔天凌晨），最長 24 小時。 */
export interface Range {
  start: number;
  end: number;
}
/** 主揪選的時段：日期 → 那天的幾段。 */
export type Windows = Record<DateStr, Range[]>;

/** 玩家對一天的回答。partial 的 cells 用那天起算的格子（可以超過一天）。 */
export type DayAnswer =
  | { mode: "all" }
  | { mode: "none" }
  | { mode: "partial"; cells: Record<number, Avail> };
export type Answers = Record<DateStr, DayAnswer>;

export type PlayerKind = "organizer" | "member" | "guest";

export interface Player {
  id: string;
  name: string;
  kind: PlayerKind;
  /** 送出的回答。 */
  answers: Answers;
  submitted: boolean;
  /** 團員平常有空的時間（每週），key 是 weeklyKey。只用來帶入，不直接算。 */
  usual?: Record<string, Avail>;
}

export interface Pick {
  date: DateStr;
  start: string;
  end: string;
  title: string;
  uid: string;
  sequence: number;
  suggested?: { date: DateStr; from: string; to: string };
}

export interface Gathering {
  title: string;
  /** 聚會要幾格。 */
  length: number;
  dates: DateStr[];
  windows: Windows;
  organizerId: string;
  players: Player[];
  removed: string[];
  minPeople: number;
  required: string[];
  pick: Pick | null;
}

const SPD = SLOTS_PER_DAY;

/** 時段的結束顯示：24:00、隔天 01:00。 */
export function endLabel(end: number): string {
  if (end === SPD) return "24:00";
  if (end === 2 * SPD) return "隔天 24:00";
  return (end > SPD ? "隔天 " : "") + slotTime(end);
}

export function rangeLabel(r: Range): string {
  return slotTime(r.start) + "–" + endLabel(r.end);
}

const validRange = (r: Range) =>
  Number.isInteger(r.start) &&
  Number.isInteger(r.end) &&
  r.start >= 0 &&
  r.start < SPD &&
  r.end > r.start &&
  r.end <= r.start + SPD;

/** 去掉不合理的、排序、把重疊或相接的合併。 */
export function normalizeRanges(rs: readonly Range[]): Range[] {
  const sorted = rs
    .filter(validRange)
    .map(r => ({ ...r }))
    .sort((a, b) => a.start - b.start || a.end - b.end);
  const out: Range[] = [];
  for (const r of sorted) {
    const last = out[out.length - 1];
    if (last && r.start <= last.end)
      last.end = Math.min(Math.max(last.end, r.end), last.start + SPD);
    else out.push(r);
  }
  return out;
}

/** 這幾段的所有格子（那天起算）。 */
export function rangeCells(rs: readonly Range[]): number[] {
  const out: number[] = [];
  for (const r of normalizeRanges(rs))
    for (let s = r.start; s < r.end; s++) out.push(s);
  return out;
}

/** 選的日期加一段相同的時段。 */
export function applyToAll(dates: readonly DateStr[], range: Range): Windows {
  const w: Windows = {};
  for (const d of dates) w[d] = normalizeRanges([range]);
  return w;
}

/** 點月曆：選或取消一天。過去的日期不能選，選了以後範圍不能超過上限。 */
export function toggleDate(
  dates: readonly DateStr[],
  d: DateStr,
  today: DateStr
): { dates: DateStr[]; problem: string | null } {
  if (dates.includes(d))
    return { dates: dates.filter(x => x !== d), problem: null };
  if (!isDate(d)) return { dates: [...dates], problem: "日期格式不對。" };
  if (d < today)
    return { dates: [...dates], problem: "已經過去的日期不能選。" };
  const next = [...dates, d].sort();
  const p = rangeProblem(next[0], next[next.length - 1]);
  if (p)
    return {
      dates: [...dates],
      problem: "選的日期最早到最晚不能超過 " + MAX_RANGE_DAYS + " 天。",
    };
  return { dates: next, problem: null };
}

/** 主揪的時段換成候選格子；跨午夜的部分放進隔天的格子。 */
export function windowsToCandidates(w: Windows): CandidateCells {
  const out: Record<DateStr, Set<number>> = {};
  for (const [date, rs] of Object.entries(w))
    for (const s of rangeCells(rs)) {
      const [d, x] = normalize(date, s);
      (out[d] ??= new Set()).add(x);
    }
  const c: CandidateCells = {};
  for (const [d, set] of Object.entries(out))
    c[d] = [...set].sort((a, b) => a - b);
  return c;
}

/** 每一段裡、整場聚會都放得下的開始時間，算在原本那一天（可以超過第 48 格）。 */
export function windowStarts(
  w: Windows,
  length: number
): Record<DateStr, number[]> {
  const out: Record<DateStr, number[]> = {};
  for (const [date, rs] of Object.entries(w)) {
    const list: number[] = [];
    for (const r of normalizeRanges(rs))
      for (let s = r.start; s + length <= r.end; s++) list.push(s);
    if (list.length) out[date] = list;
  }
  return out;
}

/** 一天的回答換成那天起算的格子。沒回答是空的（還沒填）。 */
export function answerCells(
  a: DayAnswer | undefined,
  rs: readonly Range[]
): Record<number, Avail> {
  const out: Record<number, Avail> = {};
  if (!a) return out;
  for (const s of rangeCells(rs)) {
    if (a.mode === "all") out[s] = "yes";
    else if (a.mode === "none") out[s] = "no";
    else if (a.cells[s]) out[s] = a.cells[s];
  }
  return out;
}

/** 「那天起算」的格子換成實際日期的格子（跨午夜的放到隔天）。 */
function toOverrides(
  byDate: Record<DateStr, Record<number, Avail>>
): Person["overrides"] {
  const out: Person["overrides"] = {};
  for (const [date, cells] of Object.entries(byDate))
    for (const [s, v] of Object.entries(cells)) {
      const [d, x] = normalize(date, Number(s));
      (out[d] ??= {})[x] = v;
    }
  return out;
}

/** 算出席用的名單：主揪選的時段都算可以；其他人只算送出的回答；移除的人不算。 */
export function eventPeople(ev: Gathering): Person[] {
  return ev.players
    .filter(p => !ev.removed.includes(p.id))
    .map(p => {
      const byDate: Record<DateStr, Record<number, Avail>> = {};
      for (const d of ev.dates) {
        const rs = ev.windows[d] ?? [];
        const a: DayAnswer | undefined =
          p.id === ev.organizerId
            ? { mode: "all" }
            : p.submitted
              ? p.answers[d]
              : undefined;
        byDate[d] = answerCells(a, rs);
      }
      return {
        id: p.id,
        name: p.name,
        weekly: {},
        overrides: toOverrides(byDate),
      };
    });
}

/** 找時間的條件。沒選日期時是 null。 */
export function eventCriteria(ev: Gathering): Criteria | null {
  const dates = [...ev.dates].sort();
  if (!dates.length) return null;
  const windows: Windows = {};
  for (const d of dates) windows[d] = ev.windows[d] ?? [];
  return {
    from: dates[0],
    to: dates[dates.length - 1],
    length: ev.length,
    minPeople: ev.minPeople,
    required: ev.required.filter(id => !ev.removed.includes(id)),
    candidates: windowsToCandidates(windows),
    starts: windowStarts(windows, ev.length),
  };
}

/** 時段放不下整場聚會的日期。 */
export function shortDays(ev: Gathering): DateStr[] {
  return ev.dates.filter(
    d =>
      !normalizeRanges(ev.windows[d] ?? []).some(
        r => r.end - r.start >= ev.length
      )
  );
}

/** 用團員平常有空的時間先填好；一格都沒有的那天不填。 */
export function prefillFromUsual(
  usual: Record<string, Avail>,
  ev: Gathering
): Answers {
  const out: Answers = {};
  for (const date of ev.dates) {
    const cells: Record<number, Avail> = {};
    const all = rangeCells(ev.windows[date] ?? []);
    for (const s of all) {
      const [d, x] = normalize(date, s);
      const v = usual[weeklyKey(weekday(d), x)];
      if (v) cells[s] = v;
    }
    const vals = all.map(s => cells[s]);
    if (!vals.some(Boolean)) continue;
    if (vals.every(v => v === "yes")) out[date] = { mode: "all" };
    else if (vals.every(v => v === "no")) out[date] = { mode: "none" };
    else out[date] = { mode: "partial", cells };
  }
  return out;
}

/** 部分可以：from 到 to（不含）可以，這天其他時段不行。 */
export function partialWithRange(
  rs: readonly Range[],
  from: number,
  to: number
): DayAnswer {
  const cells: Record<number, Avail> = {};
  for (const s of rangeCells(rs)) cells[s] = s >= from && s < to ? "yes" : "no";
  return { mode: "partial", cells };
}

/** 逐格調整：可以 → 勉強 → 不行 → 可以。 */
export function cycleAvail(a: Avail | undefined): Avail {
  return a === "yes" ? "maybe" : a === "maybe" ? "no" : "yes";
}

/** 還沒回答的日期。 */
export function unanswered(a: Answers, dates: readonly DateStr[]): DateStr[] {
  return dates.filter(d => !a[d]);
}

/** 某天有幾個人整段可以、部分可以、不行、還沒填（主揪算整段可以）。 */
export function dayCounts(ev: Gathering, date: DateStr) {
  const c = { all: 0, partial: 0, none: 0, unset: 0 };
  for (const p of ev.players) {
    if (ev.removed.includes(p.id)) continue;
    const a =
      p.id === ev.organizerId
        ? { mode: "all" as const }
        : p.submitted
          ? p.answers[date]
          : undefined;
    if (!a) c.unset++;
    else if (a.mode === "all") c.all++;
    else if (a.mode === "none") c.none++;
    else c.partial++;
  }
  return c;
}

const AVAILS = ["yes", "maybe", "no"];
const isObj = (x: unknown): x is Record<string, unknown> =>
  typeof x === "object" && x !== null && !Array.isArray(x);

function cleanAnswer(x: unknown): DayAnswer | null {
  if (!isObj(x)) return null;
  if (x.mode === "all" || x.mode === "none") return { mode: x.mode };
  if (x.mode !== "partial" || !isObj(x.cells)) return null;
  const cells: Record<number, Avail> = {};
  for (const [k, v] of Object.entries(x.cells)) {
    const n = Number(k);
    if (
      Number.isInteger(n) &&
      n >= 0 &&
      n < 2 * SPD &&
      AVAILS.includes(v as string)
    )
      cells[n] = v as Avail;
  }
  return { mode: "partial", cells };
}

/** 讀到已存的資料時檢查一遍；看不懂或範圍有問題就回傳 null，改用範例資料。 */
export function sanitizeGathering(raw: unknown): Gathering | null {
  if (!isObj(raw) || !Array.isArray(raw.dates) || !Array.isArray(raw.players))
    return null;
  const dates = [
    ...new Set(
      raw.dates.filter((d): d is string => typeof d === "string" && isDate(d))
    ),
  ].sort();
  if (dates.length && rangeProblem(dates[0], dates[dates.length - 1]))
    return null;
  const length = Number(raw.length);
  if (!Number.isInteger(length) || length < 1 || length > SPD) return null;
  const windows: Windows = {};
  const rw = isObj(raw.windows) ? raw.windows : {};
  for (const d of dates) {
    const rs = Array.isArray(rw[d]) ? (rw[d] as unknown[]) : [];
    windows[d] = normalizeRanges(
      rs
        .filter(isObj)
        .map(r => ({ start: Number(r.start), end: Number(r.end) }))
    );
  }
  const players: Player[] = [];
  for (const p of raw.players) {
    if (!isObj(p) || typeof p.id !== "string" || typeof p.name !== "string")
      return null;
    if (p.kind !== "organizer" && p.kind !== "member" && p.kind !== "guest")
      return null;
    const answers: Answers = {};
    if (isObj(p.answers))
      for (const d of dates) {
        const a = cleanAnswer(p.answers[d]);
        if (a) answers[d] = a;
      }
    const usual: Record<string, Avail> = {};
    if (isObj(p.usual))
      for (const [k, v] of Object.entries(p.usual))
        if (AVAILS.includes(v as string)) usual[k] = v as Avail;
    players.push({
      id: p.id,
      name: p.name.slice(0, 40),
      kind: p.kind,
      answers,
      submitted: p.submitted === true,
      ...(isObj(p.usual) ? { usual } : {}),
    });
  }
  if (
    typeof raw.organizerId !== "string" ||
    !players.some(p => p.id === raw.organizerId)
  )
    return null;
  const ids = players.map(p => p.id);
  const strs = (x: unknown) =>
    Array.isArray(x)
      ? x.filter((s): s is string => typeof s === "string" && ids.includes(s))
      : [];
  const TIME = /^\d\d:\d\d$/;
  const rp = isObj(raw.pick) ? raw.pick : null;
  const pick =
    rp &&
    typeof rp.uid === "string" &&
    typeof rp.title === "string" &&
    isDate(String(rp.date)) &&
    TIME.test(String(rp.start)) &&
    TIME.test(String(rp.end))
      ? (rp as unknown as Pick)
      : null;
  return {
    title: typeof raw.title === "string" ? raw.title.slice(0, 100) : "聚會",
    length,
    dates,
    windows,
    organizerId: raw.organizerId,
    players,
    removed: strs(raw.removed),
    minPeople: Math.max(
      1,
      Math.min(players.length, Number(raw.minPeople) || 1)
    ),
    required: strs(raw.required),
    pick,
  };
}
