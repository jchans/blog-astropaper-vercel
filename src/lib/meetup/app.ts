// 找聚會時間樣本的畫面（第二版流程）。資料只存在瀏覽器的 localStorage。
// 主揪：1 選日期 → 2 選時段 → 3 給連結 → 4 看結果；玩家：打開連結就是填寫頁。
import {
  WEEKDAY_NAMES,
  addDays,
  daysFromCivil,
  fromDays,
  shortDate,
  toDays,
  weekday,
  type DateStr,
} from "./dates.ts";
import {
  SLOTS_PER_DAY,
  SLOT_MINUTES,
  findTimes,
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
  answerAll,
  answerNone,
  applyToAll,
  changedDays,
  dayState,
  normalizeAnswer,
  sanitizeAnswers,
  startPartial,
  counted,
  cycleAvail,
  dayCounts,
  endLabel,
  eventCriteria,
  eventPeople,
  normalizeRanges,
  partialWithRange,
  prefillFromUsual,
  rangeCells,
  rangeLabel,
  sanitizeGathering,
  shortDays,
  toggleDate,
  unanswered,
  type Answers,
  type DayAnswer,
  type Gathering,
  type Player,
  type PlayerKind,
  type Range,
} from "./flow.ts";
import { ACTING, demoGathering } from "./demo.ts";
import {
  CODE_DIGITS,
  NAME_MAX,
  accessOf,
  join,
  joinStep,
  reclaimProblem,
  renameProblem,
  sanitizeGuestId,
  removePlayer,
  setCode,
} from "./access.ts";

const KEY = "meetup-demo-v6";
/** 月曆從星期幾開始：0 是週一，6 是週日（跟 dates.ts 的 weekday 一樣）。 */
const WEEK_START = 0;
/** 月曆最多可以往後翻幾個月。 */
const MAX_MONTHS_AHEAD = 12;
const SPD = SLOTS_PER_DAY;

type Step = 1 | 2 | 3 | 4;
interface Ui {
  as: PlayerKind;
  step: Step;
  /** 月曆顯示的月份 YYYY-MM。 */
  month: string;
  hint: string;
  /** 「套用到全部日期」選的時段。 */
  all: Range;
  /** 玩家正在填、還沒送出的回答。 */
  drafts: Record<string, Answers>;
  /** 這份草稿是不是用每週時間帶入的。 */
  prefilled: Record<string, boolean>;
  /** 「部分可以」裡選的那一段：key 是 日期|第幾段。 */
  partial: Record<string, Range>;
  justSubmitted: boolean;
  /** 換步驟後把畫面捲到步驟列、焦點放到標題。 */
  focusStep: boolean;
  /** 加入畫面：輸入中的暱稱、密碼和錯誤訊息。 */
  joinName: string;
  joinCode: string;
  joinError: string;
  /** 主揪移除成員後的說明。 */
  notice: string;
  /** 這個瀏覽器認得的非團員；null 是假裝換了瀏覽器、還沒認出來。 */
  guestId: string | null;
  /** 等玩家確認「你是之前加入的某某嗎？」。不存檔，重新整理就回到加入畫面。 */
  reclaim: { id: string; name: string; code: string } | null;
}

function taipeiToday(): DateStr {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Taipei",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}
const today = taipeiToday();

function load(): {
  ev: Gathering;
  as: PlayerKind;
  step: Step;
  drafts: Record<string, Answers>;
  prefilled: Record<string, boolean>;
  guestId: string | null;
} {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const s = JSON.parse(raw) as Record<string, unknown>;
      const ev = sanitizeGathering(s.ev);
      if (ev) {
        const as = s.as === "member" || s.as === "guest" ? s.as : "organizer";
        const step = [1, 2, 3, 4].includes(Number(s.step))
          ? (Number(s.step) as Step)
          : 1;
        // 草稿也要檢查：只留還在名單上的人、看得懂的回答
        const drafts: Record<string, Answers> = {};
        const prefilled: Record<string, boolean> = {};
        const rd =
          typeof s.drafts === "object" && s.drafts
            ? (s.drafts as Record<string, unknown>)
            : {};
        const rp =
          typeof s.prefilled === "object" && s.prefilled
            ? (s.prefilled as Record<string, unknown>)
            : {};
        for (const p of ev.players)
          if (p.id in rd) {
            drafts[p.id] = sanitizeAnswers(rd[p.id], ev.dates);
            prefilled[p.id] = rp[p.id] === true;
          }
        const guestId = sanitizeGuestId(s.guestId, ev, ACTING.guest);
        return { ev, as, step, drafts, prefilled, guestId };
      }
    }
  } catch {
    // 讀不到或看不懂就用範例資料
  }
  return {
    ev: demoGathering(today),
    as: "organizer",
    step: 1,
    drafts: {},
    prefilled: {},
    guestId: ACTING.guest,
  };
}

const loaded = load();
let ev = loaded.ev;
const ui: Ui = {
  as: loaded.as,
  step: loaded.step,
  month: (ev.dates[0] ?? today).slice(0, 7),
  hint: "",
  all: { start: 38, end: 46 },
  drafts: loaded.drafts,
  prefilled: loaded.prefilled,
  partial: {},
  justSubmitted: false,
  focusStep: false,
  joinName: "",
  joinCode: "",
  joinError: "",
  notice: "",
  guestId: loaded.guestId,
  reclaim: null,
};

function save() {
  try {
    localStorage.setItem(
      KEY,
      JSON.stringify({
        ev,
        as: ui.as,
        step: ui.step,
        drafts: ui.drafts,
        prefilled: ui.prefilled,
        guestId: ui.guestId,
      })
    );
  } catch {
    // 瀏覽器不讓存就算了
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
const meId = () => (ui.as === "guest" ? (ui.guestId ?? "") : ACTING[ui.as]);
const me = () => ev.players.find(p => p.id === meId())!;
const nameOf = (id: string) => ev.players.find(p => p.id === id)?.name ?? id;
const hours = (slots: number) => {
  const h = (slots * SLOT_MINUTES) / 60;
  return (Number.isInteger(h) ? String(h) : h.toFixed(1)) + " 小時";
};
const startLabel = (s: number) => (s >= SPD ? "隔天 " : "") + slotTime(s);
const clone = <T>(x: T): T => JSON.parse(JSON.stringify(x)) as T;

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

const btn =
  "min-h-11 rounded border border-border px-3 py-2 text-sm hover:border-accent disabled:opacity-40";
const btnOn = "border-accent bg-accent text-background font-semibold";
const seg = (on: boolean) => btn + (on ? " " + btnOn : "");
const h2 = "mt-8 text-xl font-bold text-accent";
const field = "rounded border border-border bg-background px-2 py-2";
/** 並排的選單：窄螢幕可以縮，兩個一樣寬。 */
const selBase =
  field + " min-w-0 px-1 text-[13px] min-[360px]:px-1.5 min-[360px]:text-sm";
const sel = selBase + " flex-1";
/** 主揪選時段的開始、結束：開始沒有「隔天」，結束給寬一點，「隔天 01:00」才放得下。 */
const selStart = selBase + " flex-[4]";
const selEnd = selBase + " flex-[5]";
/** 日期、時間欄位：iPhone Safari 的原生樣式常會超出格子。 */
const dt =
  field + " block min-h-11 w-full max-w-full min-w-0 appearance-none text-left";

function startOptions(sel: number): string {
  return Array.from(
    { length: SPD },
    (_, i) =>
      '<option value="' +
      i +
      '"' +
      (i === sel ? " selected" : "") +
      ">" +
      slotTime(i) +
      "</option>"
  ).join("");
}
function endOptions(start: number, sel: number): string {
  return Array.from({ length: SPD }, (_, i) => start + 1 + i)
    .map(
      e =>
        '<option value="' +
        e +
        '"' +
        (e === sel ? " selected" : "") +
        ">" +
        endLabel(e) +
        "</option>"
    )
    .join("");
}

// ---------- 身分 ----------

function roleBar(): string {
  const roles: [PlayerKind, string][] = [
    ["organizer", "主揪（" + nameOf(ACTING.organizer) + "）"],
    ["member", "玩家・團員（" + nameOf(ACTING.member) + "）"],
    [
      "guest",
      "玩家・非團員（" +
        (ui.guestId ? nameOf(ui.guestId) : "換了瀏覽器") +
        "）",
    ],
  ];
  const cur = roles.find(([r]) => r === ui.as)![1];
  return (
    '<details class="mt-2 text-xs"><summary class="cursor-pointer">樣本用：切換身分（目前是' +
    esc(cur) +
    '）</summary><p class="mt-1">切換只是看不同的畫面，沒有真的權限保護。</p><div class="mt-1 flex flex-wrap gap-1">' +
    roles
      .map(
        ([r, l]) =>
          '<button type="button" data-act="role" data-v="' +
          r +
          '" aria-pressed="' +
          (ui.as === r) +
          '" class="min-h-9 rounded border px-2 py-1 ' +
          (ui.as === r
            ? "border-accent font-semibold text-accent"
            : "border-border") +
          '">' +
          esc(l) +
          "</button>"
      )
      .join("") +
    "</div></details>"
  );
}

// ---------- 主揪 ----------

const STEPS: [Step, string][] = [
  [1, "選日期"],
  [2, "選時段"],
  [3, "給連結"],
  [4, "看結果"],
];

function stepper(): string {
  return (
    '<ol id="steps" class="mt-3 grid grid-cols-4 gap-1 text-sm" aria-label="步驟">' +
    STEPS.map(([n, l]) => {
      const on = ui.step === n;
      const off = n > 1 && ev.dates.length === 0;
      return (
        '<li><button type="button" data-act="step" data-v="' +
        n +
        '"' +
        (on ? ' aria-current="step"' : "") +
        (off ? " disabled" : "") +
        ' class="w-full ' +
        seg(on) +
        ' px-1"><span class="block text-xs">' +
        n +
        "</span>" +
        l +
        "</button></li>"
      );
    }).join("") +
    "</ol>"
  );
}

function navButtons(): string {
  const back =
    ui.step > 1
      ? '<button type="button" data-act="step" data-v="' +
        (ui.step - 1) +
        '" class="' +
        btn +
        '">上一步</button>'
      : "<span></span>";
  const nextLabel: Record<number, string> = {
    1: "下一步：選時段",
    2: "下一步：給連結",
    3: "下一步：看結果",
  };
  const next =
    ui.step < 4
      ? '<button type="button" data-act="step" data-v="' +
        (ui.step + 1) +
        '"' +
        (ev.dates.length ? "" : " disabled") +
        ' class="' +
        seg(true) +
        '">' +
        nextLabel[ui.step] +
        "</button>"
      : "";
  return (
    '<div class="sticky bottom-0 z-10 -mx-4 mt-6 flex items-center justify-between gap-2 border-t border-border bg-background/95 px-4 py-2 backdrop-blur">' +
    back +
    hintHtml() +
    next +
    "</div>"
  );
}

const hintHtml = () =>
  '<p class="flex-1 text-center text-sm font-semibold" aria-live="polite">' +
  esc(ui.hint) +
  "</p>";

function monthOf(s: string): [number, number] {
  return [Number(s.slice(0, 4)), Number(s.slice(5, 7))];
}
function shiftMonth(s: string, n: number): string {
  const [y, m] = monthOf(s);
  const k = y * 12 + (m - 1) + n;
  return Math.floor(k / 12) + "-" + String((k % 12) + 1).padStart(2, "0");
}

function calendar(): string {
  const [y, m] = monthOf(ui.month);
  const first = daysFromCivil(y, m, 1);
  const [ny, nm] = m === 12 ? [y + 1, 1] : [y, m + 1];
  const count = daysFromCivil(ny, nm, 1) - first;
  const offset = (weekday(fromDays(first)) - WEEK_START + 7) % 7;
  const minMonth = today.slice(0, 7);
  const maxMonth = shiftMonth(minMonth, MAX_MONTHS_AHEAD);
  let h =
    '<div class="mt-4 max-w-sm"><div class="flex items-center justify-between"><button type="button" data-act="month" data-v="-1" aria-label="上個月" class="' +
    btn +
    '"' +
    (ui.month <= minMonth ? " disabled" : "") +
    '>‹</button><p class="font-semibold" aria-live="polite">' +
    y +
    " 年 " +
    m +
    ' 月</p><button type="button" data-act="month" data-v="1" aria-label="下個月" class="' +
    btn +
    '"' +
    (ui.month >= maxMonth ? " disabled" : "") +
    ">›</button></div>";
  h +=
    '<div class="mt-2 grid grid-cols-7 gap-1 text-center text-xs" aria-hidden="true">';
  for (let i = 0; i < 7; i++)
    h += "<span>" + WEEKDAY_NAMES[(WEEK_START + i) % 7] + "</span>";
  h +=
    '</div><div class="mt-1 grid grid-cols-7 gap-1" role="group" aria-label="點日期選或取消">';
  for (let i = 0; i < offset; i++) h += "<span></span>";
  for (let d = 0; d < count; d++) {
    const date = fromDays(first + d);
    const on = ev.dates.includes(date);
    const past = date < today;
    const isToday = date === today;
    const label =
      m +
      "月" +
      (d + 1) +
      "日（" +
      WEEKDAY_NAMES[weekday(date)] +
      "）" +
      (isToday ? "，今天" : "") +
      (on ? "，已選" : "") +
      (past ? "，已經過去" : "");
    h +=
      '<button type="button" data-act="date" data-v="' +
      date +
      '" aria-pressed="' +
      on +
      '" aria-label="' +
      label +
      '"' +
      (past ? " disabled" : "") +
      ' class="relative flex aspect-square flex-col items-center justify-center rounded border text-sm ' +
      (on
        ? btnOn
        : past
          ? "border-transparent opacity-35"
          : "border-border hover:border-accent") +
      (isToday
        ? " ring-2 ring-accent ring-offset-1 ring-offset-background"
        : "") +
      '">' +
      "<span>" +
      (d + 1) +
      "</span>" +
      (on
        ? '<span class="absolute top-0.5 right-1 text-[10px] leading-none" aria-hidden="true">✓</span>'
        : isToday
          ? '<span class="text-[10px] leading-none">今天</span>'
          : "") +
      "</button>";
  }
  h += "</div></div>";
  return h;
}

function step1(): string {
  let h =
    '<h2 class="' +
    h2 +
    '" id="step-title" tabindex="-1">1. 選日期</h2><p class="mt-1 text-sm">點想約的日期，可以選好幾天；再點一次取消。</p>' +
    calendar();
  h +=
    '<p class="mt-4 text-sm font-semibold">已選 ' + ev.dates.length + " 天</p>";
  if (ev.dates.length)
    h +=
      '<ul class="mt-1 flex flex-wrap gap-2">' +
      ev.dates
        .map(
          d =>
            '<li><button type="button" data-act="date" data-v="' +
            d +
            '" aria-label="取消 ' +
            shortDate(d) +
            '" class="' +
            btn +
            '">' +
            shortDate(d) +
            ' <span aria-hidden="true">✕</span></button></li>'
        )
        .join("") +
      "</ul>";
  return h;
}

function rangeEditor(d: DateStr, r: Range, i: number): string {
  return (
    '<li class="flex items-center gap-1 min-[360px]:gap-1.5"><select data-r="start" data-date="' +
    d +
    '" data-idx="' +
    i +
    '" aria-label="' +
    shortDate(d) +
    " 第 " +
    (i + 1) +
    ' 段開始" class="' +
    selStart +
    '">' +
    startOptions(r.start) +
    '</select><span class="shrink-0">到</span><select data-r="end" data-date="' +
    d +
    '" data-idx="' +
    i +
    '" aria-label="' +
    shortDate(d) +
    " 第 " +
    (i + 1) +
    ' 段結束" class="' +
    selEnd +
    '">' +
    endOptions(r.start, r.end) +
    '</select><button type="button" data-act="del-range" data-date="' +
    d +
    '" data-idx="' +
    i +
    '" aria-label="刪除 ' +
    shortDate(d) +
    " 第 " +
    (i + 1) +
    ' 段" class="' +
    btn +
    ' w-10 shrink-0 px-0 min-[360px]:w-11"><span aria-hidden="true">✕</span></button></li>'
  );
}

function warnText(d: DateStr): string {
  const rs = normalizeRanges(ev.windows[d] ?? []);
  if (!rs.length) return "這天還沒有時段，玩家看不到這天。";
  if (shortDays(ev).includes(d))
    return "這天的時段都比聚會（" + hours(ev.length) + "）短，排不進去。";
  return "";
}

function step2(): string {
  let h =
    '<h2 class="' +
    h2 +
    '" id="step-title" tabindex="-1">2. 選時段</h2><p class="mt-1 text-sm">你選的時段就是候選時間，也算你自己可以，不用再填一次。</p>';
  h +=
    '<div class="mt-3 grid gap-3 text-sm sm:grid-cols-2"><label class="grid gap-1">聚會名稱<input type="text" data-ev="title" value="' +
    esc(ev.title) +
    '" class="' +
    field +
    '" /></label>' +
    '<label class="grid gap-1">聚會要多久<select data-ev="length" class="' +
    field +
    '">' +
    Array.from({ length: 24 }, (_, i) => i + 1)
      .map(
        n =>
          '<option value="' +
          n +
          '"' +
          (n === ev.length ? " selected" : "") +
          ">" +
          hours(n) +
          "</option>"
      )
      .join("") +
    "</select></label></div>";
  h +=
    '<div class="mt-4 rounded border border-border p-3 text-sm"><p class="font-semibold">先設一段，套用到全部日期</p><div class="mt-2 flex items-center gap-1 min-[360px]:gap-1.5"><select data-all="start" aria-label="開始" class="' +
    selStart +
    '">' +
    startOptions(ui.all.start) +
    '</select><span class="shrink-0">到</span><select data-all="end" aria-label="結束" class="' +
    selEnd +
    '">' +
    endOptions(ui.all.start, ui.all.end) +
    '</select></div><button type="button" data-act="apply-all" class="' +
    seg(true) +
    ' mt-2">套用到全部 ' +
    ev.dates.length +
    ' 天</button><p class="mt-1 text-xs">結束可以直接選「隔天」的時間，例如 19:00 到隔天 01:00。套用會換掉下面每天原本的時段。</p></div>';
  h +=
    '<p class="mt-4 text-sm font-semibold">再個別調整</p><div class="mt-2 grid gap-3">';
  for (const d of ev.dates) {
    const rs = ev.windows[d] ?? [];
    h +=
      '<div role="group" class="rounded border border-border p-3" aria-label="' +
      shortDate(d) +
      '"><p class="font-semibold">' +
      shortDate(d) +
      '</p><ul class="mt-2 grid gap-2 text-sm">' +
      rs.map((r, i) => rangeEditor(d, r, i)).join("") +
      '</ul><button type="button" data-act="add-range" data-date="' +
      d +
      '" class="' +
      btn +
      ' mt-2">加一段</button><p id="warn-' +
      d +
      '" class="mt-1 text-sm font-semibold text-accent">' +
      esc(warnText(d)) +
      "</p></div>";
  }
  return h + "</div>";
}

function step3(): string {
  const url = location.origin + "/projects/meetup/?join=sample";
  let h =
    '<h2 class="' +
    h2 +
    '" id="step-title" tabindex="-1">3. 給連結</h2><p class="mt-1 text-sm">把連結傳給要來的人，他們打開就能填。</p>';
  h +=
    '<div class="mt-3 flex gap-2"><input id="share-url" type="text" readonly value="' +
    esc(url) +
    '" aria-label="邀請連結" class="' +
    field +
    ' min-w-0 flex-1 text-sm" /></div>' +
    '<div class="mt-3 flex flex-wrap items-end gap-2"><label class="grid gap-1 text-sm">加入密碼<input id="share-code" type="text" data-code inputmode="numeric" autocomplete="off" maxlength="' +
    CODE_DIGITS +
    '" value="' +
    esc(ev.code) +
    '" class="' +
    field +
    ' w-28 text-lg font-semibold tracking-widest" /></label><button type="button" data-act="copy" class="' +
    seg(true) +
    '">複製連結和密碼</button></div>' +
    '<p class="mt-1 text-sm">打開連結要輸入暱稱和這組密碼。想換可以直接改；移除成員時會自動換一組。</p>' +
    '<p class="mt-2 rounded border-2 border-dashed border-accent p-2 text-sm">這是樣本，沒有伺服器：這個連結別人打開看不到你的聚會。想看玩家看到的畫面，按下面的按鈕。</p>' +
    '<div class="mt-3 flex flex-wrap gap-2"><button type="button" data-act="role" data-v="member" class="' +
    btn +
    '">假裝成玩家打開（團員）</button><button type="button" data-act="role" data-v="guest" class="' +
    btn +
    '">假裝成玩家打開（非團員）</button></div><p class="mt-1 text-sm">非團員要輸入密碼：<b class="tracking-widest">' +
    esc(ev.code) +
    "</b></p>";
  h +=
    '<p class="mt-4 text-sm font-semibold">玩家會看到：' +
    esc(ev.title) +
    "（聚會 " +
    hours(ev.length) +
    '）</p><ul class="mt-1 text-sm leading-relaxed">';
  for (const d of ev.dates)
    h +=
      "<li>" +
      shortDate(d) +
      "：" +
      (normalizeRanges(ev.windows[d] ?? [])
        .map(rangeLabel)
        .join("、") || "（沒有時段）") +
      "</li>";
  return h + "</ul>";
}

function summaryTable(): string {
  let h = '<ul class="mt-3 grid gap-2 text-sm">';
  for (const d of ev.dates) {
    const c = dayCounts(ev, d);
    h +=
      '<li class="rounded border border-border p-2"><p class="font-semibold">' +
      shortDate(d) +
      ' <span class="font-normal">' +
      normalizeRanges(ev.windows[d] ?? [])
        .map(rangeLabel)
        .join("、") +
      "</span></p>" +
      '<p class="mt-1 flex flex-wrap gap-x-3">' +
      "<span>✓ 整段可以 <strong>" +
      c.all +
      "</strong></span><span>◐ 部分可以 <strong>" +
      c.partial +
      "</strong></span><span>✕ 不行 <strong>" +
      c.none +
      "</strong></span><span>· 還沒填 <strong>" +
      c.unset +
      "</strong></span></p></li>";
  }
  return h + "</ul>";
}

let lastResults: Option[] = [];

function resultsHtml(canPick: boolean): string {
  const crit = eventCriteria(ev);
  if (!crit) {
    lastResults = [];
    return '<p class="mt-3 text-sm">還沒有選日期。</p>';
  }
  const r = findTimes(eventPeople(ev), crit);
  lastResults = r.matches.length ? r.matches : r.closest;
  let h = r.matches.length
    ? '<p class="mt-4 font-semibold">建議的時間：</p>'
    : '<p class="mt-4 rounded border-2 border-accent p-3 font-semibold">沒有符合條件的時間。' +
      (r.closest.length ? "下面是最接近的，寫了差在哪裡。" : "") +
      "</p>";
  h +=
    '<ol class="mt-2 grid gap-3">' +
    lastResults
      .map((o, i) => optionCard(o, i, r.matches.length > 0, canPick))
      .join("") +
    "</ol>";
  return h;
}

function optionCard(
  o: Option,
  i: number,
  ok: boolean,
  canPick: boolean
): string {
  const span =
    o.startFrom === o.startTo
      ? startLabel(o.startFrom) +
        " 開始，到 " +
        endLabel(o.startFrom + o.length)
      : startLabel(o.startFrom) +
        " 到 " +
        startLabel(o.startTo) +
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
    (canPick
      ? '<button type="button" data-act="choose" data-i="' +
        i +
        '" class="' +
        btn +
        ' mt-2">選這個時間</button>'
      : "") +
    "</li>"
  );
}

function step4(): string {
  // 還沒加入的人主揪看不到（真的系統裡他還不在名單上）
  const active = ev.players.filter(p => counted(ev, p));
  let h =
    '<h2 class="' +
    h2 +
    '" id="step-title" tabindex="-1">4. 看結果</h2><p class="mt-1 text-sm">每天幾個人可以：</p>' +
    summaryTable();
  h +=
    '<div class="mt-4 grid gap-3 text-sm sm:grid-cols-2"><label class="grid gap-1">至少幾人能到<input type="number" min="1" max="' +
    active.length +
    '" data-crit="minPeople" value="' +
    ev.minPeople +
    '" class="' +
    field +
    '" /></label></div>' +
    '<fieldset class="mt-3 text-sm"><legend class="font-semibold">一定要到的人</legend><div class="mt-1 flex flex-wrap gap-2">' +
    active
      .map(
        p =>
          '<label class="flex min-h-11 items-center gap-1 rounded border border-border px-2"><input type="checkbox" data-crit="required" data-v="' +
          p.id +
          '" value="' +
          p.id +
          '"' +
          (ev.required.includes(p.id) ? " checked" : "") +
          " /> " +
          esc(p.name) +
          "</label>"
      )
      .join("") +
    "</div></fieldset>";
  h += '<div id="results">' + resultsHtml(true) + "</div>";
  h +=
    '<details class="mt-6 rounded border border-border p-3"' +
    (ui.notice ? " open" : "") +
    ' id="members"><summary class="cursor-pointer text-sm font-semibold">成員（主揪可以移除）</summary>' +
    (ui.notice
      ? '<p id="remove-notice" class="mt-2 rounded border-2 border-accent p-2 text-sm font-semibold" role="status">' +
        esc(ui.notice) +
        "</p>"
      : "") +
    '<p class="mt-2 text-sm">移除的人馬上看不到這場聚會，回答也不算；密碼會自動換一組。</p><ul class="mt-2 grid gap-2 text-sm">' +
    ev.players
      .filter(p => p.id !== ev.organizerId && accessOf(ev, p.id) !== "join")
      .map(p => {
        const acc = accessOf(ev, p.id);
        const state =
          acc === "removed" ? "已移除" : p.submitted ? "已送出" : "還沒送出";
        return (
          '<li class="flex min-h-11 items-center justify-between gap-2"><span>' +
          esc(p.name) +
          "（" +
          (p.kind === "member" ? "團員" : "非團員") +
          "，" +
          state +
          "）</span>" +
          (acc === "removed"
            ? ""
            : '<button type="button" data-act="remove" data-id="' +
              p.id +
              '" class="' +
              btn +
              '">移除</button>') +
          "</li>"
        );
      })
      .join("") +
    "</ul></details>";
  return h + pickSection();
}

function pickSection(): string {
  const org = ui.as === "organizer";
  let h = '<h2 class="' + h2 + '" id="pick">選定的時間</h2>';
  if (!ev.pick)
    return (
      h +
      '<p class="mt-3 text-sm">' +
      (org ? "在上面的建議按「選這個時間」。" : "主揪還沒選定時間。") +
      "</p>"
    );
  const p = ev.pick;
  h += '<div id="pick-text">' + pickText() + "</div>";
  if (org)
    h +=
      '<div class="mt-3 grid gap-3 text-sm sm:grid-cols-3"><label class="grid min-w-0 gap-1">日期<input type="date" data-pick="date" value="' +
      p.date +
      '" class="' +
      dt +
      '" /></label>' +
      '<label class="grid min-w-0 gap-1">開始（結束跟著移）<input type="time" step="1800" data-pick="start" value="' +
      p.start +
      '" class="' +
      dt +
      '" /></label>' +
      '<label class="grid min-w-0 gap-1">結束<input type="time" step="1800" data-pick="end" value="' +
      p.end +
      '" class="' +
      dt +
      '" /></label></div>';
  h +=
    '<div id="pick-actions" class="mt-3 flex flex-wrap gap-2"><a id="gcal" class="' +
    seg(true) +
    ' inline-flex items-center" target="_blank" rel="noopener" href="#">加到 Google 日曆</a>' +
    '<button type="button" data-act="ics" class="' +
    btn +
    '">下載 .ics（其他日曆 App）</button>' +
    (org
      ? '<button type="button" data-act="unpick" class="' +
        btn +
        '">取消選定</button>'
      : "") +
    '</div><p class="mt-2 text-xs">「加到 Google 日曆」會開 Google 的網頁，由你自己按儲存；這個樣本不會讀或改你的日曆。</p>';
  return h;
}

function pickTimes() {
  const p = ev.pick!;
  try {
    return eventTimes(p.date, p.start, p.end);
  } catch {
    return null;
  }
}

function pickText(): string {
  const p = ev.pick!;
  const t = pickTimes();
  let h =
    '<p class="mt-3 text-lg font-semibold">' +
    esc(ev.title) +
    "<br />" +
    shortDate(p.date) +
    " " +
    p.start +
    "–" +
    (t?.overnight ? "隔天 " : "") +
    p.end +
    "</p>";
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

function refreshPick() {
  if (!ev.pick) return;
  const text = root.querySelector("#pick-text");
  if (text) text.innerHTML = pickText();
  const ok = pickTimes() !== null;
  const actions = root.querySelector<HTMLElement>("#pick-actions");
  if (actions) actions.hidden = !ok;
  const a = root.querySelector<HTMLAnchorElement>("#gcal");
  if (a && ok) a.href = googleCalendarUrl(eventOf());
}

function eventOf(): MeetupEvent {
  const p = ev.pick!;
  return {
    uid: p.uid,
    sequence: p.sequence,
    title: ev.title,
    description: "用「找聚會時間（樣本）」排的時間。樣本裡的人名都是虛構的。",
    date: p.date,
    start: p.start,
    end: p.end,
  };
}

/** 選定一個建議；開始時間跨到隔天的話，日期也改成隔天。已經選過就沿用 UID。 */
/** 移除時寫的說明（新密碼、人數）過時了就拿掉。 */
function clearNotice() {
  ui.notice = "";
  root.querySelector("#remove-notice")?.remove();
}

function choose(o: Option) {
  ui.notice = "";
  const date = o.startFrom >= SPD ? addDays(o.date, 1) : o.date;
  const start = slotTime(o.startFrom);
  const end = slotTime(o.startFrom + o.length);
  const suggested =
    o.startTo > o.startFrom
      ? { date, from: start, to: slotTime(o.startTo) }
      : undefined;
  if (ev.pick) {
    const next = withEnd(moveStart(withDate(ev.pick, date), start), end);
    ev.pick = { ...next, title: ev.title, suggested };
  } else {
    ev.pick = {
      date,
      start,
      end,
      title: ev.title,
      uid: makeUid(Date.now(), Math.random()),
      sequence: 0,
      suggested,
    };
  }
}

// ---------- 玩家 ----------

function ensureDraft(p: Player) {
  if (ui.drafts[p.id]) return;
  if (p.submitted) ui.drafts[p.id] = clone(p.answers);
  else if (p.kind === "member" && p.usual && Object.keys(p.usual).length) {
    ui.drafts[p.id] = prefillFromUsual(p.usual, ev);
    ui.prefilled[p.id] = true;
  } else ui.drafts[p.id] = {};
}

// 還沒加入或被移除：只看得到這個畫面，聚會名稱、主揪、日期都不顯示
function joinView(removed: boolean): string {
  const p = me() as Player | undefined;
  if (ui.reclaim)
    return (
      '<h2 class="' +
      h2 +
      '" id="join-title" tabindex="-1">你是之前加入的「' +
      esc(ui.reclaim.name) +
      '」嗎？</h2><p class="mt-1 text-sm">是的話，接著用他之前送出的回答填。</p><div class="mt-3 grid max-w-xs gap-2"><button type="button" data-act="reclaim-yes" class="' +
      seg(true) +
      '">是，接著填</button><button type="button" data-act="reclaim-no" class="' +
      seg(false) +
      '">不是，換一個暱稱</button></div>'
    );
  let h = removed
    ? '<h2 class="' +
      h2 +
      '" id="join-title" tabindex="-1">你目前不能看這場聚會</h2><p class="mt-1 text-sm">有新的密碼的話，可以重新加入。</p>'
    : '<h2 class="' +
      h2 +
      '" id="join-title" tabindex="-1">加入聚會</h2><p class="mt-1 text-sm">輸入暱稱和主揪給你的 ' +
      CODE_DIGITS +
      " 碼密碼，就能開始填時間。</p>";
  h +=
    '<form data-form="join" class="mt-3 grid max-w-xs gap-3 text-sm" novalidate><label class="grid gap-1">你的暱稱<input type="text" data-join="name" maxlength="' +
    NAME_MAX +
    '" autocomplete="nickname" value="' +
    esc(ui.joinName || (removed || !p ? "" : p.name)) +
    '" class="' +
    field +
    '" /></label><label class="grid gap-1">密碼（' +
    CODE_DIGITS +
    ' 個數字）<input type="text" data-join="code" inputmode="numeric" autocomplete="off" maxlength="' +
    CODE_DIGITS +
    '" value="' +
    esc(ui.joinCode) +
    '" class="' +
    field +
    ' tracking-widest" /></label>' +
    (ui.joinError
      ? '<p class="font-semibold text-accent" role="alert">' +
        esc(ui.joinError) +
        "</p>"
      : "") +
    '<button type="submit" class="' +
    seg(true) +
    '">加入</button></form>';
  h +=
    '<p class="mt-4 max-w-md rounded border-2 border-dashed border-accent p-2 text-sm">樣本：密碼在主揪的「3. 給連結」看得到（切換成主揪）。這裡沒有真的保護，資料其實都在你的瀏覽器裡。</p>';
  return h;
}

function playerView(): string {
  const p = me() as Player | undefined;
  if (!p) return joinView(false);
  const acc = accessOf(ev, p.id);
  if (acc !== "in") return joinView(acc === "removed");
  ensureDraft(p);
  const draft = ui.drafts[p.id];
  const org = nameOf(ev.organizerId);
  let h = '<h2 class="' + h2 + '">' + esc(org) + " 邀你填時間</h2>";
  h +=
    '<p class="mt-1 text-lg font-semibold">' +
    esc(ev.title) +
    '</p><p class="text-sm">聚會 ' +
    hours(ev.length) +
    "。選你可以的日期和時段。</p>";
  h +=
    '<label class="mt-3 grid max-w-xs gap-1 text-sm">你的暱稱<input type="text" data-nick maxlength="' +
    NAME_MAX +
    '" value="' +
    esc(p.name) +
    '" class="' +
    field +
    '" /></label>';
  if (ui.prefilled[p.id] && !p.submitted)
    h +=
      '<p class="mt-3 rounded border-2 border-accent p-2 text-sm font-semibold">已經用你平常有空的時間先填好了，看一下再送出；還沒送出前不算填了。</p>';
  if (!ev.dates.length)
    return h + '<p class="mt-4 text-sm">主揪還沒選日期。</p>';
  h +=
    '<button type="button" data-act="all-yes" class="' +
    seg(false) +
    ' mt-4 w-full">全部可以</button>';
  h += '<div class="mt-3 grid gap-3">';
  for (const d of ev.dates) h += dayCard(d, draft[d]);
  h += "</div>";
  if (p.kind === "member") h += usualBox(p);
  const left = unanswered(draft, ev).length;
  const changed = changedDays(draft, ev).length;
  h +=
    '<div class="sticky bottom-0 z-10 -mx-4 mt-6 flex items-center gap-2 border-t border-border bg-background/95 px-4 py-2 backdrop-blur"><p class="flex-1 text-sm font-semibold" aria-live="polite">' +
    esc(
      ui.hint ||
        [
          left ? "還有 " + left + " 天沒填" : "",
          changed ? changed + " 天時段有改，請再確認" : "",
        ]
          .filter(Boolean)
          .join("；") ||
        "都填好了"
    ) +
    '</p><button type="button" data-act="submit" class="' +
    seg(true) +
    '">' +
    (p.submitted ? "更新" : "送出") +
    "</button></div>";
  if (p.submitted)
    h +=
      '<h2 class="' +
      h2 +
      '">目前的結果</h2>' +
      summaryTable() +
      resultsHtml(false) +
      pickSection();
  if (p.kind === "guest")
    h +=
      '<div class="mt-6 rounded border-2 border-dashed border-accent p-3 text-sm"><p>樣本用：換了手機或瀏覽器時，網站認不出你，要再輸入暱稱和聚會密碼接回。還沒送出的不會帶過去。</p><button type="button" data-act="switch-browser" class="' +
      btn +
      ' mt-2">假裝換了瀏覽器</button></div>';
  return h;
}

function usualBox(p: Player): string {
  const usual = p.usual ?? {};
  const rows = WEEKDAY_NAMES.map((n, wd) => {
    const cells: number[] = [];
    for (let s = 0; s < SPD; s++)
      if (usual[weeklyKey(wd, s)] === "yes") cells.push(s);
    return "週" + n + "：" + (cells.length ? cellsToText(cells) : "—");
  });
  let h =
    '<details class="mt-3 rounded border border-border p-3 text-sm"' +
    '><summary class="cursor-pointer font-semibold">我平常有空的時間（每週，可以不設）</summary>';
  h +=
    '<ul class="mt-2 text-xs leading-relaxed">' +
    rows.map(r => "<li>" + r + "</li>").join("") +
    "</ul>";
  h +=
    '<div class="mt-2 flex flex-wrap items-center gap-2"><select data-usual="wd" aria-label="星期" class="' +
    field +
    '">' +
    WEEKDAY_NAMES.map(
      (n, i) => '<option value="' + i + '">週' + n + "</option>"
    ).join("") +
    '</select><select data-usual="start" aria-label="開始" class="' +
    field +
    '">' +
    startOptions(38) +
    '</select><span>到</span><select data-usual="end" aria-label="結束" class="' +
    field +
    '">' +
    endOptions(38, 46) +
    '</select><button type="button" data-act="usual-set" class="' +
    btn +
    '">設成有空</button><button type="button" data-act="usual-clear" class="' +
    btn +
    '">這天清掉</button></div>' +
    '<button type="button" data-act="reprefill" class="' +
    btn +
    ' mt-2">用平常的時間重新帶入</button></details>';
  return h;
}

function cellsToText(cells: number[]): string {
  const parts: string[] = [];
  let a = cells[0];
  let prev = cells[0];
  for (const s of [...cells.slice(1), -1]) {
    if (s === prev + 1) {
      prev = s;
      continue;
    }
    parts.push(slotTime(a) + "–" + endLabel(prev + 1));
    a = s;
    prev = s;
  }
  return parts.join("、");
}

function dayCard(d: DateStr, a: DayAnswer | undefined): string {
  const rs = normalizeRanges(ev.windows[d] ?? []);
  const mode = a?.mode;
  const state = dayState(a, rs);
  const choice = (v: string, label: string) =>
    '<button type="button" data-act="answer" data-v="' +
    v +
    '" data-date="' +
    d +
    '" aria-pressed="' +
    (mode === v) +
    '" class="' +
    seg(mode === v) +
    ' flex min-h-12 min-w-0 flex-col items-center justify-center px-1 leading-tight">' +
    // 符號一行、文字一行；文字不從中間斷開（窄螢幕字小一點）
    '<span aria-hidden="true">' +
    label.split(" ")[0] +
    '</span><span class="text-xs break-keep whitespace-nowrap min-[360px]:text-sm">' +
    label.split(" ")[1] +
    "</span></button>";
  let h =
    '<div role="group" class="rounded border-2 ' +
    (state.kind !== "unset"
      ? "border-border"
      : "border-dashed border-foreground/40") +
    ' p-3" aria-label="' +
    shortDate(d) +
    '"><p class="font-semibold">' +
    shortDate(d) +
    ' <span class="text-sm font-normal">' +
    rs.map(rangeLabel).join("、") +
    "</span>" +
    (state.kind !== "unset"
      ? ""
      : ' <span class="text-xs font-normal">（還沒填）</span>') +
    (state.changed
      ? '<span class="mt-1 block text-sm font-semibold text-accent">主揪改過這天的時段，請再確認（新加的時段算還沒填）。</span>'
      : "") +
    '</p><div class="mt-2 grid grid-cols-3 gap-1" role="group" aria-label="' +
    shortDate(d) +
    ' 能不能來">' +
    choice("all", "✓ 整段可以") +
    choice("partial", "◐ 部分可以") +
    choice("none", "✕ 整天不行") +
    "</div>";
  if (a?.mode === "partial") {
    rs.forEach((r, i) => {
      const k = d + "|" + i;
      const pr = ui.partial[k] ?? r;
      h +=
        '<div class="mt-3 text-sm"><p>' +
        rangeLabel(r) +
        ' 裡，可以的時間：</p><div class="mt-1 flex items-center gap-1 min-[360px]:gap-1.5"><select data-pr="start" data-key="' +
        k +
        '" aria-label="可以的開始" class="' +
        sel +
        '">' +
        Array.from({ length: r.end - r.start }, (_, j) => r.start + j)
          .map(
            s =>
              '<option value="' +
              s +
              '"' +
              (s === pr.start ? " selected" : "") +
              ">" +
              startLabel(s) +
              "</option>"
          )
          .join("") +
        '</select><span class="shrink-0">到</span><select data-pr="end" data-key="' +
        k +
        '" aria-label="可以的結束" class="' +
        sel +
        '">' +
        Array.from({ length: r.end - r.start }, (_, j) => r.start + j + 1)
          .map(
            s =>
              '<option value="' +
              s +
              '"' +
              (s === pr.end ? " selected" : "") +
              ">" +
              endLabel(s) +
              "</option>"
          )
          .join("") +
        '</select></div><button type="button" data-act="partial-range" data-date="' +
        d +
        '" data-idx="' +
        i +
        '" class="' +
        btn +
        ' mt-2">只有這段可以</button></div>';
    });
    h +=
      '<p class="mt-3 text-xs">或逐格調整：點一下在「可以 → 勉強 → 不行」之間換。</p><div class="mt-1 grid grid-cols-3 gap-1 sm:grid-cols-6">';
    for (const s of rangeCells(rs)) {
      const v: Status = a.cells[s] ?? "unset";
      h +=
        '<button type="button" data-act="cell" data-date="' +
        d +
        '" data-slot="' +
        s +
        '" aria-label="' +
        startLabel(s) +
        "：" +
        STATUS[v].word +
        '" class="flex min-h-11 flex-col items-center justify-center rounded border-2 text-xs ' +
        STATUS[v].cls +
        '"><span class="font-mono">' +
        startLabel(s) +
        '</span><span><span aria-hidden="true">' +
        STATUS[v].sym +
        "</span> " +
        STATUS[v].word +
        "</span></button>";
    }
    h += "</div>";
  }
  return h + "</div>";
}

// ---------- 畫面 ----------

const root = document.getElementById("meetup-app")!;
const FOCUSABLE =
  "[data-act],[data-crit],[data-pick],[data-ev],[data-nick],[data-r],[data-all],[data-pr],[data-usual],[data-code]";

function focusKey(el: HTMLElement): string {
  const d = el.dataset;
  return [
    d.act,
    d.v,
    d.date,
    d.idx,
    d.slot,
    d.id,
    d.i,
    d.crit,
    d.pick,
    d.ev,
    d.r,
    d.all,
    d.pr,
    d.key,
    d.usual,
    "nick" in d ? "nick" : "",
    "code" in d ? "code" : "",
  ].join("|");
}

function render() {
  const focused = document.activeElement as HTMLElement | null;
  const key = focused && root.contains(focused) ? focusKey(focused) : "";
  let h = roleBar();
  if (ui.as === "organizer") {
    if (ui.step > 1 && !ev.dates.length) ui.step = 1;
    h += stepper();
    h += [step1, step2, step3, step4][ui.step - 1]();
    h += navButtons();
  } else h += playerView();
  root.innerHTML = h;
  refreshPick();
  if (ui.focusStep) {
    ui.focusStep = false;
    root.querySelector("#steps")?.scrollIntoView({ block: "start" });
    root
      .querySelector<HTMLElement>("#step-title")
      ?.focus({ preventScroll: true });
    save();
    return;
  }
  if (key)
    for (const el of root.querySelectorAll<HTMLElement>(FOCUSABLE))
      if (focusKey(el) === key) {
        el.focus();
        break;
      }
  save();
}

function setRanges(d: DateStr, rs: Range[]) {
  ev.windows[d] = rs;
}

/** 主揪移除一個人，換密碼，留一段說明給主揪看。 */
function removeAndTell(id: string) {
  const name = nameOf(id);
  const r = removePlayer(ev, id);
  if (!r) return;
  ev = r.ev;
  delete ui.drafts[id];
  delete ui.prefilled[id];
  let msg =
    "已移除「" +
    name +
    "」。密碼換成 " +
    r.code +
    "，還沒加入的人要用新密碼；已經加入的人不用重新輸入。";
  if (r.pick && r.pick.before !== r.pick.after)
    msg +=
      "選定的時間能到的人從 " +
      r.pick.before +
      " 人變成 " +
      r.pick.after +
      " 人，記得跟大家說一聲。";
  ui.notice = msg;
}

/** 玩家用暱稱和密碼加入；暱稱是已加入的非團員就先問是不是他。 */
function tryJoin(name: string, code: string): boolean {
  const self = (me() as Player | undefined) ?? null;
  ui.joinName = name;
  ui.joinCode = code;
  const step = joinStep(ev, self?.id ?? null, name, code);
  ui.joinError = step.kind === "problem" ? step.problem : "";
  if (step.kind === "problem") return false;
  if (step.kind === "reclaim") {
    ui.reclaim = { id: step.id, name: step.name, code };
    return false;
  }
  // 範例裡還沒加入或被移除的那個人就用原本的；換了瀏覽器的是新的一個人
  const id =
    self && accessOf(ev, self.id) !== "in"
      ? self.id
      : "g" + Date.now().toString(36) + Math.floor(Math.random() * 1e4);
  const r = join(ev, id, name, code);
  if (r.problem) {
    ui.joinError = r.problem;
    return false;
  }
  ev = r.ev;
  if (ui.as === "guest") ui.guestId = id;
  delete ui.drafts[id];
  delete ui.prefilled[id];
  ui.joinName = ui.joinCode = "";
  return true;
}

/** 確認接回：再檢查一次，通過就換成那個人，帶回已送出的回答。 */
function confirmReclaim(): boolean {
  const rc = ui.reclaim;
  if (!rc) return false;
  ui.reclaim = null;
  const problem = reclaimProblem(ev, rc.id, rc.code);
  if (problem) {
    ui.joinError = problem;
    return false;
  }
  ui.guestId = rc.id;
  // 草稿在舊的瀏覽器裡，這裡只有已送出的
  delete ui.drafts[rc.id];
  delete ui.prefilled[rc.id];
  ui.joinName = ui.joinCode = ui.joinError = "";
  return true;
}

root.addEventListener("submit", e => {
  const form = e.target as HTMLFormElement;
  if (form.dataset.form !== "join") return;
  e.preventDefault();
  const val = (k: string) =>
    form.querySelector<HTMLInputElement>('[data-join="' + k + '"]')?.value ??
    "";
  const ok = tryJoin(val("name"), val("code"));
  render();
  if (ok) window.scrollTo({ top: 0 });
  else root.querySelector<HTMLElement>('[data-join="code"]')?.focus();
});

root.addEventListener("click", e => {
  const el = (e.target as HTMLElement).closest(
    "[data-act]"
  ) as HTMLElement | null;
  if (!el || !root.contains(el) || (el as HTMLButtonElement).disabled) return;
  const act = el.dataset.act!;
  const v = el.dataset.v ?? "";
  const d = el.dataset.date ?? "";
  const idx = Number(el.dataset.idx);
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
  if (act === "copy") {
    const input = root.querySelector<HTMLInputElement>("#share-url")!;
    const done = () => {
      ui.hint = "已複製連結和密碼（樣本，別人打不開）。";
      render();
    };
    if (navigator.clipboard)
      navigator.clipboard
        .writeText(input.value + "\n加入密碼：" + ev.code)
        .then(done, () => {
          input.select();
          ui.hint = "請手動複製。";
          render();
        });
    else {
      input.select();
      ui.hint = "請手動複製。";
      render();
    }
    return;
  }
  ui.hint = "";
  switch (act) {
    case "role":
      ui.as = v as PlayerKind;
      ui.justSubmitted = false;
      ui.reclaim = null;
      ui.notice = ui.joinError = ui.joinName = ui.joinCode = "";
      window.scrollTo({ top: 0 });
      break;
    case "step":
      ui.step = Number(v) as Step;
      ui.focusStep = true;
      for (const day of ev.dates)
        setRanges(day, normalizeRanges(ev.windows[day] ?? []));
      break;
    case "month":
      ui.month = shiftMonth(ui.month, Number(v));
      break;
    case "date": {
      const r = toggleDate(ev.dates, v, today);
      if (r.problem) ui.hint = r.problem;
      else {
        const added = r.dates.length > ev.dates.length;
        ev.dates = r.dates;
        if (added && !ev.windows[v]) ev.windows[v] = [{ ...ui.all }];
        if (!added) delete ev.windows[v];
      }
      break;
    }
    case "apply-all":
      ev.windows = applyToAll(ev.dates, ui.all);
      ui.hint =
        "已套用 " + rangeLabel(ui.all) + " 到 " + ev.dates.length + " 天。";
      break;
    case "add-range": {
      const rs = ev.windows[d] ?? [];
      const last = rs[rs.length - 1];
      const start = last ? Math.min(last.end % SPD, SPD - 2) : ui.all.start;
      setRanges(d, [...rs, { start, end: start + 4 }]);
      break;
    }
    case "del-range":
      setRanges(
        d,
        (ev.windows[d] ?? []).filter((_, i) => i !== idx)
      );
      break;
    case "reclaim-yes":
      confirmReclaim();
      window.scrollTo({ top: 0 });
      break;
    case "reclaim-no":
      ui.reclaim = null;
      ui.joinName = "";
      ui.joinError = "";
      break;
    case "switch-browser":
      if (ui.guestId) {
        delete ui.drafts[ui.guestId];
        delete ui.prefilled[ui.guestId];
      }
      ui.guestId = null;
      ui.joinName = ui.joinCode = ui.joinError = "";
      ui.justSubmitted = false;
      window.scrollTo({ top: 0 });
      break;
    case "remove": {
      const id = el.dataset.id!;
      if (
        !confirm("移除「" + nameOf(id) + "」？他會看不到這場聚會，回答也不算。")
      )
        return;
      removeAndTell(id);
      break;
    }
    case "choose":
      choose(lastResults[Number(el.dataset.i)]);
      break;
    case "unpick":
      ev.pick = null;
      ui.notice = "";
      break;
    case "all-yes": {
      const draft = ui.drafts[meId()];
      for (const day of ev.dates) draft[day] = answerAll(ev.windows[day] ?? []);
      ui.hint = "全部填成整段可以了，可以送出。";
      break;
    }
    case "answer": {
      const draft = ui.drafts[meId()];
      const cur = draft[d];
      const rs = ev.windows[d] ?? [];
      if (v === "partial") draft[d] = startPartial(cur, rs);
      else draft[d] = v === "all" ? answerAll(rs) : answerNone(rs);
      break;
    }
    case "partial-range": {
      const k = d + "|" + idx;
      const r = normalizeRanges(ev.windows[d] ?? [])[idx];
      const pr = ui.partial[k] ?? r;
      if (pr.end <= pr.start) {
        ui.hint = "結束要比開始晚。";
        break;
      }
      const draft = ui.drafts[meId()];
      const rs = normalizeRanges(ev.windows[d] ?? []);
      const next = partialWithRange([r], pr.start, pr.end);
      const old =
        draft[d]?.mode === "partial"
          ? (draft[d] as { cells: Record<number, Avail> }).cells
          : {};
      const cells = { ...old };
      if (next.mode === "partial") Object.assign(cells, next.cells);
      for (const s of Object.keys(cells))
        if (!rangeCells(rs).includes(Number(s))) delete cells[Number(s)];
      draft[d] = { mode: "partial", cells };
      ui.hint =
        "已設定 " + startLabel(pr.start) + "–" + endLabel(pr.end) + " 可以。";
      break;
    }
    case "cell": {
      const draft = ui.drafts[meId()];
      const a = draft[d];
      if (a?.mode === "partial") {
        const s = Number(el.dataset.slot);
        a.cells[s] = cycleAvail(a.cells[s]);
      }
      break;
    }
    case "submit": {
      const p = me();
      const answers: Answers = {};
      for (const [day, a] of Object.entries(ui.drafts[p.id]))
        answers[day] = normalizeAnswer(a, ev.windows[day] ?? []);
      ui.drafts[p.id] = clone(answers);
      p.answers = answers;
      p.submitted = true;
      ui.prefilled[p.id] = false;
      const left = unanswered(p.answers, ev).length;
      ui.hint = left
        ? "已送出（" + left + " 天算還沒填），之後可以回來改。"
        : "已送出，之後可以回來改。";
      ui.justSubmitted = true;
      break;
    }
    case "usual-set":
    case "usual-clear": {
      const p = me();
      p.usual ??= {};
      const wd = Number(
        root.querySelector<HTMLSelectElement>('[data-usual="wd"]')!.value
      );
      const a = Number(
        root.querySelector<HTMLSelectElement>('[data-usual="start"]')!.value
      );
      const b = Number(
        root.querySelector<HTMLSelectElement>('[data-usual="end"]')!.value
      );
      if (act === "usual-clear") {
        for (let s = 0; s < SPD; s++) delete p.usual[weeklyKey(wd, s)];
        ui.hint = "週" + WEEKDAY_NAMES[wd] + "清掉了。";
      } else {
        for (let s = a; s < b; s++)
          p.usual[weeklyKey((wd + Math.floor(s / SPD)) % 7, s % SPD)] = "yes";
        ui.hint =
          "週" +
          WEEKDAY_NAMES[wd] +
          " " +
          slotTime(a) +
          "–" +
          endLabel(b) +
          " 設成有空。";
      }
      break;
    }
    case "reprefill": {
      const p = me();
      ui.drafts[p.id] = prefillFromUsual(p.usual ?? {}, ev);
      ui.prefilled[p.id] = true;
      ui.hint = "已經用平常的時間重新帶入，記得送出。";
      break;
    }
  }
  render();
});

// 輸入欄改了只更新受影響的地方，不重畫整頁：改完直接按旁邊的按鈕不會落空，焦點也還在。
root.addEventListener("change", e => {
  const el = e.target as HTMLInputElement;
  const ds = el.dataset;
  if ("code" in ds) {
    const r = setCode(ev, el.value);
    if (r.problem) {
      ui.hint = r.problem;
      el.value = ev.code;
    } else {
      ev = r.ev;
      el.value = ev.code;
      ui.notice = ""; // 移除時寫的新密碼已經不對了
      ui.hint = "密碼改成 " + ev.code + "。已經加入的人不受影響。";
    }
    render();
    return;
  }
  if (ds.ev === "title") ev.title = el.value.slice(0, 100);
  else if (ds.ev === "length") {
    ev.length = Number(el.value);
    for (const d of ev.dates) {
      const w = root.querySelector("#warn-" + d);
      if (w) w.textContent = warnText(d);
    }
  } else if (ds.all) {
    if (ds.all === "start") {
      const len = ui.all.end - ui.all.start;
      ui.all = { start: Number(el.value), end: Number(el.value) + len };
      const endSel = root.querySelector<HTMLSelectElement>('[data-all="end"]');
      if (endSel) endSel.innerHTML = endOptions(ui.all.start, ui.all.end);
    } else ui.all = { ...ui.all, end: Number(el.value) };
    const btnAll = root.querySelector('[data-act="apply-all"]');
    if (btnAll) btnAll.textContent = "套用到全部 " + ev.dates.length + " 天";
  } else if (ds.r && ds.date) {
    const rs = ev.windows[ds.date] ?? [];
    const i = Number(ds.idx);
    const r = rs[i];
    if (!r) return;
    if (ds.r === "start") {
      const len = r.end - r.start;
      rs[i] = { start: Number(el.value), end: Number(el.value) + len };
      const endSel = root.querySelector<HTMLSelectElement>(
        '[data-r="end"][data-date="' + ds.date + '"][data-idx="' + i + '"]'
      );
      if (endSel) endSel.innerHTML = endOptions(rs[i].start, rs[i].end);
    } else rs[i] = { ...r, end: Number(el.value) };
    const w = root.querySelector("#warn-" + ds.date);
    if (w) w.textContent = warnText(ds.date);
  } else if (ds.pr && ds.key) {
    const [d, i] = ds.key.split("|");
    const r = normalizeRanges(ev.windows[d] ?? [])[Number(i)];
    const cur = ui.partial[ds.key] ?? r;
    ui.partial[ds.key] =
      ds.pr === "start"
        ? { ...cur, start: Number(el.value) }
        : { ...cur, end: Number(el.value) };
    return;
  } else if ("nick" in ds) {
    const p = me();
    const problem = renameProblem(ev, p.id, el.value);
    if (problem) {
      el.value = p.name;
      ui.hint = problem + "改回「" + p.name + "」。";
      render();
      return;
    }
    p.name = el.value.trim();
  } else if (ds.crit) {
    if (ds.crit === "minPeople")
      ev.minPeople = Math.max(1, Number(el.value) || 1);
    else
      ev.required = el.checked
        ? [...ev.required, el.value]
        : ev.required.filter(id => id !== el.value);
    const box = root.querySelector("#results");
    if (box) box.innerHTML = resultsHtml(true);
  } else if (ds.pick && ev.pick) {
    clearNotice();
    const p = ev.pick;
    if (!el.value) return;
    if (ds.pick === "date") ev.pick = withDate(p, el.value);
    else if (ds.pick === "start") {
      ev.pick = moveStart(p, el.value);
      const end = root.querySelector<HTMLInputElement>('[data-pick="end"]');
      if (end) end.value = ev.pick.end;
    } else if (ds.pick === "end") ev.pick = withEnd(p, el.value);
    refreshPick();
  } else return;
  save();
});

// 月曆用方向鍵移動
root.addEventListener("keydown", e => {
  const el = e.target as HTMLElement;
  if (el.dataset.act !== "date" || !el.closest('[role="group"]')) return;
  const delta: Record<string, number> = {
    ArrowLeft: -1,
    ArrowRight: 1,
    ArrowUp: -7,
    ArrowDown: 7,
  };
  if (!(e.key in delta)) return;
  e.preventDefault();
  const target = fromDays(toDays(el.dataset.v!) + delta[e.key]);
  // 跟換月按鈕一樣的界線：不能到今天以前，也不能超過往後 12 個月
  const maxMonth = shiftMonth(today.slice(0, 7), MAX_MONTHS_AHEAD);
  if (target < today || target.slice(0, 7) > maxMonth) return;
  if (target.slice(0, 7) !== ui.month) {
    ui.month = target.slice(0, 7);
    render();
  }
  root
    .querySelector<HTMLElement>(
      '[role="group"] [data-act="date"][data-v="' + target + '"]'
    )
    ?.focus();
});

document.getElementById("meetup-reset")?.addEventListener("click", () => {
  ev = demoGathering(today);
  ui.drafts = {};
  ui.prefilled = {};
  ui.partial = {};
  ui.notice = ui.joinError = ui.joinName = ui.joinCode = "";
  ui.guestId = ACTING.guest;
  ui.reclaim = null;
  ui.hint = "已經恢復成範例資料。";
  ui.step = 1;
  render();
});

// 網址參數（截圖、看各種狀態用）：?as=organizer|member|guest、?step=1–4、?month=YYYY-MM、
// ?pick=1 直接選第一個建議、?draft=sample 玩家先填好一部分、?submitted=1 玩家已送出、
// ?changed=1 玩家送出後主揪把第一天的時段拉長、?joined=1 玩家已加入（draft、submitted 也算）、
// ?code=1234 玩家用這組密碼試著加入、?remove=id 主揪移除這個人（在 pick 之後）
const params = new URLSearchParams(location.search);
const pa = params.get("as");
if (pa === "organizer" || pa === "member" || pa === "guest") ui.as = pa;
const pst = Number(params.get("step"));
if ([1, 2, 3, 4].includes(pst)) ui.step = pst as Step;
const pm = params.get("month");
if (pm && /^\d{4}-\d{2}$/.test(pm)) ui.month = pm;
const prm = params.get("remove");
// 玩家的畫面先移除再處理加入（?remove=penguin&joined=1 看重新加入）；主揪的在選定之後
if (prm && ui.as !== "organizer") removeAndTell(prm);
// ?switched=1 假裝換了瀏覽器；?name=狐狸 用這個暱稱和目前的密碼試著加入（看確認畫面）
if (params.get("switched") === "1" && ui.as === "guest") ui.guestId = null;
const pname = params.get("name");
if (pname !== null && ui.as !== "organizer") tryJoin(pname, ev.code);
const pcode = params.get("code");
const hasMe = () => ev.players.some(p => p.id === meId());
if (pcode !== null && ui.as !== "organizer")
  tryJoin(hasMe() ? me().name : "", pcode);
if (
  ui.as !== "organizer" &&
  hasMe() &&
  accessOf(ev, me().id) !== "in" &&
  ["joined", "draft", "submitted"].some(k => params.has(k))
)
  tryJoin(me().name, ev.code);
if (
  params.get("draft") === "sample" &&
  ui.as !== "organizer" &&
  hasMe() &&
  ev.dates.length >= 2
) {
  const p = me();
  ensureDraft(p);
  const [d0, d1] = ev.dates;
  const r1 = normalizeRanges(ev.windows[d1] ?? []);
  const part = startPartial(undefined, r1);
  if (part.mode === "partial" && r1[0])
    for (let s = r1[0].start; s < r1[0].start + 4; s++) part.cells[s] = "yes";
  ui.drafts[p.id] = {
    ...ui.drafts[p.id],
    [d0]: answerAll(ev.windows[d0] ?? []),
    [d1]: part,
  };
}
if (params.get("submitted") === "1" && ui.as !== "organizer" && hasMe()) {
  const p = me();
  ensureDraft(p);
  for (const d of ev.dates)
    ui.drafts[p.id][d] ??= answerAll(ev.windows[d] ?? []);
  p.answers = clone(ui.drafts[p.id]);
  p.submitted = true;
  ui.justSubmitted = true;
}
if (params.get("changed") === "1" && ev.dates[0]) {
  const d = ev.dates[0];
  const rs = ev.windows[d] ?? [];
  if (rs[0])
    ev.windows[d] = [
      { start: Math.max(0, rs[0].start - 4), end: rs[0].end },
      ...rs.slice(1),
    ];
}
render();
if (params.get("pick") === "1" && !ev.pick && lastResults[0]) {
  choose(lastResults[0]);
  render();
}
if (prm && ui.as === "organizer") {
  removeAndTell(prm);
  render();
}
