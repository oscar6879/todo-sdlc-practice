---
schema: ecosystem-meta-v1
plugin: ba
type: user-story
id: Story-001
title: "Thêm việc có hạn và ưu tiên"
phase: phase-3
status: draft
extensions:
  ba:
    priority: must
    dev-ready-score: 0
trace:
  upstream:
  - ba/EP-001
  - ba/FEA-001
audit_ref: _audit/ba/Story-001.jsonl#0000000000000000000000000000000000000000000000000000000000000000
---

# User Story: Thêm việc có hạn và ưu tiên

## 1. Description
Là người dùng, tôi muốn thêm một việc kèm hạn và mức ưu tiên, để biết việc nào cần làm trước.

## 2. Acceptance Criteria

### 2.1 Happy Path

**AC1 - Thêm việc đầy đủ thông tin**
- GIVEN tôi đang ở màn hình danh sách việc
- WHEN tôi nhập tên "Nộp báo cáo", chọn hạn 2026-12-01, ưu tiên cao rồi bấm Thêm
- THEN việc xuất hiện trong danh sách với đúng tên, hạn và ưu tiên, ô nhập được xóa trống

### 2.2 Alternative Paths

**AC2 - Thêm việc không có hạn**
- GIVEN tôi nhập tên việc và để trống hạn
- WHEN tôi bấm Thêm
- THEN việc được thêm, cột hạn hiển thị "Không hạn"

**AC3 - Ưu tiên mặc định**
- GIVEN tôi nhập tên việc và không chọn ưu tiên
- WHEN tôi bấm Thêm
- THEN việc có ưu tiên "vừa"

### 2.3 Error Cases

**AC4 - Tên việc trống**
- GIVEN ô tên việc đang trống
- WHEN tôi bấm Thêm
- THEN không thêm việc nào và hiện thông báo "Vui lòng nhập tên việc"

**AC5 - Tên việc quá dài**
- GIVEN tôi nhập tên dài hơn 100 ký tự
- WHEN tôi bấm Thêm
- THEN không thêm việc và hiện thông báo "Tên việc tối đa 100 ký tự"

## 3. Business Rules
- Tên bắt buộc, tối đa 100 ký tự; ưu tiên cao, vừa hoặc thấp; hạn là ngày, có thể trống.

<!-- assumptions-log -->
## Assumptions log
- Không cần chống trùng tên việc.

## 4. Traceability
**Feature**: [Quản lý danh sách việc](../feature-001-quan-ly-viec.md)

## Người quyết định
- Chủ dự án - chưa duyệt

## 5. Out of Scope
- Sửa nội dung việc sau khi thêm.
