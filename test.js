"use strict";
// Kiem thu TodoStore bang Node: node test.js
const assert = require("assert");
const { createStore, STORAGE_KEY } = require("./app.js");

function fakeStorage(initial) {
  const data = initial ? { [STORAGE_KEY]: initial } : {};
  return {
    getItem: (k) => (k in data ? data[k] : null),
    setItem: (k, v) => { data[k] = String(v); },
  };
}

let passed = 0;
function test(name, fn) {
  try { fn(); passed++; console.log("PASS " + name); }
  catch (e) { console.log("FAIL " + name + ": " + e.message); process.exitCode = 1; }
}

// Story-001
test("Story-001 AC1 add_full", () => {
  const s = createStore(fakeStorage());
  const r = s.add("Nộp báo cáo", "2026-12-01", "high");
  assert.ok(r.ok);
  const items = s.load();
  assert.strictEqual(items.length, 1);
  assert.deepStrictEqual(
    [items[0].title, items[0].due, items[0].priority, items[0].done],
    ["Nộp báo cáo", "2026-12-01", "high", false]);
});
test("Story-001 AC2 add_no_due", () => {
  const s = createStore(fakeStorage());
  s.add("Việc A", "", "low");
  assert.strictEqual(s.load()[0].due, null);
});
test("Story-001 AC3 add_default_priority", () => {
  const s = createStore(fakeStorage());
  s.add("Việc B", "", undefined);
  assert.strictEqual(s.load()[0].priority, "medium");
});
test("Story-001 AC4 add_empty_title", () => {
  const s = createStore(fakeStorage());
  const r = s.add("   ", "", "medium");
  assert.strictEqual(r.ok, false);
  assert.strictEqual(r.error, "Vui lòng nhập tên việc");
  assert.strictEqual(s.load().length, 0);
});
test("Story-001 AC5 add_long_title", () => {
  const s = createStore(fakeStorage());
  const r = s.add("x".repeat(101), "", "medium");
  assert.strictEqual(r.ok, false);
  assert.strictEqual(r.error, "Tên việc tối đa 100 ký tự");
  assert.strictEqual(s.add("x".repeat(100), "", "medium").ok, true);
});

// Story-002
test("Story-002 AC1 toggle_done", () => {
  const s = createStore(fakeStorage());
  const id = s.add("Việc", "", "medium").item.id;
  assert.ok(s.toggle(id));
  assert.strictEqual(s.load()[0].done, true);
});
test("Story-002 AC2 toggle_undo", () => {
  const s = createStore(fakeStorage());
  const id = s.add("Việc", "", "medium").item.id;
  s.toggle(id); s.toggle(id);
  assert.strictEqual(s.load()[0].done, false);
});
test("Story-002 AC3 remove", () => {
  const s = createStore(fakeStorage());
  const id = s.add("Việc", "", "medium").item.id;
  assert.ok(s.remove(id));
  assert.strictEqual(s.load().length, 0);
});
test("Story-002 remove_unknown_id", () => {
  const s = createStore(fakeStorage());
  s.add("Việc", "", "medium");
  assert.strictEqual(s.remove("khong-co"), false);
  assert.strictEqual(s.load().length, 1);
});

// Story-003
test("Story-003 AC2 overdue_true", () => {
  const s = createStore(fakeStorage());
  assert.strictEqual(s.isOverdue({ done: false, due: "2026-11-01" }, "2026-11-28"), true);
});
test("Story-003 overdue_done_false", () => {
  const s = createStore(fakeStorage());
  assert.strictEqual(s.isOverdue({ done: true, due: "2026-11-01" }, "2026-11-28"), false);
});
test("Story-003 overdue_no_due", () => {
  const s = createStore(fakeStorage());
  assert.strictEqual(s.isOverdue({ done: false, due: null }, "2026-11-28"), false);
  assert.strictEqual(s.isOverdue({ done: false, due: "2026-11-28" }, "2026-11-28"), false);
});
test("Story-003 AC3 load_persisted", () => {
  const storage = fakeStorage();
  const a = createStore(storage);
  a.add("1", "", "medium"); a.add("2", "", "medium"); a.add("3", "", "medium");
  assert.strictEqual(createStore(storage).load().length, 3);
});
test("Story-003 AC5 load_corrupt", () => {
  assert.deepStrictEqual(createStore(fakeStorage("{khong phai json")).load(), []);
  assert.deepStrictEqual(createStore(fakeStorage('{"a":1}')).load(), []);
});

console.log(passed + " test PASS");
