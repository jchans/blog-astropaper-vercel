// 找聚會時間樣本：加入密碼和移除。執行：node --test tests/
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  accessOf,
  cleanCode,
  isCode,
  join,
  joinProblem,
  joinStep,
  reclaimProblem,
  renameProblem,
  sanitizeGuestId,
  newCode,
  pickAttending,
  removePlayer,
  setCode,
} from "../src/lib/meetup/access.ts";
import { dayCounts, eventPeople, sanitizeGathering } from "../src/lib/meetup/flow.ts";
import { demoGathering } from "../src/lib/meetup/demo.ts";

const TODAY = "2026-12-28";
const seq = (...xs) => {
  let i = 0;
  return () => xs[Math.min(i++, xs.length - 1)];
};
/** 範例聚會，選定第一個週六 19:00–22:00。 */
function withPick() {
  const ev = demoGathering(TODAY);
  const sat = ev.dates[1];
  ev.pick = { date: sat, start: "19:00", end: "22:00", title: ev.title, uid: "u", sequence: 0 };
  return ev;
}

test("newCode：4 碼、可以 0 開頭、不跟舊的一樣", () => {
  assert.equal(newCode(() => 0.00425), "0042");
  assert.equal(newCode(() => 0), "0000");
  assert.equal(newCode(() => 0.99999), "9999");
  assert.equal(newCode(seq(0.12345, 0.56785), "1234"), "5678");
  assert.notEqual(newCode(() => 0.12345, "1234"), "1234");
  for (let i = 0; i < 50; i++) assert.ok(isCode(newCode()));
});

test("cleanCode、isCode：全形數字和空白也收", () => {
  assert.equal(cleanCode("１２ ３４"), "1234");
  assert.equal(cleanCode(" 0 4 2 0 "), "0420");
  assert.ok(isCode("0420"));
  assert.ok(!isCode("420"));
  assert.ok(!isCode("12345"));
  assert.ok(!isCode("12a4"));
  assert.ok(!isCode(1234));
});

test("accessOf：主揪、團員看得到，非團員要先加入", () => {
  const ev = demoGathering(TODAY);
  assert.equal(accessOf(ev, "rabbit"), "in");
  assert.equal(accessOf(ev, "penguin"), "in");
  assert.equal(accessOf(ev, "fox"), "in"); // 範例裡已經送出過
  assert.equal(accessOf(ev, "goose"), "join");
  assert.equal(accessOf(ev, "nobody"), "join");
});

test("joinProblem：暱稱和密碼的檢查", () => {
  const ev = demoGathering(TODAY);
  assert.match(joinProblem(ev, "goose", "  ", ev.code), /暱稱/);
  assert.match(joinProblem(ev, "goose", "熊熊", ev.code), /有人用了/);
  // 密碼錯的時候不透露名單：暱稱重複也只說密碼不對
  assert.match(joinProblem(ev, "goose", "熊熊", "0000"), /密碼不對/);
  assert.match(joinProblem(ev, "goose", "熊熊", "12"), /4 個數字/);
  assert.match(joinProblem(ev, "goose", "鵝", "12"), /4 個數字/);
  assert.match(joinProblem(ev, "goose", "鵝", "0000"), /不對/);
  assert.match(joinProblem(ev, "goose", "長".repeat(21), ev.code), /20/);
  assert.equal(joinProblem(ev, "goose", "鵝", ev.code), null);
  const full = ev.code.replace(/\d/g, d => String.fromCharCode(65296 + Number(d)));
  assert.equal(joinProblem(ev, "goose", "鵝", full), null);
});

test("join：密碼對了才加入，原本的資料不動", () => {
  const ev = demoGathering(TODAY);
  const bad = join(ev, "goose", "路人鵝", "0000");
  assert.ok(bad.problem);
  assert.equal(bad.ev, ev);
  const ok = join(ev, "goose", " 鵝鵝 ", ev.code);
  assert.equal(ok.problem, null);
  assert.equal(accessOf(ok.ev, "goose"), "in");
  assert.equal(ok.ev.players.find(p => p.id === "goose").name, "鵝鵝");
  assert.equal(accessOf(ev, "goose"), "join");
  // 已經在裡面的人不用再輸入
  assert.equal(join(ev, "bear", "熊熊", "").problem, null);
});

test("setCode：主揪改密碼，已加入的人不受影響", () => {
  const ev = demoGathering(TODAY);
  assert.ok(setCode(ev, "12").problem);
  const r = setCode(ev, "０９８７");
  assert.equal(r.problem, null);
  assert.equal(r.ev.code, "0987");
  assert.equal(accessOf(r.ev, "fox"), "in");
  assert.ok(join(r.ev, "goose", "鵝", ev.code).problem);
  assert.equal(join(r.ev, "goose", "鵝", "0987").problem, null);
});

test("removePlayer：看不到、不算、換密碼、選定的人數跟著變", () => {
  const ev = withPick();
  ev.required = ["rabbit", "fox"];
  assert.deepEqual(pickAttending(ev).sort(), ["bear", "cat", "fox", "rabbit"]);
  assert.equal(removePlayer(ev, "rabbit"), null);
  assert.equal(removePlayer(ev, "nobody"), null);
  const r = removePlayer(ev, "fox", () => 0.13575);
  assert.equal(r.code, "1357");
  assert.notEqual(r.code, ev.code);
  assert.equal(r.ev.code, "1357");
  assert.deepEqual(r.pick, { before: 4, after: 3 });
  assert.equal(accessOf(r.ev, "fox"), "removed");
  assert.ok(!eventPeople(r.ev).some(p => p.id === "fox"));
  assert.deepEqual(r.ev.required, ["rabbit"]);
  const fox = r.ev.players.find(p => p.id === "fox");
  assert.deepEqual(fox.answers, {});
  assert.equal(fox.submitted, false);
  // 已經加入的人不受影響；還沒加入的人舊密碼不能用、新密碼可以
  assert.equal(accessOf(r.ev, "bear"), "in");
  assert.ok(join(r.ev, "goose", "鵝", ev.code).problem);
  assert.equal(join(r.ev, "goose", "鵝", r.code).problem, null);
  // 原本的資料不動，移除兩次回傳 null
  assert.equal(accessOf(ev, "fox"), "in");
  assert.equal(removePlayer(r.ev, "fox"), null);
  // 沒選定時間就沒有人數變化
  assert.equal(removePlayer(demoGathering(TODAY), "fox").pick, null);
});

test("被移除的人用新密碼重新加入，從頭開始填", () => {
  const r = removePlayer(withPick(), "fox", () => 0.5);
  assert.match(join(r.ev, "fox", "狐狸", "2468").problem, /不對/);
  const back = join(r.ev, "fox", "狐狸", r.code);
  assert.equal(back.problem, null);
  assert.equal(accessOf(back.ev, "fox"), "in");
  assert.ok(!back.ev.removed.includes("fox"));
  assert.equal(back.ev.players.find(p => p.id === "fox").submitted, false);
  assert.deepEqual(pickAttending(back.ev).sort(), ["bear", "cat", "rabbit"]);
});

test("sanitizeGathering：舊存檔沒有密碼和 joined 也讀得懂", () => {
  const ev = withPick();
  const old = JSON.parse(JSON.stringify(ev));
  delete old.code;
  for (const p of old.players) delete p.joined;
  old.removed = ["cat"];
  const s = sanitizeGathering(old, () => 0.08155);
  assert.equal(s.code, "0815");
  const acc = id => accessOf(s, id);
  assert.equal(acc("bear"), "in");
  assert.equal(acc("penguin"), "in");
  assert.equal(acc("fox"), "in"); // 非團員，送出過
  assert.equal(acc("goose"), "join");
  assert.equal(acc("cat"), "removed");
  assert.deepEqual(s.players.find(p => p.id === "cat").answers, {});
  // 存了再讀，密碼和加入狀態都留著
  const again = sanitizeGathering(JSON.parse(JSON.stringify(ev)));
  assert.equal(again.code, ev.code);
  assert.deepEqual(
    again.players.map(p => p.joined),
    ev.players.map(p => p.joined)
  );
  // 壞掉的密碼換一組新的
  assert.ok(isCode(sanitizeGathering({ ...old, code: "12x4" }).code));
  // 主揪不會被當成移除
  assert.equal(accessOf(sanitizeGathering({ ...old, removed: ["rabbit"] }), "rabbit"), "in");
});

test("還沒加入的人不算進結果，加入後才算", () => {
  const ev = demoGathering(TODAY);
  assert.ok(!eventPeople(ev).some(p => p.id === "goose"));
  const sat = ev.dates[1];
  const before = dayCounts(ev, sat);
  const j = join(ev, "goose", "鵝", ev.code).ev;
  assert.ok(eventPeople(j).some(p => p.id === "goose"));
  assert.equal(dayCounts(j, sat).unset, before.unset + 1);
});

test("joinStep：已加入的非團員可以接回，主揪和團員不行", () => {
  const ev = demoGathering(TODAY);
  // 換了瀏覽器（selfId 是 null）輸入狐狸 → 問是不是他
  assert.deepEqual(joinStep(ev, null, " 狐狸 ", ev.code), { kind: "reclaim", id: "fox", name: "狐狸" });
  // 範例的路人鵝輸入狐狸也一樣（已知的取捨）
  assert.equal(joinStep(ev, "goose", "狐狸", ev.code).kind, "reclaim");
  assert.match(joinStep(ev, null, "熊熊", ev.code).problem, /有人用了/);
  assert.match(joinStep(ev, null, "兔兔", ev.code).problem, /有人用了/);
  // 密碼錯只說密碼不對
  assert.match(joinStep(ev, null, "狐狸", "0000").problem, /密碼不對/);
  assert.match(joinStep(ev, null, "熊熊", "0000").problem, /密碼不對/);
  // 新暱稱 → 新加入
  assert.deepEqual(joinStep(ev, null, "小明", ev.code), { kind: "join" });
  // 還沒加入的路人鵝不算已加入，不能接回
  assert.deepEqual(joinStep(ev, null, "路人鵝", ev.code), { kind: "join" });
  // 被移除的人不能接回，照原規則從頭填
  const r = removePlayer(ev, "fox", () => 0.5);
  assert.deepEqual(joinStep(r.ev, null, "狐狸", r.code), { kind: "join" });
});

test("reclaimProblem：確認時再檢查密碼和名單，接回不改資料", () => {
  const ev = demoGathering(TODAY);
  const before = JSON.stringify(ev);
  assert.equal(reclaimProblem(ev, "fox", ev.code), null);
  assert.equal(JSON.stringify(ev), before);
  assert.equal(eventPeople(ev).length, eventPeople(demoGathering(TODAY)).length);
  // 問完之後主揪換了密碼
  assert.match(reclaimProblem(setCode(ev, "1111").ev, "fox", ev.code), /密碼不對/);
  // 問完之後被移除了：用新密碼也不能接回
  const r = removePlayer(ev, "fox", () => 0.5);
  assert.match(reclaimProblem(r.ev, "fox", r.code), /沒辦法接回/);
  assert.match(reclaimProblem(ev, "bear", ev.code), /沒辦法接回/);
  assert.match(reclaimProblem(ev, "goose", ev.code), /沒辦法接回/);
  assert.match(reclaimProblem(ev, "nobody", ev.code), /沒辦法接回/);
  // 接回後看得到他之前送出的回答
  assert.equal(ev.players.find(p => p.id === "fox").submitted, true);
});

test("換了瀏覽器用新暱稱加入是新的一個人，原本的留在名單上", () => {
  const ev = demoGathering(TODAY);
  const n = eventPeople(ev).length;
  const r = join(ev, "g-new", "小明", ev.code);
  assert.equal(r.problem, null);
  assert.equal(eventPeople(r.ev).length, n + 1);
  assert.ok(eventPeople(r.ev).some(p => p.id === "fox"));
  assert.equal(r.ev.players.find(p => p.id === "g-new").kind, "guest");
  // 新的人也可以之後接回
  assert.equal(joinStep(r.ev, null, "小明", ev.code).kind, "reclaim");
});

test("sanitizeGuestId：舊存檔沒有這欄就用範例的人", () => {
  const ev = demoGathering(TODAY);
  assert.equal(sanitizeGuestId(undefined, ev, "goose"), "goose");
  assert.equal(sanitizeGuestId(null, ev, "goose"), null);
  assert.equal(sanitizeGuestId("fox", ev, "goose"), "fox");
  assert.equal(sanitizeGuestId("bear", ev, "goose"), "goose"); // 團員不行
  assert.equal(sanitizeGuestId("gone", ev, "goose"), "goose");
  assert.equal(sanitizeGuestId(42, ev, "goose"), "goose");
});

test("被移除的團員重新加入時撞到非團員的暱稱，不能接回", () => {
  const r = removePlayer(demoGathering(TODAY), "penguin", () => 0.5);
  assert.match(joinStep(r.ev, "penguin", "狐狸", r.code).problem, /有人用了/);
  assert.deepEqual(joinStep(r.ev, "penguin", "企鵝", r.code), { kind: "join" });
  // 非團員和換了瀏覽器的還是可以
  assert.equal(joinStep(r.ev, "goose", "狐狸", r.code).kind, "reclaim");
  assert.equal(joinStep(r.ev, null, "狐狸", r.code).kind, "reclaim");
});

test("renameProblem：加入後改暱稱也要能接回", () => {
  const ev = demoGathering(TODAY);
  assert.equal(renameProblem(ev, "fox", " 小狐 "), null);
  assert.equal(renameProblem(ev, "fox", "狐狸"), null); // 自己原本的名字
  assert.match(renameProblem(ev, "fox", "  "), /空白/);
  assert.match(renameProblem(ev, "fox", "長".repeat(21)), /20/);
  assert.equal(renameProblem(ev, "fox", "長".repeat(20)), null);
  assert.match(renameProblem(ev, "fox", "熊熊"), /有人用了/); // 團員
  assert.match(renameProblem(ev, "fox", "兔兔"), /有人用了/); // 主揪
  assert.match(renameProblem(ev, "bear", "狐狸"), /有人用了/); // 非團員
  // 還沒加入、被移除的人不算
  assert.equal(renameProblem(ev, "fox", "路人鵝"), null);
  const r = removePlayer(ev, "cat", () => 0.5);
  assert.equal(renameProblem(r.ev, "fox", "貓貓"), null);
});
