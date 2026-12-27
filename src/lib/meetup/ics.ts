// 選定的時間轉成 .ics（RFC 5545）和 Google 日曆連結。
import { fromDays, parseTime, toDays, type DateStr } from "./dates.ts";

/** Asia/Taipei 是 UTC+8，1979 年以後沒有日光節約。 */
export const TAIPEI_OFFSET_MIN = 8 * 60;

export interface MeetupEvent {
  uid: string;
  title: string;
  description?: string;
  location?: string;
  /** 開始的當地日期。 */
  date: DateStr;
  /** 當地時間 "HH:MM"。 */
  start: string;
  /** 當地時間 "HH:MM"；比開始早就當成隔天。 */
  end: string;
  /** 改期一次加一（RFC 5545 的 SEQUENCE）。 */
  sequence?: number;
}

const pad = (n: number) => String(n).padStart(2, "0");

/** 當地日期和分鐘轉成 UTC 的 YYYYMMDDTHHMMSSZ。 */
export function utcStamp(date: DateStr, minutes: number): string {
  const total = toDays(date) * 1440 + minutes - TAIPEI_OFFSET_MIN;
  const days = Math.floor(total / 1440);
  const rest = total - days * 1440;
  return (
    fromDays(days).replaceAll("-", "") +
    "T" +
    pad(Math.floor(rest / 60)) +
    pad(rest % 60) +
    "00Z"
  );
}

export interface EventTimes {
  startUtc: string;
  endUtc: string;
  /** 結束的當地日期。 */
  endDate: DateStr;
  /** 跨過午夜。 */
  overnight: boolean;
}

export function eventTimes(
  date: DateStr,
  start: string,
  end: string
): EventTimes {
  const s = parseTime(start);
  const e = parseTime(end);
  if (s === e) throw new Error("開始和結束時間一樣");
  const overnight = e < s;
  const endDate = overnight ? fromDays(toDays(date) + 1) : date;
  return {
    startUtc: utcStamp(date, s),
    endUtc: utcStamp(endDate, e),
    endDate,
    overnight,
  };
}

/** TEXT 值的跳脫：反斜線、分號、逗號、換行。 */
export function escapeText(s: string): string {
  return s
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r\n|\r|\n/g, "\\n");
}

function utf8Length(ch: string): number {
  const cp = ch.codePointAt(0)!;
  return cp < 0x80 ? 1 : cp < 0x800 ? 2 : cp < 0x10000 ? 3 : 4;
}

/** 每行最多 75 個位元組（UTF-8），續行開頭加一個空白；不會把一個字切成兩半。 */
export function foldLine(line: string): string {
  const out: string[] = [];
  let cur = "";
  let len = 0;
  for (const ch of line) {
    const n = utf8Length(ch);
    if (len + n > 75) {
      out.push(cur);
      cur = " ";
      len = 1;
    }
    cur += ch;
    len += n;
  }
  out.push(cur);
  return out.join("\r\n");
}

function dtstamp(now: Date): string {
  return (
    now.getUTCFullYear() +
    pad(now.getUTCMonth() + 1) +
    pad(now.getUTCDate()) +
    "T" +
    pad(now.getUTCHours()) +
    pad(now.getUTCMinutes()) +
    pad(now.getUTCSeconds()) +
    "Z"
  );
}

export function buildIcs(ev: MeetupEvent, now: Date): string {
  const t = eventTimes(ev.date, ev.start, ev.end);
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//xiaoping-ai//meetup-demo//ZH-TW",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    "UID:" + ev.uid,
    "DTSTAMP:" + dtstamp(now),
    "SEQUENCE:" + (ev.sequence ?? 0),
    "DTSTART:" + t.startUtc,
    "DTEND:" + t.endUtc,
    "SUMMARY:" + escapeText(ev.title),
  ];
  if (ev.description) lines.push("DESCRIPTION:" + escapeText(ev.description));
  if (ev.location) lines.push("LOCATION:" + escapeText(ev.location));
  lines.push("END:VEVENT", "END:VCALENDAR");
  return lines.map(foldLine).join("\r\n") + "\r\n";
}

export function googleCalendarUrl(ev: MeetupEvent): string {
  const t = eventTimes(ev.date, ev.start, ev.end);
  const q = [
    "action=TEMPLATE",
    "text=" + encodeURIComponent(ev.title),
    "dates=" + t.startUtc + "/" + t.endUtc,
    "ctz=Asia%2FTaipei",
  ];
  if (ev.description) q.push("details=" + encodeURIComponent(ev.description));
  if (ev.location) q.push("location=" + encodeURIComponent(ev.location));
  return "https://calendar.google.com/calendar/render?" + q.join("&");
}

/** 選定時產生一次、之後改期都沿用的 UID。now 是毫秒，rand 是 0–1 的亂數。 */
export function makeUid(
  now: number,
  rand: number,
  host = "blog-astropaper-vercel.vercel.app"
): string {
  const r = Math.floor(rand * 36 ** 6)
    .toString(36)
    .padStart(6, "0");
  return "meetup-" + now.toString(36) + "-" + r + "@" + host;
}

/** 聚會長度（分鐘）；結束比開始早算到隔天，一樣是 0。 */
export function durationMinutes(start: string, end: string): number {
  return (parseTime(end) - parseTime(start) + 1440) % 1440;
}

function hhmm(minutes: number): string {
  const m = ((minutes % 1440) + 1440) % 1440;
  return pad(Math.floor(m / 60)) + ":" + pad(m % 60);
}

type Timed = { date: DateStr; start: string; end: string; sequence?: number };

/** 日期或時間真的變了才把 SEQUENCE 加一。 */
function bump<T extends Timed>(next: T, prev: T): T {
  const changed =
    next.date !== prev.date ||
    next.start !== prev.start ||
    next.end !== prev.end;
  return changed ? { ...next, sequence: (prev.sequence ?? 0) + 1 } : prev;
}

/** 改開始時間：保持聚會長度，結束跟著移。 */
export function moveStart<T extends Timed>(ev: T, start: string): T {
  const len = durationMinutes(ev.start, ev.end);
  return bump({ ...ev, start, end: hhmm(parseTime(start) + len) }, ev);
}

/** 改結束時間：長度跟著變。 */
export function withEnd<T extends Timed>(ev: T, end: string): T {
  return bump({ ...ev, end }, ev);
}

/** 改日期：時間不變。 */
export function withDate<T extends Timed>(ev: T, date: DateStr): T {
  return bump({ ...ev, date }, ev);
}
