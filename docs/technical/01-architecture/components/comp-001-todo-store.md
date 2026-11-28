---
schema: ecosystem-meta-v1
plugin: tech
type: comp
id: COMP-001
title: TodoStore và giao diện danh sách việc
status: draft
phase: T2
trace:
  related:
  - tech/ADR-001
  upstream:
  - ba/Story-001
  - ba/Story-002
  - ba/Story-003
audit_ref: _audit/tech/COMP-001.jsonl#0000000000000000000000000000000000000000000000000000000000000000
extensions:
  tech:
    version: 1.0.0
    comp-ready-score: 0
---

# COMP-001: TodoStore và giao diện danh sách việc

## 1. Tổng quan

Ứng dụng gồm hai phần trong cùng trang: lớp lưu trữ `TodoStore` (đọc, ghi `localStorage`) và lớp giao diện (form thêm, danh sách, bộ lọc). Giao diện chỉ gọi `TodoStore`, không đụng trực tiếp `localStorage`, để sau này thay bằng máy chủ (ADR-001, Rollback).

- **Bounded context**: Quản lý việc cần làm
- **Module path**: `index.html`, `app.js`, `style.css` ở thư mục gốc dự án
- **Deployment unit**: tệp tĩnh, mở bằng trình duyệt

## 2. Reference

- ADR: [ADR-001](../../02-decisions/adr-001-html-thuan-localstorage.md)

## 3. Mô hình dữ liệu

Khóa `localStorage`: `todo.items.v1`, giá trị là mảng JSON.

| Trường | Kiểu | Bắt buộc | Quy tắc |
|--------|------|----------|---------|
| `id` | chuỗi | Có | Duy nhất, sinh khi thêm |
| `title` | chuỗi | Có | 1-100 ký tự (Story-001, AC4, AC5) |
| `due` | chuỗi `YYYY-MM-DD` hoặc `null` | Không | `null` nghĩa là không hạn (Story-001, AC2) |
| `priority` | `high` / `medium` / `low` | Có | Mặc định `medium` (Story-001, AC3) |
| `done` | boolean | Có | Mặc định `false` |

Quy tắc quá hạn: `done = false` và `due` trước ngày hiện tại của máy (Story-003, AC2).

## 4. Giao diện của TodoStore

| Hàm | Mục đích | Story |
|-----|----------|-------|
| `load()` | Đọc danh sách; nếu lỗi hoặc trống trả về `[]` | Story-003 (AC3, AC5) |
| `add(title, due, priority)` | Kiểm tra tên, thêm việc, lưu | Story-001 |
| `toggle(id)` | Đổi trạng thái hoàn thành | Story-002 (AC1, AC2) |
| `remove(id)` | Xóa một việc | Story-002 (AC3) |
| `isOverdue(item)` | Tính quá hạn | Story-003 (AC2) |

## 5. Giao diện người dùng

- Form: tên việc, hạn (ô ngày), ưu tiên (3 mức), nút Thêm; thông báo lỗi dưới form.
- Danh sách: ô tick, tên, hạn, ưu tiên, nút Xóa; việc đã xong gạch ngang; việc quá hạn tô đỏ.
- Bộ lọc: Tất cả, Chưa xong, Đã xong.
- Bố cục co giãn cho điện thoại (NFR-002).
