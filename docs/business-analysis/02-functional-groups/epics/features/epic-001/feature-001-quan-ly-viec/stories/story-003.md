---
schema: ecosystem-meta-v1
plugin: ba
type: user-story
id: Story-003
title: "Xem và lọc danh sách"
phase: phase-3
status: draft
extensions:
  ba:
    priority: should
    dev-ready-score: 0
trace:
  upstream:
  - ba/EP-001
  - ba/FEA-001
audit_ref: _audit/ba/Story-003.jsonl#0000000000000000000000000000000000000000000000000000000000000000
---

# User Story: Xem và lọc danh sách

## 1. Description
Là người dùng, tôi muốn lọc danh sách theo trạng thái, thấy rõ việc quá hạn và giữ nguyên dữ liệu khi tải lại trang, để luôn biết việc nào cần làm.

## 2. Acceptance Criteria

### 2.1 Happy Path

**AC1 - Lọc theo trạng thái**
- GIVEN danh sách có cả việc đã xong và chưa xong
- WHEN tôi chọn bộ lọc "Chưa xong"
- THEN chỉ các việc chưa xong được hiển thị

### 2.2 Alternative Paths

**AC2 - Việc quá hạn được tô màu**
- GIVEN một việc chưa xong có hạn trước hôm nay
- WHEN danh sách hiển thị
- THEN việc đó được tô màu đỏ và ghi "Quá hạn"

**AC3 - Dữ liệu còn sau khi tải lại**
- GIVEN tôi đã thêm 3 việc
- WHEN tôi tải lại trang
- THEN cả 3 việc vẫn còn đúng thông tin và trạng thái

### 2.3 Error Cases

**AC4 - Danh sách trống**
- GIVEN chưa có việc nào, hoặc bộ lọc không có kết quả
- WHEN danh sách hiển thị
- THEN hiện thông báo "Chưa có việc nào"

**AC5 - Dữ liệu lưu bị hỏng**
- GIVEN dữ liệu lưu trong trình duyệt không đọc được
- WHEN trang được mở
- THEN ứng dụng bắt đầu với danh sách trống và không bị lỗi

## 3. Business Rules
- Bộ lọc gồm Tất cả, Chưa xong, Đã xong. Việc đã xong không bị tính là quá hạn.

<!-- assumptions-log -->
## Assumptions log
- Hôm nay tính theo giờ của máy người dùng.

## 4. Traceability
**Feature**: [Quản lý danh sách việc](../feature-001-quan-ly-viec.md)

## Người quyết định
- Chủ dự án - chưa duyệt

## 5. Out of Scope
- Sắp xếp, tìm kiếm theo từ khóa.
