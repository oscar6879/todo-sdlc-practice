---
schema: ecosystem-meta-v1
plugin: dev
id: TASK-003
title: Loc danh sach va to mau viec qua han
status: approved
type: UI
phase: dev
trace:
  upstream:
  - ba/Story-003
  - tech/ADR-001
audit_ref: _audit/dev/TASK-003.jsonl#97633dae50669b160419ccbc08e21ec8c6f85aac9aeffa91e83e75f06d84af01
extensions:
  dev:
    lifecycle_status: done
    module: todo
    feature: FEA-001
    ba_story: Story-003
    stack: '-'
    agent: dev-executor
    priority: MEDIUM
    estimate: 2h
    freedom_level: medium
    complexity: standard
    depends_on:
    - TASK-001
    output_files: []
    review_reports: []
    created_at: '2026-11-28'
    started_at: '2026-11-28'
    done_at: '2026-11-28'
    tech_adr:
    - ADR-001
---

# TASK-003 - Loc danh sach va to mau viec qua han

## Muc Tieu

Loc danh sach theo trang thai, to mau viec qua han, hien thong bao khi trong va giu du lieu sau khi tai lai (Story-003).

## Scope Lock

| Loai | File path tuyet doi | Ly do trong scope |
|---|---|---|
| MODIFY | C:\1Code\TodoApp\app.js | isOverdue, bo loc, hien thi danh sach trong |
| CREATE | C:\1Code\TodoApp\style.css | Mau viec qua han, gach ngang, bo cuc dien thoai |
| MODIFY | C:\1Code\TodoApp\index.html | Nut loc va lien ket style.css |
| MODIFY | C:\1Code\TodoApp\test.js | Test isOverdue, load du lieu hong |

## Trace Matrix

| Issue (BA ref) | File modified | Test added/updated | Evidence command |
|---|---|---|---|
| Story-003 AC2-AC5 | C:\1Code\TodoApp\app.js | test.js: overdue_true, overdue_done_false, overdue_no_due, load_persisted, load_corrupt | node C:\1Code\TodoApp\test.js |
| Story-003 AC2 | C:\1Code\TodoApp\style.css | Thu cong: viec qua han to mau do | node C:\1Code\TodoApp\test.js |
| Story-003 AC1 | C:\1Code\TodoApp\index.html | Thu cong: nut loc tren trinh duyet | node --check C:\1Code\TodoApp\app.js |

## Technical Trap

- So sanh han bang chuoi `YYYY-MM-DD` voi ngay hom nay theo gio may (khong dung `toISOString`, se lech mui gio).
- `JSON.parse` du lieu hong phai bat loi va tra ve `[]`.

## Implementation Notes

Step-by-step cho Executor:

1. Them `isOverdue(item, today)` vao `TodoStore`: `done` la false, `due` khac `null` va `due < today`.
2. Giao dien: 3 nut loc Tat ca / Chua xong / Da xong; viec qua han tang class `overdue` va nhan "Qua han".
3. Danh sach rong (ke ca khi loc) hien "Chua co viec nao".
4. `style.css`: mau do cho `.overdue`, gach ngang cho `.done`, bo cuc co gian (media query) cho dien thoai.
5. Them test vao `test.js`.

## Acceptance Criteria

- [ ] All Scope Lock files modified theo spec
- [ ] All Trace Matrix tests added va PASS
- [ ] All evidence commands run PASS
- [ ] Code follows stack conventions (-)
- [ ] No architectural boundary violations
