// 樣本的虛構資料。人名、團名都是虛構的。
import { addDays, weekday, type DateStr } from "./dates.ts";
import {
  SLOTS_PER_DAY,
  fillRange,
  slotOf,
  weeklyKey,
  type Avail,
  type CandidateCells,
  type Person,
} from "./schedule.ts";

export type Scenario = "group" | "oneoff";
export type Role = "organizer" | "member" | "guest";

export interface Pick {
  date: DateStr;
  start: string;
  end: string;
  title: string;
  /** 選定時產生，之後改期沿用。 */
  uid: string;
  /** 改期一次加一。 */
  sequence: number;
  /** 選的建議是一段範圍時記下來（日期、最早和最晚的開始時間），顯示說明用。 */
  suggested?: { date: DateStr; from: string; to: string };
}

export interface Meetup {
  scenario: Scenario;
  title: string;
  people: Person[];
  roles: Record<string, Role>;
  removed: string[];
  from: DateStr;
  to: DateStr;
  /** 聚會要幾格。 */
  length: number;
  minPeople: number;
  required: string[];
  /** 一次性聚會的候選格子。 */
  candidates?: CandidateCells;
  pick: Pick | null;
}

/** 每個身分在樣本裡扮演誰。 */
export const ACTING: Record<Scenario, Partial<Record<Role, string>>> = {
  group: { organizer: "rabbit", member: "bear", guest: "goose" },
  oneoff: { organizer: "cucumber", guest: "tomato" },
};

const t = (s: string) => (s === "24:00" ? SLOTS_PER_DAY : slotOf(s));

function weekly(p: Person, wds: number[], from: string, to: string, v: Avail) {
  for (const wd of wds)
    fillRange(p.weekly, s => weeklyKey(wd, s), t(from), t(to), v);
}
function day(p: Person, d: DateStr, from: string, to: string, v: Avail) {
  p.overrides[d] ??= {};
  fillRange(p.overrides[d], s => s, t(from), t(to), v);
}
const person = (id: string, name: string): Person => ({
  id,
  name,
  weekly: {},
  overrides: {},
});

/** 範圍裡第 k 個（從 0 算）星期 wd 的日期。 */
function nth(start: DateStr, wd: number, k: number): DateStr {
  return addDays(start, ((wd - weekday(start) + 7) % 7) + 7 * k);
}

const WEEKDAYS = [0, 1, 2, 3, 4];

export function groupDemo(today: DateStr): Meetup {
  const from = addDays(today, 1);
  const sat0 = nth(from, 5, 0);
  const sat1 = nth(from, 5, 1);
  const sun0 = nth(from, 6, 0);

  const rabbit = person("rabbit", "兔兔");
  weekly(rabbit, WEEKDAYS, "19:00", "23:00", "yes");
  weekly(rabbit, [5], "13:00", "24:00", "yes");
  weekly(rabbit, [6], "13:00", "18:00", "maybe");

  const bear = person("bear", "熊熊");
  weekly(bear, [1, 3], "19:30", "22:30", "yes");
  weekly(bear, [5], "14:00", "22:00", "yes");
  weekly(bear, [5], "22:00", "24:00", "maybe");
  weekly(bear, [6], "14:00", "20:00", "yes");
  day(bear, sat1, "13:00", "18:00", "no");

  const cat = person("cat", "貓貓");
  weekly(cat, [5, 6], "10:00", "24:00", "yes");
  weekly(cat, WEEKDAYS, "20:00", "23:00", "maybe");
  weekly(cat, [2], "18:00", "24:00", "no");

  const fox = person("fox", "狐狸");
  day(fox, sat0, "15:00", "23:00", "yes");
  day(fox, sun0, "14:00", "18:00", "yes");

  const penguin = person("penguin", "企鵝");
  weekly(penguin, [4], "19:00", "24:00", "yes");
  weekly(penguin, [5], "15:00", "24:00", "yes");
  weekly(penguin, [6], "00:00", "01:00", "yes");
  weekly(penguin, [6], "01:00", "24:00", "no");

  const goose = person("goose", "路人鵝");
  day(goose, sat0, "14:00", "22:00", "yes");
  day(goose, sat1, "18:00", "23:00", "maybe");

  return {
    scenario: "group",
    title: "虛構的週末桌遊團：下次聚會",
    people: [rabbit, bear, cat, fox, penguin, goose],
    roles: {
      rabbit: "organizer",
      bear: "member",
      cat: "member",
      fox: "member",
      penguin: "member",
      goose: "guest",
    },
    removed: [],
    from,
    to: addDays(from, 13),
    length: 8,
    minPeople: 4,
    required: ["rabbit"],
    pick: null,
  };
}

export function oneoffDemo(today: DateStr): Meetup {
  const from = addDays(today, 1);
  const fri = nth(from, 4, 0);
  const sat = nth(from, 5, 0);
  const sun = nth(from, 6, 1);
  const range = (a: string, b: string) =>
    Array.from({ length: t(b) - t(a) }, (_, i) => t(a) + i);
  const candidates: CandidateCells = {
    [fri]: range("18:00", "23:00"),
    [sat]: range("11:00", "22:00"),
    [sun]: range("11:00", "17:00"),
  };

  const cucumber = person("cucumber", "小黃瓜");
  day(cucumber, fri, "18:30", "23:00", "yes");
  day(cucumber, sat, "11:00", "17:00", "yes");
  day(cucumber, sat, "17:00", "22:00", "maybe");
  day(cucumber, sun, "11:00", "17:00", "yes");

  const tomato = person("tomato", "番茄");
  day(tomato, fri, "19:00", "23:00", "yes");
  day(tomato, sat, "14:00", "22:00", "yes");

  const corn = person("corn", "玉米");
  day(corn, fri, "18:00", "21:00", "no");
  day(corn, fri, "21:00", "23:00", "maybe");
  day(corn, sat, "11:00", "15:00", "no");
  day(corn, sat, "15:00", "22:00", "yes");
  day(corn, sun, "11:00", "17:00", "yes");

  const eggplant = person("eggplant", "茄子");
  day(eggplant, fri, "18:00", "23:00", "maybe");
  day(eggplant, sat, "16:00", "22:00", "yes");

  const pumpkin = person("pumpkin", "南瓜");

  const dates = Object.keys(candidates).sort();
  return {
    scenario: "oneoff",
    title: "虛構的同學會（一次性聚會）",
    people: [cucumber, tomato, corn, eggplant, pumpkin],
    roles: {
      cucumber: "organizer",
      tomato: "guest",
      corn: "guest",
      eggplant: "guest",
      pumpkin: "guest",
    },
    removed: [],
    from: dates[0],
    to: dates[dates.length - 1],
    length: 6,
    minPeople: 4,
    required: ["cucumber"],
    candidates,
    pick: null,
  };
}

/** 「復原上一步」只記填時間的資料：那個人的每週和例外；一次性聚會再加候選格子和它決定的日期範圍。 */
export interface FillSnapshot {
  personId: string;
  weekly: string;
  overrides: string;
  candidates?: string;
  from?: DateStr;
  to?: DateStr;
}

export function fillSnapshot(m: Meetup, personId: string): FillSnapshot {
  const p = m.people.find(x => x.id === personId);
  const s: FillSnapshot = {
    personId,
    weekly: JSON.stringify(p?.weekly ?? {}),
    overrides: JSON.stringify(p?.overrides ?? {}),
  };
  if (m.scenario === "oneoff") {
    s.candidates = JSON.stringify(m.candidates ?? {});
    s.from = m.from;
    s.to = m.to;
  }
  return s;
}

/** 把填時間的資料還原，條件、選定時間、成員名單都不動。回傳新的 Meetup，不改原本的。 */
export function restoreFill(m: Meetup, s: FillSnapshot): Meetup {
  const people = m.people.map(p =>
    p.id === s.personId
      ? {
          ...p,
          weekly: JSON.parse(s.weekly),
          overrides: JSON.parse(s.overrides),
        }
      : p
  );
  const next: Meetup = { ...m, people };
  if (m.scenario === "oneoff" && s.candidates !== undefined) {
    next.candidates = JSON.parse(s.candidates);
    if (s.from) next.from = s.from;
    if (s.to) next.to = s.to;
  }
  return next;
}
