// 找聚會時間樣本的畫面。資料只存在瀏覽器的 localStorage。
import {
  WEEKDAY_NAMES,
  addDays,
  safeDatesBetween,
  rangeProblem,
  shortDate,
  type DateStr,
} from "./dates.ts";
import {
  SLOTS_PER_DAY,
  SLOT_MINUTES,
  availabilityOn,
  findTimes,
  isOverridden,
  slotOf,
  slotTime,
  weeklyKey,
  type Avail,
  type Option,
  type Status,
} from "./schedule.ts";
import {
  buildIcs,
  eventTimes,
  googleCalendarUrl,
  makeUid,
  moveStart,
  withDate,
  withEnd,
  type MeetupEvent,
} from "./ics.ts";
import {
  ACTING,
  fillSnapshot,
  restoreFill,
  type FillSnapshot,
  type Meetup,
  groupDemo,
  oneoffDemo,
  type Role,
  type Scenario,
} from "./demo.ts";

type Tab = "weekly" | "dates" | "candidates";
type Brush = Avail | "clear" | "cand" | "uncand";

interface Ui {
  scenario: Scenario;
  as: Role;
  tab: Tab;
  /** 每週固定時是 "0"–"6"，其他是日期。 */
  day: string;
  brush: Brush;
  anchor: { day: string; tab: Tab; slot: number } | null;
  early: boolean;
  hint: string;
  /** 「從…到…」選的格子，重畫後保留。 */
  rangeFrom: number;
  rangeTo: number;
}

interface Saved {
  v: 4;
  data: Record<Scenario, Meetup>;
  ui: Pick<Ui, "scenario" | "as">;
}

const KEY = "meetup-demo-v4";
const DAY_START = slotOf("08:00");

const STATUS: Record<Status, { sym: string; word: string; cls: string }> = {
  yes: {
    sym: "✓",
    word: "可以",
    cls: "border-emerald-700 bg-emerald-100 text-emerald-950 dark:border-emerald-400 dark:bg-emerald-900/60 dark:text-emerald-50",
  },
  maybe: {
    sym: "△",
    word: "勉強",
    cls: "border-amber-700 bg-amber-100 text-amber-950 dark:border-amber-400 dark:bg-amber-900/50 dark:text-amber-50",
  },
  no: {
    sym: "✕",
    word: "不行",
    cls: "border-stone-600 bg-stone-300 text-stone-900 dark:border-stone-400 dark:bg-stone-700 dark:text-stone-50",
  },
  unset: {
    sym: "·",
    word: "還沒填",
    cls: "border-dashed border-foreground/40 bg-background text-foreground/80",
  },
};
const ROLE_NAMES: Record<Role, string> = {
  organizer: "主揪",
  member: "團員",
  guest: "非團員",
};

function taipeiToday(): DateStr {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Taipei",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

function freshData(): Record<Scenario, Meetup> {
  const today = taipeiToday();
  return { group: groupDemo(today), oneoff: oneoffDemo(today) };
}

function load(): Saved {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const s = JSON.parse(raw) as Saved;
      if (s.v === 4) return s;
    }
  } catch {
    // 讀不到就用新的範例資料
  }
  return {
    v: 4,
    data: freshData(),
    ui: { scenario: "group", as: "organizer" },
  };
}

const saved = load();
let data = saved.data;
const ui: Ui = {
  scenario: saved.ui.scenario,
  as: saved.ui.as,
  tab: "weekly",
  day: "5",
  brush: "yes",
  anchor: null,
  early: false,
  hint: "",
  rangeFrom: slotOf("19:00"),
  rangeTo: slotOf("23:00"),
};

/** 復原上一步：只記一步。 */
let undo: { scenario: Scenario; snapshot: FillSnapshot } | null = null;
function remember() {
  undo = { scenario: ui.scenario, snapshot: fillSnapshot(m(), meId()) };
}

// 網址參數：截圖和分享畫面用，例如 ?s=oneoff&as=guest&pick=1
const params = new URLSearchParams(location.search);
const ps = params.get("s");
if (ps === "group" || ps === "oneoff") ui.scenario = ps;
const pa = params.get("as");
if (pa === "organizer" || pa === "member" || pa === "guest") ui.as = pa;
if (params.get("early") === "1") ui.early = true;

function save() {
  try {
    localStorage.setItem(
      KEY,
      JSON.stringify({ v: 4, data, ui: { scenario: ui.scenario, as: ui.as } })
    );
  } catch {
    // 瀏覽器不讓存就算了，重新整理會回到範例資料
  }
}

const esc = (s: string) =>
  s.replace(
    /[&<>"']/g,
    c =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ]!
  );
const m = () => data[ui.scenario];
const meId = () => ACTING[ui.scenario][ui.as]!;
const me = () => m().people.find(p => p.id === meId())!;
const nameOf = (id: string) => m().people.find(p => p.id === id)?.name ?? id;
const active = () => m().people.filter(p => !m().removed.includes(p.id));
const hours = (slots: number) => {
  const h = (slots * SLOT_MINUTES) / 60;
  return (Number.isInteger(h) ? String(h) : h.toFixed(1)) + " 小時";
};
const endLabel = (slot: number) =>
  (slot >= SLOTS_PER_DAY ? "隔天 " : "") + slotTime(slot);

function roleFixups() {
  if (ui.scenario === "oneoff" && ui.as === "member") ui.as = "guest";
  const tabs = allowedTabs();
  if (!tabs.includes(ui.tab)) ui.tab = tabs[0];
  const days = dayChoices().map(d => d.v);
  if (!days.includes(ui.day)) {
    const cands = Object.keys(m().candidates ?? {}).sort();
    ui.day =
      ui.tab === "candidates" && cands.length ? cands[0] : (days[0] ?? "");
  }
  const brushes = allowedBrushes().map(b => b.v);
  if (!brushes.includes(ui.brush)) ui.brush = brushes[0];
}

function allowedTabs(): Tab[] {
  if (ui.scenario === "oneoff")
    return ui.as === "organizer" ? ["dates", "candidates"] : ["dates"];
  return ui.as === "guest" ? ["dates"] : ["weekly", "dates"];
}

function dayChoices(): { v: string; label: string }[] {
  if (ui.tab === "weekly")
    return WEEKDAY_NAMES.map((n, i) => ({ v: String(i), label: "週" + n }));
  const mt = m();
  if (ui.scenario === "oneoff" && ui.tab === "dates")
    return Object.keys(mt.candidates ?? {})
      .filter(d => (mt.candidates![d] ?? []).length > 0)
      .sort()
      .map(d => ({ v: d, label: shortDate(d) }));
  const from = ui.tab === "candidates" ? addDays(taipeiToday(), 1) : mt.from;
  const to = ui.tab === "candidates" ? addDays(from, 20) : mt.to;
  return safeDatesBetween(from, to).map(d => ({ v: d, label: shortDate(d) }));
}

function allowedBrushes(): { v: Brush; label: string }[] {
  if (ui.tab === "candidates")
    return [
      { v: "cand", label: "設成候選" },
      { v: "uncand", label: "取消候選" },
    ];
  const clear =
    ui.tab === "dates" && Object.keys(me().weekly).length > 0
      ? "清除例外"
      : "清除";
  return [
    { v: "yes", label: "✓ 可以" },
    { v: "maybe", label: "△ 勉強" },
    { v: "no", label: "✕ 不行" },
    { v: "clear", label: clear },
  ];
}

/** 目前畫面上一格的狀態。 */
function cellState(slot: number): {
  status: Status;
  override: boolean;
  cand: boolean;
} {
  const p = me();
  const mt = m();
  if (ui.tab === "weekly")
    return {
      status: p.weekly[weeklyKey(Number(ui.day), slot)] ?? "unset",
      override: false,
      cand: true,
    };
  const cand = Boolean(mt.candidates?.[ui.day]?.includes(slot));
  return {
    status: availabilityOn(p, ui.day, slot) ?? "unset",
    override: Object.keys(p.weekly).length > 0 && isOverridden(p, ui.day, slot),
    cand,
  };
}

function visibleSlots(): number[] {
  const all = Array.from({ length: SLOTS_PER_DAY }, (_, i) => i);
  if (ui.scenario === "oneoff" && ui.tab === "dates")
    return m().candidates?.[ui.day] ?? [];
  return ui.early ? all : all.filter(s => s >= DAY_START);
}

/** 把一段格子（含頭不含尾）設成目前的筆刷。 */
function paint(day: string, from: number, to: number) {
  const p = me();
  const mt = m();
  for (let s = from; s < to; s++) {
    if (ui.tab === "weekly") {
      const k = weeklyKey(Number(day), s);
      if (ui.brush === "clear") delete p.weekly[k];
      else p.weekly[k] = ui.brush as Avail;
    } else if (ui.tab === "candidates") {
      mt.candidates ??= {};
      const set = new Set(mt.candidates[day] ?? []);
      if (ui.brush === "cand") set.add(s);
      else set.delete(s);
      mt.candidates[day] = [...set].sort((a, b) => a - b);
      if (mt.candidates[day].length === 0) delete mt.candidates[day];
    } else {
      if (ui.scenario === "oneoff" && !mt.candidates?.[day]?.includes(s))
        continue;
      if (ui.brush === "clear") {
        if (p.overrides[day]) delete p.overrides[day][s];
      } else {
        p.overrides[day] ??= {};
        p.overrides[day][s] = ui.brush as Avail;
      }
    }
  }
  if (p.overrides[day] && Object.keys(p.overrides[day]).length === 0)
    delete p.overrides[day];
  if (ui.tab === "candidates") syncOneoffRange();
}

function syncOneoffRange() {
  const mt = m();
  const dates = Object.keys(mt.candidates ?? {}).sort();
  if (dates.length) {
    mt.from = dates[0];
    mt.to = dates[dates.length - 1];
  }
}

function copyDay(targets: string[]) {
  const p = me();
  const mt = m();
  for (const t of targets) {
    if (t === ui.day) continue;
    if (ui.tab === "weekly") {
      for (let s = 0; s < SLOTS_PER_DAY; s++) {
        const v = p.weekly[weeklyKey(Number(ui.day), s)];
        if (v) p.weekly[weeklyKey(Number(t), s)] = v;
        else delete p.weekly[weeklyKey(Number(t), s)];
      }
    } else if (ui.tab === "candidates") {
      mt.candidates ??= {};
      mt.candidates[t] = [...(mt.candidates[ui.day] ?? [])];
      if (!mt.candidates[t].length) delete mt.candidates[t];
    } else {
      const src = p.overrides[ui.day] ?? {};
      const out: Record<number, Avail> = {};
      for (const [s, v] of Object.entries(src)) {
        if (
          ui.scenario === "oneoff" &&
          !mt.candidates?.[t]?.includes(Number(s))
        )
          continue;
        out[Number(s)] = v;
      }
      if (Object.keys(out).length) p.overrides[t] = out;
      else delete p.overrides[t];
    }
  }
  if (ui.tab === "candidates") syncOneoffRange();
}

// ---------- 畫面 ----------

const btn =
  "rounded border border-border px-3 py-2 text-sm hover:border-accent disabled:opacity-50 min-h-11";
const btnOn = "border-accent bg-accent text-background font-semibold";
const seg = (on: boolean) => btn + (on ? " " + btnOn : "");
const h2 = "mt-10 text-xl font-bold text-accent";

function scenarioBar(): string {
  const items: [Scenario, string, string][] = [
    ["group", "固定的團", "每週固定的時間填一次，之後只改例外"],
    ["oneoff", "一次性聚會", "不用建團，主揪挑幾個候選時間，大家從連結進來填"],
  ];
  return (
    '<div class="mt-4 grid gap-2 sm:grid-cols-2" role="group" aria-label="範例">' +
    items
      .map(
        ([v, t, d]) =>
          '<button type="button" data-act="scenario" data-v="' +
          v +
          '" aria-pressed="' +
          (ui.scenario === v) +
          '" class="' +
          seg(ui.scenario === v) +
          ' text-left"><span class="block font-semibold">' +
          t +
          '</span><span class="block text-xs opacity-90">' +
          d +
          "</span></button>"
      )
      .join("") +
    "</div>"
  );
}

function roleBar(): string {
  const roles = Object.keys(ACTING[ui.scenario]) as Role[];
  const label = (r: Role) =>
    ui.scenario === "oneoff" && r === "guest" ? "參加的人" : ROLE_NAMES[r];
  return (
    '<p class="mt-6 text-sm font-semibold">假裝成：</p><div class="mt-1 flex flex-wrap gap-2" role="group" aria-label="身分">' +
    roles
      .map(
        r =>
          '<button type="button" data-act="role" data-v="' +
          r +
          '" aria-pressed="' +
          (ui.as === r) +
          '" class="' +
          seg(ui.as === r) +
          '">' +
          label(r) +
          "（" +
          esc(nameOf(ACTING[ui.scenario][r]!)) +
          "）</button>"
      )
      .join("") +
    '</div><p class="mt-2 text-sm">' +
    roleNote() +
    "</p>"
  );
}

function roleNote(): string {
  if (ui.scenario === "oneoff")
    return ui.as === "organizer"
      ? "主揪先挑候選時間，再設條件、選定時間。主揪自己也要填能不能到。"
      : "從主揪給的連結進來，填暱稱，只填主揪挑的候選時間。不用填每週固定的時間。";
  return {
    organizer: "主揪：填自己的時間、設定條件、看建議、選定時間、移除成員。",
    member: "團員：填自己每週固定的時間和例外，看建議和結果。",
    guest:
      "非團員：拿連結進來，只填這一次聚會範圍裡的日期，看不到團員每週的時間。",
  }[ui.as];
}

function fillSection(): string {
  const tabs = allowedTabs();
  const tabNames: Record<Tab, string> = {
    weekly: "每週固定",
    dates:
      ui.scenario === "oneoff"
        ? "填能不能到"
        : ui.as === "guest"
          ? "這次的日期"
          : "單日例外",
    candidates: "挑候選時間",
  };
  let h =
    '<h2 class="' + h2 + '" id="fill">填時間：' + esc(me().name) + "</h2>";
  if (tabs.length > 1)
    h +=
      '<div class="mt-3 flex flex-wrap gap-2" role="group" aria-label="填哪一種">' +
      tabs
        .map(
          t =>
            '<button type="button" data-act="tab" data-v="' +
            t +
            '" aria-pressed="' +
            (ui.tab === t) +
            '" class="' +
            seg(ui.tab === t) +
            '">' +
            tabNames[t] +
            "</button>"
        )
        .join("") +
      "</div>";
  h += '<p class="mt-3 text-sm leading-relaxed">' + tabHelp() + "</p>";

  const days = dayChoices();
  if (!days.length) {
    const problem =
      ui.tab === "dates" && ui.scenario === "group"
        ? rangeProblem(m().from, m().to)
        : null;
    const msg = problem
      ? "這次聚會的日期範圍有問題，主揪要先改好：" + problem
      : "主揪還沒挑候選時間。";
    return (
      h +
      '<p class="mt-3 rounded border border-dashed p-3 text-sm">' +
      esc(msg) +
      "</p>"
    );
  }
  h +=
    '<div class="mt-3 flex gap-2 overflow-x-auto pb-2 sm:flex-wrap" role="group" aria-label="選一天">' +
    days
      .map(d => {
        const mark = dayMark(d.v);
        return (
          '<button type="button" data-act="day" data-v="' +
          d.v +
          '" aria-pressed="' +
          (ui.day === d.v) +
          '" class="' +
          seg(ui.day === d.v) +
          ' shrink-0 whitespace-nowrap">' +
          d.label +
          (mark ? '<span class="ml-1 text-xs">' + mark + "</span>" : "") +
          "</button>"
        );
      })
      .join("") +
    "</div>";

  h += quickTools();
  h += slotList();
  h += copyTools();
  h += brushBar();
  return h;
}

function dayMark(v: string): string {
  const p = me();
  if (ui.tab === "weekly") {
    let n = 0;
    for (let s = 0; s < SLOTS_PER_DAY; s++)
      if (p.weekly[weeklyKey(Number(v), s)]) n++;
    return n ? "已填 " + hours(n) : "";
  }
  if (ui.tab === "candidates") {
    const n = m().candidates?.[v]?.length ?? 0;
    return n ? "候選 " + hours(n) : "";
  }
  return p.overrides[v] && Object.keys(p.weekly).length > 0 ? "有例外" : "";
}

function tabHelp(): string {
  const how =
    "先選下面的「可以／勉強／不行」，再點一格就填一格；點第一格、再點最後一格，就填滿中間整段。";
  if (ui.tab === "weekly") return "每週都一樣的時間，填一次之後一直用。" + how;
  if (ui.tab === "candidates")
    return "挑幾個可以聚會的日期和時段，參加的人只會看到這些格子。點第一格、再點最後一格，就選一整段。";
  if (ui.scenario === "oneoff" || ui.as === "guest")
    return "只填這次聚會的日期。" + how;
  return (
    "某一天跟每週不一樣時填這裡，會蓋過那天的每週設定；標「例外」的就是。" + how
  );
}

function quickTools(): string {
  if (ui.scenario === "oneoff" && ui.tab === "dates") {
    const c = m().candidates?.[ui.day] ?? [];
    return (
      '<div class="mt-2 flex flex-wrap gap-2"><button type="button" data-act="quick" data-from="' +
      (c[0] ?? 0) +
      '" data-to="' +
      ((c[c.length - 1] ?? 0) + 1) +
      '" class="' +
      btn +
      '">這天的候選時間全部填</button></div>'
    );
  }
  const q: [string, string, string][] = [
    ui.early
      ? ["整天 00–24", "00:00", "24:00"]
      : ["整天 08–24", "08:00", "24:00"],
    ["上午 08–12", "08:00", "12:00"],
    ["下午 12–18", "12:00", "18:00"],
    ["晚上 18–24", "18:00", "24:00"],
  ];
  const opt = (sel: number, withEnd: boolean) =>
    Array.from({ length: SLOTS_PER_DAY + 1 }, (_, i) => i)
      .filter(i => (withEnd ? i > 0 : i < SLOTS_PER_DAY))
      .map(
        i =>
          '<option value="' +
          i +
          '"' +
          (i === sel ? " selected" : "") +
          ">" +
          (i === SLOTS_PER_DAY ? "24:00" : slotTime(i)) +
          "</option>"
      )
      .join("");
  const s = (t: string) => (t === "24:00" ? SLOTS_PER_DAY : slotOf(t));
  return (
    '<div class="mt-2 flex flex-wrap gap-2">' +
    q
      .map(
        ([l, a, b]) =>
          '<button type="button" data-act="quick" data-from="' +
          s(a) +
          '" data-to="' +
          s(b) +
          '" class="' +
          btn +
          '">' +
          l +
          "</button>"
      )
      .join("") +
    '</div><div class="mt-2 flex flex-wrap items-center gap-2 text-sm"><label>從 <select id="rf" data-range="from" class="rounded border border-border bg-background px-2 py-2">' +
    opt(ui.rangeFrom, false) +
    '</select></label><label>到 <select id="rt" data-range="to" class="rounded border border-border bg-background px-2 py-2">' +
    opt(ui.rangeTo, true) +
    '</select></label><button type="button" data-act="range" class="' +
    btn +
    '">填這一段</button></div>'
  );
}

function slotList(): string {
  const slots = visibleSlots();
  const cand = ui.tab === "candidates";
  let h = "";
  if (!(ui.scenario === "oneoff" && ui.tab === "dates"))
    h +=
      '<button type="button" data-act="early" class="' +
      btn +
      ' mt-1 w-full">' +
      (ui.early ? "收起凌晨 00:00–08:00" : "顯示凌晨 00:00–08:00") +
      "</button>";
  h += '<ul class="mt-2 grid gap-1 sm:block sm:columns-2 sm:gap-2" data-list>';
  for (const s of slots) {
    const c = cellState(s);
    const anchor =
      ui.anchor &&
      ui.anchor.day === ui.day &&
      ui.anchor.tab === ui.tab &&
      ui.anchor.slot === s;
    const time =
      slotTime(s) + "–" + (s + 1 === SLOTS_PER_DAY ? "24:00" : slotTime(s + 1));
    let body: string;
    let cls: string;
    let label: string;
    if (cand) {
      const on = c.cand;
      cls = on
        ? "border-accent bg-accent/15 font-semibold"
        : "border-dashed border-foreground/40";
      body = on ? "★ 候選" : "不是候選";
      label = time + "：" + body;
    } else {
      const st = STATUS[c.status];
      cls = st.cls;
      body =
        '<span aria-hidden="true" class="inline-block w-4 text-center">' +
        st.sym +
        "</span> " +
        st.word +
        (c.override
          ? ' <span class="ml-1 rounded bg-accent px-1 text-xs text-background">例外</span>'
          : "");
      label = time + "：" + st.word + (c.override ? "（單日例外）" : "");
    }
    h +=
      '<li class="sm:mb-1 sm:break-inside-avoid"><button type="button" data-act="cell" data-slot="' +
      s +
      '" data-key="cell-' +
      s +
      '" aria-label="' +
      label +
      (anchor ? "，起點" : "") +
      '" class="flex min-h-10 w-full items-center gap-3 rounded border-2 px-3 text-left text-sm ' +
      cls +
      (anchor
        ? " outline-3 outline-offset-1 outline-accent outline-solid"
        : "") +
      '"><span class="w-12 shrink-0 font-mono text-xs tabular-nums">' +
      slotTime(s) +
      "</span><span>" +
      body +
      "</span>" +
      (anchor
        ? '<span class="ml-auto text-xs font-semibold">起點</span>'
        : "") +
      "</button></li>";
  }
  h += "</ul>";
  if (!cand && !(ui.scenario === "oneoff"))
    h +=
      '<p class="mt-2 text-xs">凌晨的格子算當天：週六晚上玩到週日凌晨 1 點，要在「週日」填 00:00–01:00。</p>';
  if (
    ui.tab === "dates" &&
    me().overrides[ui.day] &&
    Object.keys(me().weekly).length > 0
  )
    h +=
      '<button type="button" data-act="restore" class="' +
      btn +
      ' mt-2">這天恢復成每週的設定</button>';
  return h;
}

function copyTools(): string {
  const days = dayChoices().filter(d => d.v !== ui.day);
  if (!days.length) return "";
  const presets =
    ui.tab === "weekly"
      ? '<button type="button" data-act="copyset" data-v="weekdays" class="' +
        btn +
        '">平日</button><button type="button" data-act="copyset" data-v="weekend" class="' +
        btn +
        '">週末</button>'
      : "";
  return (
    '<details class="mt-4 rounded border border-border p-3"><summary class="cursor-pointer text-sm font-semibold">把這天複製到其他天</summary><div class="mt-2 flex flex-wrap gap-2">' +
    days
      .map(
        d =>
          '<label class="flex min-h-11 items-center gap-1 rounded border border-border px-2 text-sm"><input type="checkbox" name="copyto" value="' +
          d.v +
          '" /> ' +
          d.label +
          "</label>"
      )
      .join("") +
    '</div><div class="mt-2 flex flex-wrap gap-2">' +
    presets +
    '<button type="button" data-act="copyset" data-v="all" class="' +
    btn +
    '">全選</button><button type="button" data-act="copyset" data-v="none" class="' +
    btn +
    '">全不選</button><button type="button" data-act="copy" class="' +
    seg(true) +
    '">複製</button></div><p class="mt-2 text-xs">勾的那幾天會整天換成這天的內容。</p></details>'
  );
}

function brushBar(): string {
  return (
    '<div class="sticky bottom-0 z-10 -mx-4 mt-4 border-t border-border bg-background/95 px-4 py-2 backdrop-blur"><div class="flex items-center gap-2"><p class="min-h-5 flex-1 text-sm font-semibold" aria-live="polite">' +
    (esc(ui.hint) ||
      '<span class="text-xs font-normal">點格子時要填：</span>') +
    '</p><button type="button" data-act="undo" class="rounded border border-border px-2 py-1 text-xs hover:border-accent disabled:opacity-40"' +
    (undo && undo.scenario === ui.scenario ? "" : " disabled") +
    '>復原上一步</button></div><div class="mt-1 grid grid-cols-4 gap-1" role="group" aria-label="要填的值">' +
    allowedBrushes()
      .map(
        b =>
          '<button type="button" data-act="brush" data-v="' +
          b.v +
          '" aria-pressed="' +
          (ui.brush === b.v) +
          '" class="' +
          seg(ui.brush === b.v) +
          ' px-1">' +
          b.label +
          "</button>"
      )
      .join("") +
    "</div></div>"
  );
}

let lastResults: Option[] = [];

function findSection(): string {
  const mt = m();
  const org = ui.as === "organizer";
  const members = active();
  let h = '<h2 class="' + h2 + '" id="find">找時間</h2>';
  const lens = Array.from({ length: 24 }, (_, i) => i + 1);
  if (org) {
    h += '<div class="mt-3 grid gap-3 text-sm sm:grid-cols-2">';
    if (mt.scenario === "group")
      h +=
        '<label class="grid gap-1">從<input type="date" data-crit="from" value="' +
        mt.from +
        '" class="rounded border border-border bg-background px-2 py-2" /></label>' +
        '<label class="grid gap-1">到<input type="date" data-crit="to" value="' +
        mt.to +
        '" class="rounded border border-border bg-background px-2 py-2" /></label>';
    h +=
      '<label class="grid gap-1">聚會要多久<select data-crit="length" class="rounded border border-border bg-background px-2 py-2">' +
      lens
        .map(
          n =>
            '<option value="' +
            n +
            '"' +
            (n === mt.length ? " selected" : "") +
            ">" +
            hours(n) +
            "</option>"
        )
        .join("") +
      "</select></label>" +
      '<label class="grid gap-1">至少幾人能到<input type="number" min="1" max="' +
      members.length +
      '" data-crit="minPeople" value="' +
      mt.minPeople +
      '" class="rounded border border-border bg-background px-2 py-2" /></label></div>' +
      '<fieldset class="mt-3 text-sm"><legend class="font-semibold">一定要到的人</legend><div class="mt-1 flex flex-wrap gap-2">' +
      members
        .map(
          p =>
            '<label class="flex min-h-11 items-center gap-1 rounded border border-border px-2"><input type="checkbox" data-crit="required" data-v="' +
            p.id +
            '" value="' +
            p.id +
            '"' +
            (mt.required.includes(p.id) ? " checked" : "") +
            " /> " +
            esc(p.name) +
            "</label>"
        )
        .join("") +
      "</div></fieldset>";
  } else {
    h +=
      '<p class="mt-3 text-sm">主揪設定的條件：' +
      shortDate(mt.from) +
      " 到 " +
      shortDate(mt.to) +
      "，聚會 " +
      hours(mt.length) +
      "，至少 " +
      mt.minPeople +
      " 人" +
      (mt.required.length
        ? "，" + mt.required.map(nameOf).map(esc).join("、") + "一定要到"
        : "") +
      "。</p>";
  }

  h += '<div id="results">' + resultsHtml() + "</div>";
  if (org) h += memberTools();
  return h;
}

function resultsHtml(): string {
  const mt = m();
  const members = active();
  const problem = rangeProblem(mt.from, mt.to);
  if (problem) {
    lastResults = [];
    return (
      '<p class="mt-4 rounded border-2 border-accent p-3 font-semibold">' +
      esc(problem) +
      "</p>"
    );
  }
  let h = "";
  const crit = {
    from: mt.from,
    to: mt.to,
    length: mt.length,
    minPeople: mt.minPeople,
    required: mt.required,
    candidates: mt.scenario === "oneoff" ? (mt.candidates ?? {}) : undefined,
  };
  const r = findTimes(members, crit);
  lastResults = r.matches.length ? r.matches : r.closest;
  if (r.matches.length) {
    h +=
      '<p class="mt-4 font-semibold">最適合的 ' +
      r.matches.length +
      " 個時間：</p>";
  } else {
    h +=
      '<p class="mt-4 rounded border-2 border-accent p-3 font-semibold">沒有符合條件的時間。' +
      (r.closest.length ? "下面是最接近的，寫了差在哪裡。" : "") +
      "</p>";
  }
  h +=
    '<ol class="mt-2 grid gap-3">' +
    lastResults.map((o, i) => optionCard(o, i, r.matches.length > 0)).join("") +
    "</ol>";
  return h;
}

function optionCard(o: Option, i: number, ok: boolean): string {
  const span =
    o.startFrom === o.startTo
      ? slotTime(o.startFrom) + " 開始，到 " + endLabel(o.startFrom + o.length)
      : slotTime(o.startFrom) +
        " 到 " +
        slotTime(o.startTo) +
        " 之間開始都可以（聚會 " +
        hours(o.length) +
        "）";
  const row = (k: Status, ids: string[]) =>
    ids.length
      ? '<li><span aria-hidden="true">' +
        STATUS[k].sym +
        "</span> " +
        STATUS[k].word +
        "：" +
        ids.map(nameOf).map(esc).join("、") +
        "</li>"
      : "";
  let gap = "";
  if (!ok) {
    const parts: string[] = [];
    if (o.shortBy) parts.push("還差 " + o.shortBy + " 人");
    for (const x of o.missingRequired)
      parts.push(
        "一定要到的" +
          esc(nameOf(x.id)) +
          (x.status === "no" ? "不行" : "還沒填")
      );
    gap =
      '<p class="mt-1 text-sm font-semibold text-accent">差在：' +
      parts.join("；") +
      "</p>";
  }
  const pickBtn =
    ui.as === "organizer"
      ? '<button type="button" data-act="choose" data-i="' +
        i +
        '" data-key="choose-' +
        i +
        '" class="' +
        btn +
        ' mt-2">選這個時間</button>'
      : "";
  return (
    '<li class="rounded border border-border p-3"><p class="font-semibold">' +
    (i + 1) +
    ". " +
    shortDate(o.date) +
    " " +
    span +
    "</p>" +
    '<p class="text-sm">能到 ' +
    o.attending +
    " 人（可以 " +
    o.yes.length +
    "、勉強 " +
    o.maybe.length +
    "）</p>" +
    gap +
    '<ul class="mt-1 text-sm leading-relaxed">' +
    row("yes", o.yes) +
    row("maybe", o.maybe) +
    row("no", o.no) +
    row("unset", o.unset) +
    "</ul>" +
    pickBtn +
    "</li>"
  );
}

function memberTools(): string {
  const mt = m();
  const others = mt.people.filter(p => p.id !== meId());
  return (
    '<details class="mt-6 rounded border border-border p-3"><summary class="cursor-pointer text-sm font-semibold">成員（主揪可以移除）</summary><ul class="mt-2 grid gap-2 text-sm">' +
    others
      .map(p => {
        const gone = mt.removed.includes(p.id);
        const role =
          mt.scenario === "oneoff" ? "參加的人" : ROLE_NAMES[mt.roles[p.id]];
        return (
          '<li class="flex items-center justify-between gap-2"><span>' +
          esc(p.name) +
          "（" +
          role +
          "）" +
          (gone ? "：已移除，不列入計算" : "") +
          '</span><button type="button" data-act="' +
          (gone ? "readd" : "remove") +
          '" data-id="' +
          p.id +
          '" data-key="m-' +
          p.id +
          '" class="' +
          btn +
          '">' +
          (gone ? "加回來" : "移除") +
          "</button></li>"
        );
      })
      .join("") +
    "</ul></details>"
  );
}

function pickSection(): string {
  const mt = m();
  let h = '<h2 class="' + h2 + '" id="pick">選定的時間</h2>';
  if (!mt.pick)
    return (
      h +
      '<p class="mt-3 text-sm">' +
      (ui.as === "organizer"
        ? "在上面的建議按「選這個時間」。"
        : "主揪還沒選定時間。") +
      "</p>"
    );
  const p = mt.pick;
  h += '<div id="pick-text">' + pickText() + "</div>";
  if (ui.as === "organizer")
    h +=
      '<div class="mt-3 grid gap-3 text-sm sm:grid-cols-3"><label class="grid gap-1 sm:col-span-3">名稱<input type="text" data-pick="title" value="' +
      esc(p.title) +
      '" class="rounded border border-border bg-background px-2 py-2" /></label>' +
      '<label class="grid gap-1">日期<input type="date" data-pick="date" value="' +
      p.date +
      '" class="rounded border border-border bg-background px-2 py-2" /></label>' +
      '<label class="grid gap-1">開始（結束會跟著移，長度不變）<input type="time" step="1800" data-pick="start" value="' +
      p.start +
      '" class="rounded border border-border bg-background px-2 py-2" /></label>' +
      '<label class="grid gap-1">結束<input type="time" step="1800" data-pick="end" value="' +
      p.end +
      '" class="rounded border border-border bg-background px-2 py-2" /></label></div>';
  // 按鈕不在重畫的範圍裡，改欄位之後直接按也按得到
  h +=
    '<div id="pick-actions" class="mt-3 flex flex-wrap gap-2"><a id="gcal" class="' +
    seg(true) +
    ' inline-flex items-center" target="_blank" rel="noopener" href="#">加到 Google 日曆</a>' +
    '<button type="button" data-act="ics" class="' +
    btn +
    '">下載 .ics（其他日曆 App）</button>' +
    (ui.as === "organizer"
      ? '<button type="button" data-act="unpick" class="' +
        btn +
        '">取消選定</button>'
      : "") +
    '</div><p class="mt-2 text-xs">「加到 Google 日曆」會開 Google 的網頁，由你自己按儲存；這個樣本不會讀或改你的日曆。</p>';
  return h;
}

function pickTimes() {
  const p = m().pick!;
  try {
    return eventTimes(p.date, p.start, p.end);
  } catch {
    return null;
  }
}

function pickText(): string {
  const p = m().pick!;
  const t = pickTimes();
  let h =
    '<p class="mt-3 text-lg font-semibold">' +
    shortDate(p.date) +
    " " +
    p.start +
    "–" +
    (t?.overnight ? "隔天 " : "") +
    p.end +
    "</p>";
  // 改了日期就不再是那個建議，不顯示
  if (p.suggested && p.suggested.date === p.date && ui.as === "organizer")
    h +=
      '<p class="mt-1 text-sm">建議是 ' +
      p.suggested.from +
      " 到 " +
      p.suggested.to +
      " 之間開始都可以，先帶入最早的，可以再改。</p>";
  if (t?.overnight)
    h +=
      '<p class="mt-1 text-sm">結束時間比開始早，當成隔天（' +
      shortDate(t.endDate) +
      "）結束。</p>";
  if (!t)
    h +=
      '<p class="mt-2 text-sm font-semibold text-accent">開始和結束時間一樣，請改一下。</p>';
  return h;
}

/** 改了選定的欄位之後，只更新文字和連結，不換掉輸入欄和按鈕。 */
function refreshPick() {
  const text = root.querySelector("#pick-text");
  if (text) text.innerHTML = pickText();
  const ok = pickTimes() !== null;
  const actions = root.querySelector<HTMLElement>("#pick-actions");
  if (actions) actions.hidden = !ok;
  const a = root.querySelector<HTMLAnchorElement>("#gcal");
  if (a && ok) a.href = googleCalendarUrl(eventOf());
}

function eventOf(): MeetupEvent {
  const p = m().pick!;
  return {
    uid: p.uid,
    sequence: p.sequence,
    title: p.title,
    description: "用「找聚會時間（樣本）」排的時間。樣本裡的人名都是虛構的。",
    date: p.date,
    start: p.start,
    end: p.end,
  };
}

/** 選定一個建議。已經選過的話沿用 UID，SEQUENCE 加一。 */
function choose(o: Option) {
  const mt = m();
  const start = slotTime(o.startFrom);
  const end = slotTime(o.startFrom + o.length);
  const suggested =
    o.startTo > o.startFrom
      ? { date: o.date, from: start, to: slotTime(o.startTo) }
      : undefined;
  if (mt.pick) {
    const next = withEnd(moveStart(withDate(mt.pick, o.date), start), end);
    mt.pick = { ...next, suggested };
  } else {
    mt.pick = {
      date: o.date,
      start,
      end,
      title: mt.title,
      uid: makeUid(Date.now(), Math.random()),
      sequence: 0,
      suggested,
    };
  }
}

// ---------- 事件 ----------

const root = document.getElementById("meetup-app")!;

const FOCUSABLE = "[data-act],[data-crit],[data-pick],[data-range]";

/** 重畫之後把焦點放回同一個按鈕或欄位。 */
function focusKey(el: HTMLElement): string {
  const d = el.dataset;
  return [d.act, d.v, d.slot, d.id, d.i, d.crit, d.pick, d.range].join("|");
}

function render() {
  roleFixups();
  const focused = document.activeElement as HTMLElement | null;
  const key = focused && root.contains(focused) ? focusKey(focused) : "";
  root.innerHTML =
    scenarioBar() + roleBar() + fillSection() + findSection() + pickSection();
  if (m().pick) refreshPick();
  if (key) {
    for (const el of root.querySelectorAll<HTMLElement>(FOCUSABLE))
      if (focusKey(el) === key) {
        el.focus();
        break;
      }
  }
  const chip = root.querySelector<HTMLElement>(
    '[data-act="day"][aria-pressed="true"]'
  );
  if (chip?.parentElement) {
    const bar = chip.parentElement;
    const left = chip.offsetLeft - bar.offsetLeft;
    const hidden =
      left < bar.scrollLeft ||
      left + chip.offsetWidth > bar.scrollLeft + bar.clientWidth;
    if (hidden) bar.scrollLeft = left - 16;
  }
  save();
}

function update(fn: () => void) {
  fn();
  render();
}

root.addEventListener("click", e => {
  const el = (e.target as HTMLElement).closest(
    "[data-act]"
  ) as HTMLElement | null;
  if (!el || !root.contains(el)) return;
  const act = el.dataset.act!;
  const v = el.dataset.v ?? "";
  if (act === "copyset") {
    const boxes = [
      ...root.querySelectorAll<HTMLInputElement>('input[name="copyto"]'),
    ];
    for (const b of boxes)
      b.checked =
        v === "all"
          ? true
          : v === "none"
            ? false
            : v === "weekdays"
              ? Number(b.value) < 5
              : Number(b.value) >= 5;
    return;
  }
  if (act === "ics") {
    const blob = new Blob([buildIcs(eventOf(), new Date())], {
      type: "text/calendar;charset=utf-8",
    });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "meetup.ics";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    return;
  }
  update(() => {
    ui.hint = "";
    switch (act) {
      case "scenario":
        ui.scenario = v as Scenario;
        undo = null;
        ui.anchor = null;
        break;
      case "role":
        ui.as = v as Role;
        ui.anchor = null;
        break;
      case "tab":
        ui.tab = v as Tab;
        ui.anchor = null;
        break;
      case "day":
        ui.day = v;
        ui.anchor = null;
        break;
      case "brush":
        ui.brush = v as Brush;
        if (ui.anchor) ui.hint = "換了要填的值，起點取消了。";
        ui.anchor = null;
        break;
      case "undo":
        if (undo && undo.scenario === ui.scenario) {
          data[ui.scenario] = restoreFill(m(), undo.snapshot);
          undo = null;
          ui.anchor = null;
          ui.hint = "已經復原上一步。";
        }
        break;
      case "early":
        ui.early = !ui.early;
        break;
      case "cell": {
        const s = Number(el.dataset.slot);
        const a = ui.anchor;
        if (!(a && a.day === ui.day && a.tab === ui.tab && a.slot === s))
          remember();
        if (a && a.day === ui.day && a.tab === ui.tab && a.slot !== s) {
          paint(ui.day, Math.min(a.slot, s), Math.max(a.slot, s) + 1);
          ui.hint =
            "已填 " +
            slotTime(Math.min(a.slot, s)) +
            "–" +
            endLabel(Math.max(a.slot, s) + 1) +
            "。";
          ui.anchor = null;
        } else if (a && a.day === ui.day && a.tab === ui.tab) {
          ui.anchor = null;
          ui.hint = "取消起點。";
        } else {
          paint(ui.day, s, s + 1);
          ui.anchor = { day: ui.day, tab: ui.tab, slot: s };
          ui.hint = "已填 " + slotTime(s) + "。要填一整段，再點最後一格。";
        }
        break;
      }
      case "quick":
        remember();
        paint(ui.day, Number(el.dataset.from), Number(el.dataset.to));
        ui.anchor = null;
        ui.hint =
          "已填 " +
          slotTime(Number(el.dataset.from)) +
          "–" +
          endLabel(Number(el.dataset.to)) +
          "。";
        break;
      case "range": {
        const f = Number(
          (root.querySelector("#rf") as HTMLSelectElement).value
        );
        const t = Number(
          (root.querySelector("#rt") as HTMLSelectElement).value
        );
        if (t <= f) {
          ui.hint = "結束要比開始晚。跨午夜的話，凌晨那段請到隔天填。";
          break;
        }
        remember();
        paint(ui.day, f, t);
        ui.anchor = null;
        ui.hint = "已填 " + slotTime(f) + "–" + endLabel(t) + "。";
        break;
      }
      case "copy": {
        const targets = [
          ...root.querySelectorAll<HTMLInputElement>(
            'input[name="copyto"]:checked'
          ),
        ].map(b => b.value);
        if (!targets.length) {
          ui.hint = "先勾要複製到哪幾天。";
          break;
        }
        remember();
        copyDay(targets);
        ui.hint = "已複製到 " + targets.length + " 天。";
        break;
      }
      case "restore":
        remember();
        delete me().overrides[ui.day];
        ui.hint = "這天恢復成每週的設定了。";
        break;
      case "remove":
        m().removed.push(el.dataset.id!);
        m().required = m().required.filter(id => id !== el.dataset.id);
        break;
      case "readd":
        m().removed = m().removed.filter(id => id !== el.dataset.id);
        break;
      case "choose":
        choose(lastResults[Number(el.dataset.i)]);
        break;
      case "unpick":
        m().pick = null;
        break;
      case "reset":
        data = freshData();
        undo = null;
        ui.anchor = null;
        ui.hint = "已經恢復成範例資料。";
        break;
    }
  });
});

// 輸入欄改了只更新受影響的部分，不重畫整頁：
// 這樣改完直接按旁邊的按鈕不會落空，焦點也還在原來的欄位。
root.addEventListener("change", e => {
  const el = e.target as HTMLInputElement;
  const mt = m();
  if (el.dataset.range) {
    if (el.dataset.range === "from") ui.rangeFrom = Number(el.value);
    else ui.rangeTo = Number(el.value);
    return;
  }
  if (el.dataset.crit) {
    const k = el.dataset.crit;
    if (k === "from" || k === "to") {
      if (el.value) mt[k] = el.value;
    } else if (k === "length") mt.length = Number(el.value);
    else if (k === "minPeople")
      mt.minPeople = Math.max(1, Number(el.value) || 1);
    else if (k === "required")
      mt.required = el.checked
        ? [...mt.required, el.value]
        : mt.required.filter(id => id !== el.value);
    const box = root.querySelector("#results");
    if (box) box.innerHTML = resultsHtml();
    save();
    return;
  }
  if (el.dataset.pick && mt.pick) {
    const k = el.dataset.pick;
    const p = mt.pick;
    if (k === "title") mt.pick = { ...p, title: el.value };
    else if (!el.value) return;
    else if (k === "date") mt.pick = withDate(p, el.value);
    else if (k === "start") {
      mt.pick = moveStart(p, el.value);
      const end = root.querySelector<HTMLInputElement>('[data-pick="end"]');
      if (end) end.value = mt.pick.end;
    } else if (k === "end") mt.pick = withEnd(p, el.value);
    refreshPick();
    save();
  }
});

// 清單裡用上下鍵移動
root.addEventListener("keydown", e => {
  const el = e.target as HTMLElement;
  if (
    el.dataset.act !== "cell" ||
    (e.key !== "ArrowDown" && e.key !== "ArrowUp")
  )
    return;
  const cells = [...root.querySelectorAll<HTMLElement>('[data-act="cell"]')];
  const i = cells.indexOf(el) + (e.key === "ArrowDown" ? 1 : -1);
  if (cells[i]) {
    e.preventDefault();
    cells[i].focus();
  }
});

document.getElementById("meetup-reset")?.addEventListener("click", () => {
  data = freshData();
  undo = null;
  ui.anchor = null;
  ui.hint = "已經恢復成範例資料。";
  render();
});

// 截圖用：?day=…&tab=… 指定畫面，?pick=1 直接選第一個建議
const pt = params.get("tab");
if (pt === "weekly" || pt === "dates" || pt === "candidates") ui.tab = pt;
roleFixups();
const pd = params.get("day");
if (pd) ui.day = pd;
render();
if (params.get("pick") === "1" && !m().pick && lastResults[0]) {
  choose(lastResults[0]);
  render();
}
