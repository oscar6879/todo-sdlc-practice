---
schema: ecosystem-meta-v1
plugin: ba
type: user-story
id: Story-002
title: "Hoàn thành và xóa việc"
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
audit_ref: _audit/ba/Story-002.jsonl#0000000000000000000000000000000000000000000000000000000000000000
---

# User Story: Hoàn thành và xóa việc

## 1. Description
Là người dùng, tôi muốn đánh dấu một việc đã xong hoặc xóa nó, để danh sách phản ánh đúng việc còn lại.

## 2. Acceptance Criteria

### 2.1 Happy Path

**AC1 - Đánh dấu hoàn thành**
- GIVEN danh sách có một việc chưa xong
- WHEN tôi tick vào ô hoàn thành của việc đó
- THEN việc được gạch ngang và chuyển sang trạng thái đã xong

### 2.2 Alternative Paths

**AC2 - Bỏ đánh dấu hoàn thành**
- GIVEN một việc đang ở trạng thái đã xong
- WHEN tôi bỏ tick
- THEN việc trở lại trạng thái chưa xong

**AC3 - Xóa việc**
- GIVEN danh sách có một việc
- WHEN tôi bấm Xóa và xác nhận
- THEN việc biến mất khỏi danh sách

### 2.3 Error Cases

**AC4 - Hủy xóa**
- GIVEN tôi bấm Xóa một việc
- WHEN tôi chọn Hủy ở hộp xác nhận
- THEN việc vẫn còn trong danh sách

## 3. Business Rules
- Xóa cần xác nhận; việc đã xong vẫn được xóa.

<!-- assumptions-log -->
## Assumptions log
- Xóa là xóa hẳn, không có thùng rác.

## 4. Traceability
**Feature**: [Quản lý danh sách việc](../feature-001-quan-ly-viec.md)

## Người quyết định
- Chủ dự án - chưa duyệt

## 5. Out of Scope
- Khôi phục việc đã xóa.
