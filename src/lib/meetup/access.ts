// 加入密碼和移除（樣本）。都是純函式；正式版要搬到伺服器檢查，
// 沒加入的人連資料都不會送到瀏覽器，猜錯幾次也要暫停。
import { SLOT_MINUTES, slotOf, statusOver } from "./schedule.ts";
import { durationMinutes } from "./ics.ts";
import { eventPeople, type Gathering, type Player } from "./flow.ts";
import { CODE_DIGITS, cleanCode, isCode, newCode } from "./code.ts";

export { CODE_DIGITS, cleanCode, isCode, newCode };

export const NAME_MAX = 20;

/** in：看得到；join：還沒加入，只看得到加入畫面；removed：被移除了。 */
export type Access = "in" | "join" | "removed";

export function accessOf(ev: Gathering, id: string): Access {
  if (id === ev.organizerId) return "in";
  if (ev.removed.includes(id)) return "removed";
  return ev.players.find(p => p.id === id)?.joined ? "in" : "join";
}

/** 加入前的檢查；沒問題回傳 null。 */
export function joinProblem(
  ev: Gathering,
  id: string,
  name: string,
  code: string
): string | null {
  const n = name.trim();
  if (!n) return "請填暱稱。";
  if ([...n].length > NAME_MAX) return "暱稱最多 " + NAME_MAX + " 個字。";
  const c = cleanCode(code);
  if (!isCode(c)) return "密碼是 " + CODE_DIGITS + " 個數字。";
  if (c !== ev.code) return "密碼不對，再跟主揪確認一次。";
  // 密碼對了才查暱稱重複，不然沒有密碼的人也能試出名單上有誰
  if (
    ev.players.some(
      p => p.id !== id && !ev.removed.includes(p.id) && p.name.trim() === n
    )
  )
    return "這個暱稱有人用了，換一個。";
  return null;
}

/** 用暱稱和密碼加入。被移除的人用新密碼可以再加入，從頭開始填。 */
export function join(
  ev: Gathering,
  id: string,
  name: string,
  code: string
): { ev: Gathering; problem: string | null } {
  if (accessOf(ev, id) === "in") return { ev, problem: null };
  const problem = joinProblem(ev, id, name, code);
  if (problem) return { ev, problem };
  const found = ev.players.some(p => p.id === id);
  const fresh = (p: Player): Player => ({
    ...p,
    name: name.trim(),
    joined: true,
    answers: {},
    submitted: false,
  });
  return {
    problem: null,
    ev: {
      ...ev,
      removed: ev.removed.filter(x => x !== id),
      players: found
        ? ev.players.map(p => (p.id === id ? fresh(p) : p))
        : [
            ...ev.players,
            fresh({
              id,
              name,
              kind: "guest",
              answers: {},
              submitted: false,
              joined: false,
            }),
          ],
    },
  };
}

/** 主揪自己改密碼。已經加入的人不受影響。 */
export function setCode(
  ev: Gathering,
  code: string
): { ev: Gathering; problem: string | null } {
  const c = cleanCode(code);
  if (!isCode(c))
    return { ev, problem: "密碼要是 " + CODE_DIGITS + " 個數字。" };
  return { ev: { ...ev, code: c }, problem: null };
}

/** 選定的時間有哪些人能到（可以＋勉強）。沒選定或時間有問題是 null。 */
export function pickAttending(ev: Gathering): string[] | null {
  const p = ev.pick;
  if (!p) return null;
  const minutes = durationMinutes(p.start, p.end);
  if (!minutes) return null;
  const length = Math.ceil(minutes / SLOT_MINUTES);
  const start = slotOf(p.start);
  return eventPeople(ev)
    .filter(x => {
      const s = statusOver(x, p.date, start, length);
      return s === "yes" || s === "maybe";
    })
    .map(x => x.id);
}

export interface Removal {
  ev: Gathering;
  /** 自動換的新密碼。 */
  code: string;
  /** 選定的時間，移除前後能到的人數；沒選定是 null。 */
  pick: { before: number; after: number } | null;
}

/**
 * 主揪移除一個人：他看不到這場聚會、回答拿掉不算，也從必到名單拿掉；
 * 同時換新密碼。主揪自己不能移除；已經移除的回傳 null。
 */
export function removePlayer(
  ev: Gathering,
  id: string,
  rand: () => number = Math.random
): Removal | null {
  if (id === ev.organizerId || ev.removed.includes(id)) return null;
  if (!ev.players.some(p => p.id === id)) return null;
  const before = pickAttending(ev);
  const code = newCode(rand, ev.code);
  const next: Gathering = {
    ...ev,
    code,
    removed: [...ev.removed, id],
    required: ev.required.filter(x => x !== id),
    players: ev.players.map(p =>
      p.id === id ? { ...p, joined: false, answers: {}, submitted: false } : p
    ),
  };
  const after = pickAttending(next);
  return {
    ev: next,
    code,
    pick:
      before && after ? { before: before.length, after: after.length } : null,
  };
}
