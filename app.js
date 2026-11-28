"use strict";

// TodoStore: luu tru viec can lam trong localStorage (COMP-001, ADR-001).
const STORAGE_KEY = "todo.items.v1";
const PRIORITIES = ["high", "medium", "low"];

function createStore(storage) {
  function load() {
    try {
      const raw = storage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const data = JSON.parse(raw);
      return Array.isArray(data) ? data : [];
    } catch (e) {
      return []; // Story-003 AC5: du lieu hong thi bat dau voi danh sach trong
    }
  }

  function save(items) {
    storage.setItem(STORAGE_KEY, JSON.stringify(items));
  }

  // Story-001: them viec. Tra ve {ok, error?, item?}.
  function add(title, due, priority) {
    const name = String(title || "").trim();
    if (!name) return { ok: false, error: "Vui lòng nhập tên việc" };
    if (name.length > 100) return { ok: false, error: "Tên việc tối đa 100 ký tự" };
    const item = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      title: name,
      due: due ? due : null,
      priority: PRIORITIES.includes(priority) ? priority : "medium",
      done: false,
    };
    const items = load();
    items.push(item);
    save(items);
    return { ok: true, item };
  }

  // Story-002: doi trang thai hoan thanh.
  function toggle(id) {
    const items = load();
    const item = items.find((i) => i.id === id);
    if (!item) return false;
    item.done = !item.done;
    save(items);
    return true;
  }

  // Story-002: xoa mot viec.
  function remove(id) {
    const items = load();
    const next = items.filter((i) => i.id !== id);
    if (next.length === items.length) return false;
    save(next);
    return true;
  }

  // Story-003: viec chua xong co han truoc hom nay. today la chuoi YYYY-MM-DD.
  function isOverdue(item, today) {
    return !item.done && item.due !== null && item.due < today;
  }

  return { load, add, toggle, remove, isOverdue };
}

function todayString() {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return d.getFullYear() + "-" + m + "-" + day; // gio may, khong dung toISOString
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { createStore, todayString, STORAGE_KEY };
}

// ---- Giao dien (chi chay trong trinh duyet) ----
if (typeof document !== "undefined") {
  let storage;
  try {
    storage = window.localStorage;
    storage.getItem(STORAGE_KEY);
  } catch (e) {
    // Trinh duyet chan localStorage (che do rieng tu): dung bo nho tam, khong sap.
    const mem = {};
    storage = {
      getItem: (k) => (k in mem ? mem[k] : null),
      setItem: (k, v) => { mem[k] = String(v); },
    };
  }
  const store = createStore(storage);
  const PRIORITY_LABEL = { high: "Cao", medium: "Vừa", low: "Thấp" };
  let filter = "all";

  const form = document.getElementById("add-form");
  const titleInput = document.getElementById("title");
  const dueInput = document.getElementById("due");
  const priorityInput = document.getElementById("priority");
  const errorBox = document.getElementById("error");
  const list = document.getElementById("list");
  const empty = document.getElementById("empty");

  function render() {
    const today = todayString();
    const items = store.load().filter((i) =>
      filter === "all" ? true : filter === "open" ? !i.done : i.done
    );
    list.textContent = "";
    empty.hidden = items.length > 0;
    items.forEach((item) => {
      const li = document.createElement("li");
      if (item.done) li.classList.add("done");
      const overdue = store.isOverdue(item, today);
      if (overdue) li.classList.add("overdue");

      const check = document.createElement("input");
      check.type = "checkbox";
      check.checked = item.done;
      check.setAttribute("aria-label", "Hoàn thành");
      check.addEventListener("change", () => { store.toggle(item.id); render(); });

      const name = document.createElement("span");
      name.className = "name";
      name.textContent = item.title;

      const meta = document.createElement("span");
      meta.className = "meta";
      meta.textContent =
        (item.due ? item.due : "Không hạn") + " · " + PRIORITY_LABEL[item.priority] +
        (overdue ? " · Quá hạn" : "");

      const del = document.createElement("button");
      del.type = "button";
      del.textContent = "Xóa";
      del.addEventListener("click", () => {
        if (confirm("Xóa việc này?")) { store.remove(item.id); render(); }
      });

      li.append(check, name, meta, del);
      list.append(li);
    });
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const result = store.add(titleInput.value, dueInput.value, priorityInput.value);
    if (!result.ok) { errorBox.textContent = result.error; return; }
    errorBox.textContent = "";
    titleInput.value = "";
    dueInput.value = "";
    priorityInput.value = "medium";
    render();
  });

  document.querySelectorAll("[data-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      filter = btn.dataset.filter;
      document.querySelectorAll("[data-filter]").forEach((b) =>
        b.setAttribute("aria-pressed", String(b === btn)));
      render();
    });
  });

  render();
}
