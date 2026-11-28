---
schema: ecosystem-meta-v1
plugin: dev
id: TASK-001
title: Lop luu tru TodoStore va them viec
status: approved
type: STORE
phase: dev
trace:
  upstream:
  - ba/Story-001
  - tech/ADR-001
audit_ref: _audit/dev/TASK-001.jsonl#4e505c4255d7360a84108d22c5d7986a7d2a2605fc4e4d839a2f7530746c7fb1
extensions:
  dev:
    lifecycle_status: done
    module: todo
    feature: FEA-001
    ba_story: Story-001
    stack: '-'
    agent: dev-executor
    priority: HIGH
    estimate: 2h
    freedom_level: medium
    complexity: standard
    depends_on: []
    output_files: []
    review_reports: []
    created_at: '2026-11-28'
    started_at: '2026-11-28'
    done_at: '2026-11-28'
    tech_adr:
    - ADR-001
---

# TASK-001 - Lop luu tru TodoStore va them viec

## Muc Tieu

Tao lop `TodoStore` (doc/ghi localStorage) va form them viec (ten, han, uu tien) theo Story-001 va COMP-001.

## Scope Lock

| Loai | File path tuyet doi | Ly do trong scope |
|---|---|---|
| CREATE | C:\1Code\TodoApp\app.js | TodoStore.load/add va xu ly form |
| CREATE | C:\1Code\TodoApp\index.html | Form them viec va khung danh sach |
| CREATE | C:\1Code\TodoApp\test.js | Kiem thu TodoStore bang Node |

## Trace Matrix

| Issue (BA ref) | File modified | Test added/updated | Evidence command |
|---|---|---|---|
| Story-001 AC1-AC5 | C:\1Code\TodoApp\app.js | test.js: add_full, add_no_due, add_default_priority, add_empty_title, add_long_title | node C:\1Code\TodoApp\test.js |
| Story-001 AC1-AC3 | C:\1Code\TodoApp\index.html | Thu cong: form them viec tren trinh duyet | node --check C:\1Code\TodoApp\app.js |

## Technical Trap

- `localStorage` co the nem loi hoac du lieu hong: `load()` phai bat loi va tra ve `[]` (Story-003 AC5).
- Khong dung `innerHTML` voi ten viec (tranh chen ma); dung `textContent`.

## Implementation Notes

Step-by-step cho Executor:

1. Trong `app.js` viet `TodoStore` theo COMP-001 muc 3-4 (khoa `todo.items.v1`; `load()`, `add(title, due, priority)` tra ve `{ok, error}`; xuat `module.exports` khi chay duoi Node).
2. `add`: cat khoang trang ten; ten rong -> loi "Vui long nhap ten viec"; dai hon 100 ky tu -> loi "Ten viec toi da 100 ky tu"; uu tien mac dinh `medium`; han rong -> `null`.
3. Trong `index.html` tao form (ten, han, uu tien, nut Them), vung thong bao loi va danh sach; hien han `Khong han` khi `null`.
4. Viet `test.js` voi `localStorage` gia lap, chay duoc bang `node test.js`.

## Acceptance Criteria

- [ ] All Scope Lock files modified theo spec
- [ ] All Trace Matrix tests added va PASS
- [ ] All evidence commands run PASS
- [ ] Code follows stack conventions (-)
- [ ] No architectural boundary violations
