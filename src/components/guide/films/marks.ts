// 「想看／看過」只存在這台裝置的瀏覽器（localStorage），不會傳到網站。
export type Mark = "want" | "seen";
const KEY = "films-2027-marks";

/** 讀不到（瀏覽器不讓存）時回傳 null */
export function readMarks(): Record<string, Mark> | null {
  try {
    const raw = localStorage.getItem(KEY);
    const v = raw ? JSON.parse(raw) : {};
    return v && typeof v === "object" ? v : {};
  } catch {
    return null;
  }
}

export function saveMarks(m: Record<string, Mark>) {
  try {
    localStorage.setItem(KEY, JSON.stringify(m));
  } catch {
    // 存不了就算了，按鈕狀態只維持到關掉頁面
  }
}
