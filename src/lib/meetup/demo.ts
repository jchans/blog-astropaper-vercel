// 樣本的虛構資料。人名、團名都是虛構的。
import { addDays, weekday, type DateStr } from "./dates.ts";
import { slotOf, weeklyKey, type Avail } from "./schedule.ts";
import {
  answerAll,
  answerNone,
  type Answers,
  type Gathering,
  type Player,
  type PlayerKind,
  type Range,
} from "./flow.ts";

/** 樣本裡每個身分扮演誰。 */
export const ACTING: Record<PlayerKind, string> = {
  organizer: "rabbit",
  member: "penguin",
  guest: "goose",
};

/** "19:00" → 格子；"隔天 01:00" 寫成 "25:00"。 */
const t = (s: string) => {
  const [h, m] = s.split(":").map(Number);
  return h >= 24
    ? slotOf(
        String(h - 24).padStart(2, "0") + ":" + String(m).padStart(2, "0")
      ) + 48
    : slotOf(s);
};
const r = (a: string, b: string): Range => ({ start: t(a), end: t(b) });

/** 範圍裡第 k 個（從 0 算）星期 wd（0 是週一）的日期。 */
function nth(start: DateStr, wd: number, k: number): DateStr {
  return addDays(start, ((wd - weekday(start) + 7) % 7) + 7 * k);
}

function partial(ranges: [string, string, Avail][]): Answers[string] {
  const cells: Record<number, Avail> = {};
  for (const [a, b, v] of ranges)
    for (let s = t(a); s < t(b); s++) cells[s] = v;
  return { mode: "partial", cells };
}

function usual(
  rows: [number[], string, string, Avail][]
): Record<string, Avail> {
  const out: Record<string, Avail> = {};
  for (const [wds, a, b, v] of rows)
    for (const wd of wds)
      for (let s = t(a); s < t(b); s++) out[weeklyKey(wd, s)] = v;
  return out;
}

const player = (
  id: string,
  name: string,
  kind: PlayerKind,
  extra: Partial<Player> = {}
): Player => ({
  id,
  name,
  kind,
  answers: {},
  submitted: false,
  // 主揪和團員一開始就在；非團員要輸入密碼，範例裡送出過的算加入了
  joined: kind !== "guest" || extra.submitted === true,
  ...extra,
});

export function demoGathering(today: DateStr): Gathering {
  const from = addDays(today, 1);
  const fri = nth(from, 4, 0);
  const sat = nth(from, 5, 0);
  const sat2 = nth(from, 5, 1);
  const windows = {
    [fri]: [r("19:00", "23:00")],
    [sat]: [r("14:00", "18:00"), r("19:00", "25:00")],
    [sat2]: [r("13:00", "22:00")],
  };
  const all = (d: DateStr) => answerAll(windows[d]);
  const none = (d: DateStr) => answerNone(windows[d]);
  return {
    title: "虛構的週末桌遊團：下次聚會",
    length: 6,
    dates: [fri, sat, sat2].sort(),
    windows,
    organizerId: "rabbit",
    players: [
      player("rabbit", "兔兔", "organizer"),
      player("bear", "熊熊", "member", {
        submitted: true,
        answers: {
          [fri]: none(fri),
          [sat]: partial([
            ["14:00", "18:00", "no"],
            ["19:00", "25:00", "yes"],
          ]),
          [sat2]: all(sat2),
        },
      }),
      player("cat", "貓貓", "member", {
        submitted: true,
        answers: {
          [fri]: partial([
            ["19:00", "20:00", "maybe"],
            ["20:00", "23:00", "yes"],
          ]),
          [sat]: all(sat),
          [sat2]: partial([
            ["13:00", "17:00", "yes"],
            ["17:00", "22:00", "no"],
          ]),
        },
      }),
      player("fox", "狐狸", "guest", {
        submitted: true,
        answers: {
          [fri]: all(fri),
          [sat]: partial([
            ["14:00", "18:00", "yes"],
            ["19:00", "22:00", "yes"],
            ["22:00", "25:00", "no"],
          ]),
          [sat2]: none(sat2),
        },
      }),
      player("penguin", "企鵝", "member", {
        usual: usual([
          [[4], "19:00", "24:00", "yes"],
          [[5], "15:00", "24:00", "yes"],
          [[6], "00:00", "01:00", "maybe"],
        ]),
      }),
      player("goose", "路人鵝", "guest"),
    ],
    removed: [],
    code: "2468",
    minPeople: 4,
    required: ["rabbit"],
    pick: null,
  };
}
