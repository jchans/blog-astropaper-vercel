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
import { isCode, newCode } from "./code.ts";

/** 一段時間，從那天 00:00 起算的格子：含 start、不含 end。end 可以超過一天（跨到隔天凌晨），最長 24 小時。 */
export interface Range {
  start: number;
  end: number;
}
/** 主揪選的時段：日期 → 那天的幾段。 */
export type Windows = Record<DateStr, Range[]>;

/**
 * 玩家對一天的回答。all、none 記下回答時看到的格子（seen），主揪後來加的格子算還沒填。
 * partial 的 cells 用那天起算的格子（可以超過一天），沒有的格子算還沒填。
 */
export type DayAnswer =
  | { mode: "all"; seen: number[] }
  | { mode: "none"; seen: number[] }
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
  /** 加入了沒（輸入過密碼；主揪和團員一開始就是）。 */
  joined: boolean;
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
  /** 4 碼加入密碼，當文字存。 */
  code: string;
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
  const cur = rangeCells(rs);
  if (a.mode === "partial") {
    // 一格可以或勉強都沒有，這天算還沒填
    if (!cur.some(s => a.cells[s] === "yes" || a.cells[s] === "maybe"))
      return out;
    for (const s of cur) if (a.cells[s]) out[s] = a.cells[s];
    return out;
  }
  const v: Avail = a.mode === "all" ? "yes" : "no";
  for (const s of cur) if (a.seen.includes(s)) out[s] = v;
  return out;
}

export type DayKind = "all" | "partial" | "none" | "unset";

/** 一天的回答實際上算什麼，以及主揪是不是在回答之後改過時段（有沒看過的格子）。 */
export function dayState(
  a: DayAnswer | undefined,
  rs: readonly Range[]
): { kind: DayKind; changed: boolean } {
  const cur = rangeCells(rs);
  if (!a || !cur.length) return { kind: "unset", changed: false };
  const covered =
    a.mode === "partial" ? Object.keys(a.cells).map(Number) : a.seen;
  const changed = cur.some(s => !covered.includes(s));
  const eff = answerCells(a, rs);
  const yesish = cur.filter(s => eff[s] === "yes" || eff[s] === "maybe").length;
  let kind: DayKind;
  if (yesish === 0) kind = cur.some(s => eff[s] === "no") ? "none" : "unset";
  else kind = cur.every(s => eff[s] === "yes") ? "all" : "partial";
  return { kind, changed };
}

export const answerAll = (rs: readonly Range[]): DayAnswer => ({
  mode: "all",
  seen: rangeCells(rs),
});
export const answerNone = (rs: readonly Range[]): DayAnswer => ({
  mode: "none",
  seen: rangeCells(rs),
});

/** 進入「部分可以」：原本整段可以就全部可以，原本是部分就照舊，其他沒標的格子都先算不行。 */
export function startPartial(
  prev: DayAnswer | undefined,
  rs: readonly Range[]
): DayAnswer {
  const cells: Record<number, Avail> = {};
  const eff = answerCells(prev, rs);
  const keep = prev?.mode === "partial" ? prev.cells : {};
  for (const s of rangeCells(rs))
    cells[s] = keep[s] ?? (eff[s] === "yes" ? "yes" : "no");
  return { mode: "partial", cells };
}

/** 送出前整理：部分可以全部標成可以，就當成整段可以。 */
export function normalizeAnswer(a: DayAnswer, rs: readonly Range[]): DayAnswer {
  if (a.mode !== "partial") return a;
  const cur = rangeCells(rs);
  return cur.length && cur.every(s => a.cells[s] === "yes") ? answerAll(rs) : a;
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

/** 算進結果的人：加入了、沒被移除（主揪一定算）。 */
export const counted = (ev: Gathering, p: Player) =>
  p.id === ev.organizerId || (p.joined && !ev.removed.includes(p.id));

/** 算出席用的名單：主揪選的時段都算可以；其他人只算送出的回答；還沒加入、移除的人不算。 */
export function eventPeople(ev: Gathering): Person[] {
  return ev.players
    .filter(p => counted(ev, p))
    .map(p => {
      const byDate: Record<DateStr, Record<number, Avail>> = {};
      for (const d of ev.dates) {
        const rs = ev.windows[d] ?? [];
        const a: DayAnswer | undefined =
          p.id === ev.organizerId
            ? answerAll(rs)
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
  if (!Object.keys(usual).length) return out;
  for (const date of ev.dates) {
    const rs = ev.windows[date] ?? [];
    const all = rangeCells(rs);
    if (!all.length) continue;
    const cells: Record<number, Avail> = {};
    for (const s of all) {
      const [d, x] = normalize(date, s);
      // 平常沒說有空的格子先算不行，讓玩家確認
      cells[s] = usual[weeklyKey(weekday(d), x)] ?? "no";
    }
    if (all.every(s => cells[s] === "yes")) out[date] = answerAll(rs);
    else if (all.every(s => cells[s] === "no")) out[date] = answerNone(rs);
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
export function unanswered(a: Answers, ev: Pick2): DateStr[] {
  return ev.dates.filter(
    d => dayState(a[d], ev.windows[d] ?? []).kind === "unset"
  );
}

/** 主揪在回答之後改過時段、要玩家再確認的日期。 */
export function changedDays(a: Answers, ev: Pick2): DateStr[] {
  return ev.dates.filter(
    d => a[d] && dayState(a[d], ev.windows[d] ?? []).changed
  );
}

type Pick2 = { dates: readonly DateStr[]; windows: Windows };

/** 某天有幾個人整段可以、部分可以、不行、還沒填（主揪算整段可以）。 */
export function dayCounts(ev: Gathering, date: DateStr) {
  const c = { all: 0, partial: 0, none: 0, unset: 0 };
  const rs = ev.windows[date] ?? [];
  for (const p of ev.players) {
    if (!counted(ev, p)) continue;
    const a =
      p.id === ev.organizerId
        ? answerAll(rs)
        : p.submitted
          ? p.answers[date]
          : undefined;
    c[dayState(a, rs).kind]++;
  }
  return c;
}

const AVAILS = ["yes", "maybe", "no"];
const isObj = (x: unknown): x is Record<string, unknown> =>
  typeof x === "object" && x !== null && !Array.isArray(x);

function cleanAnswer(x: unknown): DayAnswer | null {
  if (!isObj(x)) return null;
  if (x.mode === "all" || x.mode === "none") {
    if (!Array.isArray(x.seen)) return null;
    const seen = x.seen
      .map(Number)
      .filter(n => Number.isInteger(n) && n >= 0 && n < 2 * SPD);
    return { mode: x.mode, seen };
  }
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

/** 讀到已存的回答（例如草稿）時檢查：只留選了的日期、看得懂的回答。 */
export function sanitizeAnswers(
  raw: unknown,
  dates: readonly DateStr[]
): Answers {
  const out: Answers = {};
  if (!isObj(raw)) return out;
  for (const d of dates) {
    const a = cleanAnswer(raw[d]);
    if (a) out[d] = a;
  }
  return out;
}

/** 讀到已存的資料時檢查一遍；看不懂或範圍有問題就回傳 null，改用範例資料。 */
export function sanitizeGathering(
  raw: unknown,
  rand: () => number = Math.random
): Gathering | null {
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
    const answers = sanitizeAnswers(p.answers, dates);
    const usual: Record<string, Avail> = {};
    if (isObj(p.usual))
      for (const [k, v] of Object.entries(p.usual))
        if (AVAILS.includes(v as string)) usual[k] = v as Avail;
    // 舊存檔沒有 joined：主揪和團員算加入了，非團員送出過才算
    const joined =
      typeof p.joined === "boolean"
        ? p.joined
        : p.kind !== "guest" || p.submitted === true;
    players.push({
      id: p.id,
      name: p.name.slice(0, 40),
      kind: p.kind,
      answers,
      submitted: p.submitted === true,
      joined,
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
  const removed = strs(raw.removed);
  // 被移除的人看不到、也不算：回答拿掉，要用新密碼重新加入
  for (const p of players)
    if (removed.includes(p.id) && p.id !== raw.organizerId) {
      p.joined = false;
      p.answers = {};
      p.submitted = false;
    }
  return {
    title: typeof raw.title === "string" ? raw.title.slice(0, 100) : "聚會",
    length,
    dates,
    windows,
    organizerId: raw.organizerId,
    players,
    removed: removed.filter(id => id !== raw.organizerId),
    code: isCode(raw.code) ? raw.code : newCode(rand),
    minPeople: Math.max(
      1,
      Math.min(players.length, Number(raw.minPeople) || 1)
    ),
    required: strs(raw.required),
    pick,
  };
}
