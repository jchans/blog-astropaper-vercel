// 加入密碼和移除（樣本）。都是純函式；正式版要搬到伺服器檢查，
// 沒加入的人連資料都不會送到瀏覽器，猜錯幾次也要暫停。
import { SLOT_MINUTES, slotOf, statusOver } from "./schedule.ts";
import { durationMinutes } from "./ics.ts";
import { counted, eventPeople, type Gathering, type Player } from "./flow.ts";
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

/**
 * 加入畫面按下「加入」之後要做什麼。selfId 是這個瀏覽器認得的人（換了瀏覽器是 null）。
 * - problem：有問題，顯示訊息。密碼先查，錯了只說密碼不對，不透露名單。
 * - reclaim：暱稱是已加入的非團員，問「你是之前加入的某某嗎？」。
 *   輸入的是別的非團員也一樣（知道密碼就能冒充，朋友約聚會可以接受）。
 * - join：新加入（或被移除的人從頭填）。
 */
export type JoinStep =
  | { kind: "problem"; problem: string }
  | { kind: "reclaim"; id: string; name: string }
  | { kind: "join" };

export function joinStep(
  ev: Gathering,
  selfId: string | null,
  name: string,
  code: string
): JoinStep {
  const problem = (p: string): JoinStep => ({ kind: "problem", problem: p });
  const c = cleanCode(code);
  if (!isCode(c)) return problem("密碼是 " + CODE_DIGITS + " 個數字。");
  if (c !== ev.code) return problem("密碼不對，再跟主揪確認一次。");
  const n = name.trim();
  if (!n) return problem("請填暱稱。");
  if ([...n].length > NAME_MAX)
    return problem("暱稱最多 " + NAME_MAX + " 個字。");
  // 只比對看得到的人：還沒加入、被移除的不算（被移除的人照原規則從頭填）
  const other = ev.players.find(
    p => p.id !== selfId && counted(ev, p) && p.name.trim() === n
  );
  if (!other) return { kind: "join" };
  // 主揪和團員不能用暱稱接回（正式版要登入）；接回也只給非團員用，
  // 被移除的團員重新加入時撞到別人的暱稱，一律請他換一個
  const self = ev.players.find(p => p.id === selfId);
  if (other.kind !== "guest" || (self && self.kind !== "guest"))
    return problem("這個暱稱有人用了，換一個。");
  return { kind: "reclaim", id: other.id, name: other.name };
}

/** 加入前的檢查（不接回）；沒問題回傳 null。 */
export function joinProblem(
  ev: Gathering,
  id: string,
  name: string,
  code: string
): string | null {
  const s = joinStep(ev, id, name, code);
  if (s.kind === "problem") return s.problem;
  if (s.kind === "reclaim") return "這個暱稱有人用了，換一個。";
  return null;
}

/**
 * 加入後在填寫頁改暱稱的檢查：暱稱用來接回，所以不能空白、不能太長、
 * 不能跟其他算進結果的人（主揪、團員也算）一樣。沒問題回傳 null。
 */
export function renameProblem(
  ev: Gathering,
  id: string,
  name: string
): string | null {
  const n = name.trim();
  if (!n) return "暱稱不能空白。";
  if ([...n].length > NAME_MAX) return "暱稱最多 " + NAME_MAX + " 個字。";
  if (
    ev.players.some(p => p.id !== id && counted(ev, p) && p.name.trim() === n)
  )
    return "這個暱稱有人用了，換一個。";
  return null;
}

/**
 * 按「是，接著填」時再檢查一次：問完到按下之間，主揪可能換了密碼或移除了他。
 * 沒問題回傳 null；接回不改聚會資料（名單人數不變，已送出的回答照舊）。
 */
export function reclaimProblem(
  ev: Gathering,
  id: string,
  code: string
): string | null {
  if (cleanCode(code) !== ev.code) return "密碼不對，再跟主揪確認一次。";
  const p = ev.players.find(x => x.id === id);
  if (!p || p.kind !== "guest" || !counted(ev, p))
    return "沒辦法接回，請重新輸入暱稱和密碼。";
  return null;
}

/**
 * 讀存檔裡「這個瀏覽器認得的非團員」：null 是假裝換了瀏覽器；
 * 舊存檔沒有這欄，或那個人已經不在名單上，就用範例的人。
 */
export function sanitizeGuestId(
  raw: unknown,
  ev: Gathering,
  fallback: string
): string | null {
  if (raw === null) return null;
  if (
    typeof raw === "string" &&
    ev.players.some(p => p.id === raw && p.kind === "guest")
  )
    return raw;
  return fallback;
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
