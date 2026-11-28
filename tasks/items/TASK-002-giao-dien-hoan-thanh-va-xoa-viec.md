---
schema: ecosystem-meta-v1
plugin: dev
id: TASK-002
title: Giao dien hoan thanh va xoa viec
status: approved
type: UI
phase: dev
trace:
  upstream:
  - ba/Story-002
  - tech/ADR-001
audit_ref: _audit/dev/TASK-002.jsonl#59bcd2cb5b516d8e5572b36077013c5738f5efa0bb1b3806da3f25143cb73c92
extensions:
  dev:
    lifecycle_status: done
    module: todo
    feature: FEA-001
    ba_story: Story-002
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

# TASK-002 - Giao dien hoan thanh va xoa viec

## Muc Tieu

Cho phep danh dau hoan thanh/bo danh dau va xoa mot viec (co xac nhan) theo Story-002.

## Scope Lock

| Loai | File path tuyet doi | Ly do trong scope |
|---|---|---|
| MODIFY | C:\1Code\TodoApp\app.js | Them TodoStore.toggle/remove va nut tren giao dien |
| MODIFY | C:\1Code\TodoApp\test.js | Them test toggle va remove |

## Trace Matrix

| Issue (BA ref) | File modified | Test added/updated | Evidence command |
|---|---|---|---|
| Story-002 AC1-AC4 | app.js | test.js: toggle_done, toggle_undo, remove, remove_unknown_id | node C:\1Code\TodoApp\test.js |

## Technical Trap

- Hop xac nhan xoa (`confirm`) khong chay duoc duoi Node: tach logic `remove(id)` khoi buoc xac nhan, chi goi `confirm` o lop giao dien (AC4: huy thi khong goi `remove`).

## Implementation Notes

Step-by-step cho Executor:

1. Them `toggle(id)` va `remove(id)` vao `TodoStore`, luu lai sau moi thay doi; id khong ton tai thi bo qua, khong loi.
2. Giao dien: moi dong co o tick va nut Xoa; viec xong duoc gach ngang.
3. Nut Xoa goi `confirm("Xoa viec nay?")`; chi goi `remove` khi dong y.
4. Them test cho `toggle` va `remove` vao `test.js`.

## Acceptance Criteria

- [ ] All Scope Lock files modified theo spec
- [ ] All Trace Matrix tests added va PASS
- [ ] All evidence commands run PASS
- [ ] Code follows stack conventions (-)
- [ ] No architectural boundary violations
