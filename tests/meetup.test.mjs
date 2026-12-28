// 找聚會時間的計算和 .ics。執行：node --test tests/
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  addDays,
  datesBetween,
  daysFromCivil,
  fromDays,
  isDate,
  rangeProblem,
  safeDatesBetween,
  weekday,
} from "../src/lib/meetup/dates.ts";
import {
  SLOTS_PER_DAY,
  SLOT_MINUTES,
  allOptions,
  availabilityOn,
  fillRange,
  findTimes,
  slotOf,
  slotTime,
  statusOver,
  weeklyKey,
} from "../src/lib/meetup/schedule.ts";
import {
  buildIcs,
  escapeText,
  eventTimes,
  foldLine,
  googleCalendarUrl,
  makeUid,
  moveStart,
  withDate,
  withEnd,
} from "../src/lib/meetup/ics.ts";
import {
  answerAll,
  answerCells,
  answerNone,
  applyToAll,
  changedDays,
  cycleAvail,
  dayCounts,
  dayState,
  endLabel,
  eventCriteria,
  eventPeople,
  normalizeAnswer,
  normalizeRanges,
  partialWithRange,
  prefillFromUsual,
  rangeCells,
  rangeLabel,
  sanitizeAnswers,
  sanitizeGathering,
  shortDays,
  startPartial,
  toggleDate,
  unanswered,
  windowStarts,
  windowsToCandidates,
} from "../src/lib/meetup/flow.ts";
import { ACTING, demoGathering } from "../src/lib/meetup/demo.ts";

const s = t => (t === "24:00" ? SLOTS_PER_DAY : slotOf(t));
/** 做一個人。weekly: [[星期, "19:00", "23:00", 值]]；days: [[日期, "19:00", "23:00", 值]] */
function person(id, weekly = [], days = []) {
  const p = { id, name: id, weekly: {}, overrides: {} };
  for (const [wd, a, b, v] of weekly)
    fillRange(p.weekly, x => weeklyKey(wd, x), s(a), s(b), v);
  for (const [d, a, b, v] of days) {
    p.overrides[d] ??= {};
    fillRange(p.overrides[d], x => x, s(a), s(b), v);
  }
  return p;
}
// 2027-01-02 是週六（weekday 5）
const SAT = "2027-01-02";
const SUN = "2027-01-03";
const utf8 = l => new TextEncoder().encode(l).length;

test("格子大小是常數", () => {
  assert.equal(SLOT_MINUTES, 30);
  assert.equal(SLOTS_PER_DAY, 48);
  assert.equal(slotTime(s("19:30")), "19:30");
  assert.equal(slotTime(SLOTS_PER_DAY + 2), "01:00");
});

test("日期：月底、閏年、跨年都不差一天", () => {
  for (let d = daysFromCivil(2024, 1, 1); d < daysFromCivil(2031, 1, 1); d++) {
    const iso = new Date(d * 86400000).toISOString().slice(0, 10);
    assert.equal(fromDays(d), iso);
  }
  assert.equal(addDays("2026-12-31", 1), "2027-01-01");
  assert.equal(addDays("2028-02-28", 1), "2028-02-29");
  assert.equal(addDays("2027-02-28", 1), "2027-03-01");
  assert.equal(addDays("2027-01-31", 1), "2027-02-01");
  assert.equal(weekday("2026-12-28"), 0); // 週一
  assert.equal(weekday(SAT), 5);
  assert.deepEqual(datesBetween("2026-12-30", "2027-01-02"), [
    "2026-12-30",
    "2026-12-31",
    "2027-01-01",
    "2027-01-02",
  ]);
  assert.deepEqual(datesBetween("2027-01-02", "2027-01-01"), []);
  assert.equal(isDate("2027-02-29"), false);
});

test("例外蓋過每週固定，其他格子照每週", () => {
  const p = person("a", [[5, "14:00", "22:00", "yes"]], [[SAT, "14:00", "16:00", "no"]]);
  assert.equal(availabilityOn(p, SAT, s("14:30")), "no");
  assert.equal(availabilityOn(p, SAT, s("16:00")), "yes");
  assert.equal(availabilityOn(p, "2027-01-09", s("14:30")), "yes"); // 下週六沒有例外
  assert.equal(availabilityOn(p, SAT, s("23:00")), null);
});

test("一段時間：一格不行就不行，其次還沒填，其次勉強", () => {
  const p = person("a", [], [
    [SAT, "18:00", "20:00", "yes"],
    [SAT, "20:00", "20:30", "maybe"],
    [SAT, "20:30", "21:00", "yes"],
    [SAT, "22:00", "23:00", "no"],
  ]);
  assert.equal(statusOver(p, SAT, s("18:00"), 4), "yes");
  assert.equal(statusOver(p, SAT, s("18:00"), 6), "maybe");
  assert.equal(statusOver(p, SAT, s("19:00"), 6), "unset"); // 21:00 起沒填
  assert.equal(statusOver(p, SAT, s("19:00"), 8), "no"); // 有一格不行，比還沒填優先
});

test("跨午夜：看隔天的格子，也套用隔天的例外", () => {
  const p = person(
    "a",
    [
      [5, "20:00", "24:00", "yes"],
      [6, "00:00", "03:00", "yes"],
    ],
    [[SUN, "01:00", "02:00", "no"]]
  );
  assert.equal(statusOver(p, SAT, s("22:00"), 6), "yes"); // 22:00–01:00
  assert.equal(statusOver(p, SAT, s("22:00"), 8), "no"); // 到 02:00，碰到週日的例外
  assert.equal(statusOver(p, "2027-01-09", s("22:00"), 8), "yes"); // 下週沒有例外
});

test("跨年的跨午夜", () => {
  const p = person("a", [], [
    ["2026-12-31", "22:00", "24:00", "yes"],
    ["2027-01-01", "00:00", "02:00", "yes"],
  ]);
  assert.equal(statusOver(p, "2026-12-31", s("22:00"), 8), "yes");
  const r = findTimes([p], {
    from: "2026-12-31",
    to: "2026-12-31",
    length: 8,
    minPeople: 1,
    required: [],
  });
  assert.equal(r.matches.length, 1);
  assert.equal(slotTime(r.matches[0].startFrom), "22:00");
});

test("從半點開始，相鄰而且出席狀況相同的開始時間合併", () => {
  const a = person("a", [], [[SAT, "18:30", "23:00", "yes"]]);
  const b = person("b", [], [[SAT, "19:00", "24:00", "yes"]]);
  const crit = { from: SAT, to: SAT, length: 6, minPeople: 2, required: [] };
  const r = findTimes([a, b], crit);
  assert.equal(r.matches.length, 1);
  const m = r.matches[0];
  // 兩人都可以 3 小時：19:00 到 20:00 之間開始
  assert.equal(slotTime(m.startFrom), "19:00");
  assert.equal(slotTime(m.startTo), "20:00");
  // 只有 a 能從 18:30 開始，另成一筆（b 還沒填）
  const opts = allOptions([a, b], crit);
  const early = opts.find(o => slotTime(o.startFrom) === "18:30");
  assert.deepEqual([early.startTo, early.yes, early.unset], [s("18:30"), ["a"], ["b"]]);
});

test("還沒填不算不行，也不算能到", () => {
  const a = person("a", [], [[SAT, "14:00", "18:00", "yes"]]);
  const b = person("b");
  const c = person("c", [], [[SAT, "14:00", "18:00", "maybe"]]);
  const r = findTimes([a, b, c], { from: SAT, to: SAT, length: 8, minPeople: 2, required: [] });
  const m = r.matches[0];
  assert.deepEqual([m.yes, m.maybe, m.no, m.unset, m.attending], [["a"], ["c"], [], ["b"], 2]);
});

test("必到的人還沒填或不行，就不算符合", () => {
  const a = person("a", [], [[SAT, "14:00", "18:00", "yes"]]);
  const b = person("b", [], [[SAT, "14:00", "18:00", "yes"]]);
  const boss = person("boss", [], [[SAT, "16:00", "18:00", "no"]]);
  const crit = { from: SAT, to: SAT, length: 4, minPeople: 2, required: ["boss"] };
  const r = findTimes([a, b, boss], crit);
  assert.equal(r.matches.length, 0);
  // 14:00 開始：boss 還沒填；16:00 開始：boss 不行
  const all = allOptions([a, b, boss], crit);
  const at = t => all.find(o => o.startFrom <= s(t) && s(t) <= o.startTo);
  assert.deepEqual(at("14:00").missingRequired, [{ id: "boss", status: "unset" }]);
  assert.deepEqual(at("16:00").missingRequired, [{ id: "boss", status: "no" }]);
  // 不在名單裡的必到者算還沒填
  const r2 = findTimes([a, b], { ...crit, required: ["ghost"] });
  assert.equal(r2.matches.length, 0);
  assert.deepEqual(r2.closest[0].missingRequired, [{ id: "ghost", status: "unset" }]);
});

test("排序：人多 → 勉強少 → 日期早 → 開始早", () => {
  const ppl = [
    person("a", [], [
      [SAT, "10:00", "12:00", "yes"],
      [SAT, "14:00", "16:00", "yes"],
      [SUN, "10:00", "12:00", "yes"],
      [SUN, "14:00", "16:00", "yes"],
    ]),
    person("b", [], [
      [SAT, "10:00", "12:00", "maybe"],
      [SAT, "14:00", "16:00", "yes"],
      [SUN, "10:00", "12:00", "yes"],
      [SUN, "14:00", "16:00", "yes"],
    ]),
    person("c", [], [[SUN, "14:00", "16:00", "yes"]]),
  ];
  const r = findTimes(ppl, { from: SAT, to: SUN, length: 4, minPeople: 2, required: [] });
  const order = r.matches.map(m => m.date.slice(8) + " " + slotTime(m.startFrom));
  // 3 人 → 2 人都可以（日期早的先）→ 2 人有一個勉強
  assert.deepEqual(order, ["03 14:00", "02 14:00", "03 10:00", "02 10:00"]);
});

test("沒有符合的：列出最接近的和差在哪裡", () => {
  const a = person("a", [], [[SAT, "14:00", "18:00", "yes"]]);
  const b = person("b", [], [[SAT, "15:00", "18:00", "yes"]]);
  const r = findTimes([a, b], { from: SAT, to: SAT, length: 4, minPeople: 3, required: [] });
  assert.equal(r.matches.length, 0);
  assert.equal(r.closest[0].shortBy, 1);
  assert.deepEqual(r.closest[0].yes, ["a", "b"]);
});

test("一次性聚會：只算整段都在候選格子裡的開始時間", () => {
  const candidates = {
    [SAT]: Array.from({ length: 6 }, (_, i) => s("19:00") + i), // 19:00–22:00
    [SUN]: [s("14:00"), s("14:30")], // 只有一小時，不夠三小時
  };
  const a = person("a", [], [
    [SAT, "00:00", "24:00", "yes"],
    [SUN, "00:00", "24:00", "yes"],
  ]);
  const b = person("b", [], [[SAT, "19:00", "22:00", "maybe"]]);
  const crit = { from: SAT, to: SUN, length: 6, minPeople: 1, required: [], candidates };
  const all = allOptions([a, b], crit);
  assert.equal(all.length, 1); // 只有週六 19:00 起
  assert.deepEqual([all[0].date, slotTime(all[0].startFrom), all[0].startTo], [SAT, "19:00", s("19:00")]);
  assert.deepEqual(all[0].maybe, ["b"]);
  // 候選格子跨午夜也可以
  const late = { [SAT]: [s("23:00"), s("23:30")], [SUN]: [0, 1] };
  const r = findTimes([a], { from: SAT, to: SAT, length: 4, minPeople: 1, required: [], candidates: late });
  assert.equal(slotTime(r.matches[0].startFrom), "23:00");
});

test(".ics：CRLF、UTC 時間、跨午夜、跳脫、折行", () => {
  const ics = buildIcs(
    {
      uid: "test-1@example.invalid",
      title: "跨年桌遊, 帶零食; 記得\\帶骰子",
      description: "第一行\n第二行。".repeat(20),
      date: "2026-12-31",
      start: "22:30",
      end: "02:00",
    },
    new Date(Date.UTC(2026, 11, 28, 3, 4, 5))
  );
  assert.ok(ics.endsWith("\r\n"));
  assert.ok(!/[^\r]\n/.test(ics), "每個換行都是 CRLF");
  const lines = ics.split("\r\n");
  assert.ok(lines.includes("DTSTAMP:20261228T030405Z"));
  assert.ok(lines.includes("DTSTART:20261231T143000Z"));
  assert.ok(lines.includes("DTEND:20261231T180000Z")); // 1/1 02:00 台北
  for (const l of lines) assert.ok(utf8(l) <= 75, "超過 75 位元組：" + l);
  const unfolded = ics.replace(/\r\n /g, "");
  assert.ok(unfolded.includes("SUMMARY:跨年桌遊\\, 帶零食\\; 記得\\\\帶骰子\r\n"));
  assert.ok(unfolded.includes("DESCRIPTION:第一行\\n第二行。第一行"));
});

test("台北凌晨換成 UTC 是前一天", () => {
  const t = eventTimes("2027-01-01", "06:00", "07:30");
  assert.deepEqual([t.startUtc, t.endUtc, t.overnight], ["20261231T220000Z", "20261231T233000Z", false]);
  const n = eventTimes("2027-01-31", "23:00", "01:00");
  assert.deepEqual([n.endDate, n.overnight], ["2027-02-01", true]);
  assert.throws(() => eventTimes("2027-01-01", "10:00", "10:00"));
});

test("跳脫和折行不切斷中文字", () => {
  assert.equal(escapeText("a,b;c\\d\r\ne"), "a\\,b\\;c\\\\d\\ne");
  const long = "X:" + "桌".repeat(40) + "😀".repeat(10);
  const folded = foldLine(long);
  assert.equal(folded.replace(/\r\n /g, ""), long);
  for (const l of folded.split("\r\n")) assert.ok(utf8(l) <= 75);
});

test("Google 日曆連結", () => {
  const u = googleCalendarUrl({ uid: "x", title: "聚會 A&B", date: SAT, start: "19:00", end: "23:00" });
  assert.ok(u.startsWith("https://calendar.google.com/calendar/render?action=TEMPLATE&"));
  assert.ok(u.includes("dates=20270102T110000Z/20270102T150000Z"));
  assert.ok(u.includes("text=%E8%81%9A%E6%9C%83%20A%26B"));
});

test("日期範圍：太長、顛倒、格式不對都擋下來", () => {
  assert.equal(rangeProblem("2027-01-01", "2027-03-31"), null); // 剛好 90 天
  assert.match(rangeProblem("2027-01-01", "2027-04-01"), /最多 90 天，現在是 91 天/);
  assert.match(rangeProblem("2027-01-10", "2027-01-01"), /比「到」晚/);
  assert.match(rangeProblem("2027-01-01", "2027-13-01"), /格式不對/);
  // 年份打到一半變成 0002 年：不能算幾十萬天
  assert.match(rangeProblem("0002-01-01", "2027-01-01"), /最多 90 天/);
  const p = person("a", [[5, "00:00", "24:00", "yes"]]);
  const t0 = Date.now();
  const r = findTimes([p], { from: "0002-01-01", to: "2027-01-01", length: 2, minPeople: 1, required: [] });
  assert.deepEqual(r, { matches: [], closest: [] });
  assert.ok(Date.now() - t0 < 100);
});

test("改開始時間保持長度，改結束才改長度，改期 SEQUENCE 加一", () => {
  const ev = { uid: "u1", title: "聚會", date: SAT, start: "15:00", end: "19:00" };
  const a = moveStart(ev, "16:30");
  assert.deepEqual([a.start, a.end, a.sequence, a.uid], ["16:30", "20:30", 1, "u1"]);
  const b = moveStart({ ...ev, start: "22:00", end: "01:00" }, "23:30"); // 跨午夜的 3 小時
  assert.deepEqual([b.start, b.end], ["23:30", "02:30"]);
  const c = withEnd(a, "22:00");
  assert.deepEqual([c.start, c.end, c.sequence], ["16:30", "22:00", 2]);
  const d = withDate(c, SUN);
  assert.deepEqual([d.date, d.start, d.sequence], [SUN, "16:30", 3]);
  assert.equal(moveStart(d, "16:30"), d); // 沒變就不加
  const ics = buildIcs(d, new Date(Date.UTC(2027, 0, 1)));
  assert.ok(ics.includes("\r\nUID:u1\r\n"));
  assert.ok(ics.includes("\r\nSEQUENCE:3\r\n"));
  assert.ok(buildIcs(ev, new Date()).includes("\r\nSEQUENCE:0\r\n"));
});

test("UID 固定格式、不含聚會時間", () => {
  const u = makeUid(Date.UTC(2026, 11, 28), 0.5);
  assert.match(u, /^meetup-[0-9a-z]+-[0-9a-z]{6}@blog-astropaper-vercel\.vercel\.app$/);
  assert.equal(u, makeUid(Date.UTC(2026, 11, 28), 0.5));
  assert.notEqual(u, makeUid(Date.UTC(2026, 11, 28), 0.25));
});

test("畫面用的日期清單：範圍有問題就是空的", () => {
  assert.equal(safeDatesBetween("0002-01-01", "2027-01-01").length, 0);
  assert.equal(safeDatesBetween("2027-01-10", "2027-01-01").length, 0);
  assert.equal(safeDatesBetween("2027-01-01", "2027-03-31").length, 90);
});


// ---------- 第二版流程 ----------
const R = (a, b) => ({ start: s(a), end: b.startsWith("+") ? SLOTS_PER_DAY + s(b.slice(1)) : s(b) });
const boss = { id: "boss", name: "boss", kind: "organizer", answers: {}, submitted: false };
function gathering(over = {}) {
  return {
    title: "t",
    length: 6,
    dates: [SAT],
    windows: { [SAT]: [R("19:00", "+01:00")] },
    organizerId: "boss",
    players: [boss],
    removed: [],
    code: "0000",
    minPeople: 1,
    required: ["boss"],
    pick: null,
    ...over,
  };
}
const member = (id, answers, submitted = true) => ({ id, name: id, kind: "member", answers, submitted, joined: true });

test("時段：顯示、合併、跨午夜", () => {
  assert.equal(rangeLabel(R("19:00", "+01:00")), "19:00–隔天 01:00");
  assert.equal(endLabel(SLOTS_PER_DAY), "24:00");
  assert.deepEqual(
    normalizeRanges([R("19:00", "22:00"), R("14:00", "18:00"), R("21:00", "23:00"), R("23:00", "+01:00"), { start: 10, end: 10 }]),
    [R("14:00", "18:00"), R("19:00", "+01:00")]
  );
  assert.equal(rangeCells([R("23:00", "+01:00")]).join(), "46,47,48,49");
  assert.deepEqual(applyToAll([SAT, SUN], R("18:00", "23:00")), { [SAT]: [R("18:00", "23:00")], [SUN]: [R("18:00", "23:00")] });
});

test("月曆選日期：取消、過去的不能選、範圍上限", () => {
  assert.deepEqual(toggleDate([SAT], SUN, "2027-01-01"), { dates: [SAT, SUN], problem: null });
  assert.deepEqual(toggleDate([SAT, SUN], SAT, "2027-01-01").dates, [SUN]);
  assert.match(toggleDate([], "2026-12-31", "2027-01-01").problem, /過去/);
  assert.equal(toggleDate([], "2027-01-01", "2027-01-01").problem, null);
  assert.match(toggleDate(["2027-01-01"], "2027-04-01", "2027-01-01").problem, /90 天/);
  assert.equal(toggleDate(["2027-01-01"], "2027-03-31", "2027-01-01").problem, null);
});

test("跨午夜的時段：格子放到隔天，開始時間仍算原本那天", () => {
  const w = { [SAT]: [R("19:00", "+01:00")] };
  const c = windowsToCandidates(w);
  assert.deepEqual(c[SUN], [0, 1]);
  assert.equal(c[SAT].length, 10);
  assert.deepEqual(Object.keys(windowStarts(w, 6)), [SAT]);
  assert.deepEqual(windowStarts(w, 6)[SAT], [38, 39, 40, 41, 42, 43, 44]);
  const g = gathering({ length: 2 });
  const r = findTimes(eventPeople(g), eventCriteria(g));
  assert.ok(r.matches.every(m => m.date === SAT));
  assert.equal(Math.max(...r.matches.map(m => m.startTo)), SLOTS_PER_DAY);
});

test("同一天兩段：開始時間只在各段裡面", () => {
  const w = { [SAT]: [R("14:00", "16:00"), R("19:00", "21:00")] };
  assert.deepEqual(windowStarts(w, 4)[SAT], [s("14:00"), s("19:00")]);
  assert.equal(windowStarts(w, 5)[SAT], undefined);
  assert.deepEqual(shortDays(gathering({ windows: w, length: 5 })), [SAT]);
});

test("回答換成格子：整段可以、整天不行、部分可以、沒回答", () => {
  const rs = [R("23:00", "+01:00")];
  assert.deepEqual(answerCells(answerAll(rs), rs), { 46: "yes", 47: "yes", 48: "yes", 49: "yes" });
  assert.deepEqual(answerCells(answerNone(rs), rs), { 46: "no", 47: "no", 48: "no", 49: "no" });
  assert.deepEqual(answerCells(undefined, rs), {});
  assert.deepEqual(partialWithRange(rs, 47, 49), { mode: "partial", cells: { 46: "no", 47: "yes", 48: "yes", 49: "no" } });
  assert.deepEqual([cycleAvail("no"), cycleAvail("yes"), cycleAvail("maybe"), cycleAvail(undefined)], ["yes", "maybe", "no", "yes"]);
});

test("部分可以：沒標的格子是不行；一格可以都沒有算還沒填；全部可以等於整段可以", () => {
  const rs = [R("19:00", "21:00")];
  const p = startPartial(undefined, rs);
  assert.deepEqual(p, { mode: "partial", cells: { 38: "no", 39: "no", 40: "no", 41: "no" } });
  assert.deepEqual(dayState(p, rs), { kind: "unset", changed: false });
  assert.deepEqual(answerCells(p, rs), {});
  assert.deepEqual(unanswered({ [SAT]: p }, { dates: [SAT], windows: { [SAT]: rs } }), [SAT]);
  p.cells[39] = "yes";
  assert.equal(dayState(p, rs).kind, "partial");
  assert.deepEqual(answerCells(p, rs), { 38: "no", 39: "yes", 40: "no", 41: "no" });
  assert.deepEqual(startPartial(answerAll(rs), rs).cells, { 38: "yes", 39: "yes", 40: "yes", 41: "yes" });
  assert.deepEqual(startPartial(p, rs), p); // 已經是部分就照舊
  const full = { mode: "partial", cells: { 38: "yes", 39: "yes", 40: "yes", 41: "yes" } };
  assert.deepEqual(normalizeAnswer(full, rs), answerAll(rs));
  assert.equal(normalizeAnswer(p, rs), p);
});

test("主揪改時段：舊的回答不會放大，新加的格子算還沒填", () => {
  const before = [R("19:00", "23:00")];
  const a = answerAll(before);
  const longer = [R("13:00", "23:00")];
  const eff = answerCells(a, longer);
  assert.equal(eff[s("13:00")], undefined); // 13:00–19:00 還沒填
  assert.equal(eff[s("19:00")], "yes");
  assert.deepEqual(dayState(a, longer), { kind: "partial", changed: true });
  // 變短：沒有新格子，不用再確認
  assert.deepEqual(dayState(a, [R("20:00", "22:00")]), { kind: "all", changed: false });
  // 加一段
  const two = [...before, R("14:00", "16:00")];
  assert.equal(dayState(a, two).changed, true);
  const no = answerNone(before);
  assert.deepEqual(dayState(no, longer), { kind: "none", changed: true });
  assert.equal(answerCells(no, longer)[s("14:00")], undefined);
  // 部分可以也一樣
  const part = partialWithRange(before, s("19:00"), s("21:00"));
  assert.deepEqual(dayState(part, longer), { kind: "partial", changed: true });
  // 取消日期再選回、時段不同
  const ev = gathering({
    windows: { [SAT]: longer },
    players: [boss, member("a", { [SAT]: a })],
    minPeople: 2,
    length: 4,
  });
  assert.deepEqual(changedDays(ev.players[1].answers, ev), [SAT]);
  const r = findTimes(eventPeople(ev), eventCriteria(ev));
  assert.ok(r.matches.every(m => m.startFrom >= s("19:00"))); // 13:00 起不會算 a 可以
  assert.deepEqual(dayCounts(ev, SAT), { all: 1, partial: 1, none: 0, unset: 0 });
});

test("名單：主揪的時段都算可以，沒送出的不算已填，移除的不算", () => {
  const rs = [R("19:00", "+01:00")];
  const ev = gathering({
    players: [boss, member("a", { [SAT]: answerAll(rs) }), member("b", { [SAT]: answerAll(rs) }, false), { ...member("c", { [SAT]: answerAll(rs) }), kind: "guest" }],
    removed: ["c"],
    minPeople: 2,
  });
  const ppl = eventPeople(ev);
  assert.deepEqual(ppl.map(p => p.id), ["boss", "a", "b"]);
  assert.equal(ppl[0].overrides[SUN][1], "yes");
  assert.deepEqual(ppl[2].overrides, {});
  const r = findTimes(ppl, eventCriteria(ev));
  assert.deepEqual([r.matches[0].yes, r.matches[0].unset], [["boss", "a"], ["b"]]);
  assert.deepEqual(dayCounts(ev, SAT), { all: 2, partial: 0, none: 0, unset: 1 });
});

test("每週帶入：沒說有空的格子先算不行", () => {
  const ev = gathering({
    dates: [SAT, "2027-01-08", "2027-01-09", SUN],
    windows: {
      [SAT]: [R("19:00", "+01:00")],
      "2027-01-08": [R("19:00", "21:00")],
      "2027-01-09": [R("10:00", "12:00")],
      [SUN]: [R("10:00", "11:00")],
    },
  });
  const usual = {};
  for (let x = s("19:00"); x < SLOTS_PER_DAY; x++) usual[weeklyKey(5, x)] = "yes";
  for (let x = 0; x < 2; x++) usual[weeklyKey(6, x)] = "yes";
  usual[weeklyKey(5, s("10:00"))] = "maybe";
  const a = prefillFromUsual(usual, ev);
  assert.deepEqual(a[SAT], answerAll(ev.windows[SAT])); // 週六晚上加週日凌晨都可以
  assert.deepEqual(a["2027-01-08"], answerNone(ev.windows["2027-01-08"])); // 週五平常沒空
  assert.deepEqual(a["2027-01-09"], { mode: "partial", cells: { [s("10:00")]: "maybe", [s("10:30")]: "no", [s("11:00")]: "no", [s("11:30")]: "no" } });
  assert.deepEqual(a[SUN], answerNone(ev.windows[SUN]));
  assert.deepEqual(prefillFromUsual({}, ev), {}); // 沒設平常時間就不帶入
});

test("讀到壞的已存資料：看不懂或範圍太長就不用", () => {
  const good = demoGathering("2026-12-28");
  assert.deepEqual(sanitizeGathering(JSON.parse(JSON.stringify(good))), good);
  assert.equal(sanitizeGathering(null), null);
  assert.equal(sanitizeGathering({ ...good, dates: ["0002-01-01", "2027-01-01"] }), null);
  assert.equal(sanitizeGathering({ ...good, organizerId: "nobody" }), null);
  const odd = sanitizeGathering({ ...good, dates: [...good.dates, "2027-02-30", good.dates[0]], windows: { [good.dates[0]]: [{ start: 99, end: 1 }] } });
  assert.deepEqual(odd.dates, good.dates);
  assert.deepEqual(odd.windows[good.dates[0]], []);
  // 草稿：舊格式（沒有 seen）、不在日期裡的、看不懂的都丟掉
  const d0 = good.dates[0];
  assert.deepEqual(
    sanitizeAnswers({ [d0]: { mode: "all" }, "2030-01-01": { mode: "none", seen: [1] }, x: 1 }, good.dates),
    {}
  );
  assert.deepEqual(sanitizeAnswers({ [d0]: { mode: "none", seen: [38, "39", -1] } }, good.dates), { [d0]: { mode: "none", seen: [38, 39] } });
});

test("範例資料算得出建議", () => {
  const ev = demoGathering("2026-12-28");
  assert.deepEqual(Object.keys(ACTING), ["organizer", "member", "guest"]);
  const r = findTimes(eventPeople(ev), eventCriteria(ev));
  assert.ok(r.matches.length > 0);
  assert.equal(r.matches[0].attending, 4);
});
