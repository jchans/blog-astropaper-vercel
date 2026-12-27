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
  fillSnapshot,
  groupDemo,
  oneoffDemo,
  restoreFill,
} from "../src/lib/meetup/demo.ts";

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

test("復原只還原填時間的資料，條件、選定、成員不動", () => {
  const m = groupDemo("2026-12-28");
  const snap = fillSnapshot(m, "bear");
  const bear = m.people.find(p => p.id === "bear");
  bear.weekly["5-30"] = "no";
  bear.overrides["2027-01-05"] = { 40: "yes" };
  m.people.find(p => p.id === "cat").weekly["0-40"] = "yes"; // 別人的不受影響
  m.minPeople = 2;
  m.removed.push("fox");
  m.pick = { date: "2027-01-02", start: "15:00", end: "19:00", title: "x", uid: "u", sequence: 0 };
  const r = restoreFill(m, snap);
  const rb = r.people.find(p => p.id === "bear");
  assert.equal(rb.weekly["5-30"], "yes");
  assert.equal(rb.overrides["2027-01-05"], undefined);
  assert.equal(r.people.find(p => p.id === "cat").weekly["0-40"], "yes");
  assert.deepEqual([r.minPeople, r.removed, r.pick?.uid], [2, ["fox"], "u"]);
});

test("一次性聚會的復原也還原候選格子和日期範圍，固定的團不動範圍", () => {
  const m = oneoffDemo("2026-12-28");
  const snap = fillSnapshot(m, "cucumber");
  const before = [m.from, m.to, JSON.stringify(m.candidates)];
  m.candidates["2027-02-01"] = [20, 21];
  m.to = "2027-02-01";
  m.required = [];
  const r = restoreFill(m, snap);
  assert.deepEqual([r.from, r.to, JSON.stringify(r.candidates)], before);
  assert.deepEqual(r.required, []);
  const g = groupDemo("2026-12-28");
  const gs = fillSnapshot(g, "rabbit");
  g.to = "2027-01-20";
  assert.equal(restoreFill(g, gs).to, "2027-01-20");
});
