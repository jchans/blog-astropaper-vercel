// 日期一律用當地日期字串 YYYY-MM-DD，只做整數運算，不經過 Date 物件，
// 避免 UTC 轉換造成差一天。時區先固定 Asia/Taipei（UTC+8，1979 年後沒有日光節約）。

export type DateStr = string;

const DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;
const TIME_RE = /^(\d{2}):(\d{2})$/;

/** 1970-01-01 起算的天數（Howard Hinnant 的 days_from_civil）。 */
export function daysFromCivil(y: number, m: number, d: number): number {
  const yy = m <= 2 ? y - 1 : y;
  const era = Math.floor(yy / 400);
  const yoe = yy - era * 400;
  const doy = Math.floor((153 * (m + (m > 2 ? -3 : 9)) + 2) / 5) + d - 1;
  const doe = yoe * 365 + Math.floor(yoe / 4) - Math.floor(yoe / 100) + doy;
  return era * 146097 + doe - 719468;
}

/** daysFromCivil 的反運算，回傳 [年, 月, 日]。 */
export function civilFromDays(days: number): [number, number, number] {
  const z = days + 719468;
  const era = Math.floor(z / 146097);
  const doe = z - era * 146097;
  const yoe = Math.floor(
    (doe -
      Math.floor(doe / 1460) +
      Math.floor(doe / 36524) -
      Math.floor(doe / 146096)) /
      365
  );
  const doy = doe - (365 * yoe + Math.floor(yoe / 4) - Math.floor(yoe / 100));
  const mp = Math.floor((5 * doy + 2) / 153);
  const d = doy - Math.floor((153 * mp + 2) / 5) + 1;
  const m = mp < 10 ? mp + 3 : mp - 9;
  return [yoe + era * 400 + (m <= 2 ? 1 : 0), m, d];
}

export function isDate(s: string): boolean {
  const m = DATE_RE.exec(s);
  if (!m) return false;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const back = civilFromDays(daysFromCivil(y, mo, d));
  return back[0] === y && back[1] === mo && back[2] === d;
}

export function toDays(s: DateStr): number {
  if (!isDate(s)) throw new Error("日期格式不對：" + s);
  const m = DATE_RE.exec(s)!;
  return daysFromCivil(Number(m[1]), Number(m[2]), Number(m[3]));
}

const pad = (n: number, w = 2) => String(n).padStart(w, "0");

export function fromDays(days: number): DateStr {
  const [y, m, d] = civilFromDays(days);
  return pad(y, 4) + "-" + pad(m) + "-" + pad(d);
}

export function addDays(s: DateStr, n: number): DateStr {
  return fromDays(toDays(s) + n);
}

/** 星期幾：0 是週一，6 是週日。 */
export function weekday(s: DateStr): number {
  // 1970-01-01 是週四
  return (((toDays(s) + 3) % 7) + 7) % 7;
}

/** from 到 to 的每一天（含頭尾）；from 比 to 晚就是空的。 */
export function datesBetween(from: DateStr, to: DateStr): DateStr[] {
  const a = toDays(from);
  const b = toDays(to);
  const out: DateStr[] = [];
  for (let d = a; d <= b; d++) out.push(fromDays(d));
  return out;
}

/** "HH:MM" 轉成當天的第幾分鐘。 */
export function parseTime(t: string): number {
  const m = TIME_RE.exec(t);
  if (!m || Number(m[1]) > 23 || Number(m[2]) > 59)
    throw new Error("時間格式不對：" + t);
  return Number(m[1]) * 60 + Number(m[2]);
}

export const WEEKDAY_NAMES = ["一", "二", "三", "四", "五", "六", "日"];

/** 顯示用，例如「1/6（二）」。 */
export function shortDate(s: DateStr): string {
  const [, m, d] = civilFromDays(toDays(s));
  return m + "/" + d + "（" + WEEKDAY_NAMES[weekday(s)] + "）";
}

/** 找時間最多看幾天，避免範圍打錯（例如年份打到一半）時算到卡住。 */
export const MAX_RANGE_DAYS = 90;

/** 日期範圍有問題時回傳說明，沒問題回傳 null。 */
export function rangeProblem(
  from: string,
  to: string,
  max = MAX_RANGE_DAYS
): string | null {
  if (!isDate(from) || !isDate(to)) return "日期格式不對。";
  const n = toDays(to) - toDays(from) + 1;
  if (n < 1) return "「從」的日期比「到」晚，請對調。";
  if (n > max)
    return "日期範圍最多 " + max + " 天，現在是 " + n + " 天，請縮短。";
  return null;
}

/** 畫面用的日期清單：範圍有問題（rangeProblem）就回傳空的，不會產生幾十萬天。 */
export function safeDatesBetween(from: string, to: string): DateStr[] {
  return rangeProblem(from, to) ? [] : datesBetween(from, to);
}
