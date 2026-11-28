---
schema: ecosystem-meta-v1
plugin: ba
type: feature
id: FEA-001
title: "Quản lý danh sách việc"
phase: phase-3
status: draft
extensions:
  ba:
    version: 1.0.0
    story-ready-score: 0
    priority: must
trace:
  upstream:
  - ba/EP-001
audit_ref: _audit/ba/FEA-001.jsonl#0000000000000000000000000000000000000000000000000000000000000000
---

# FEA-001: Quản lý danh sách việc

## 1. Description
Capability Feature (không trace Use Case): cho một người ghi việc cần làm kèm hạn và ưu tiên, đánh dấu hoàn thành, lọc theo trạng thái. Dữ liệu lưu trên trình duyệt.

## 2. User Stories

| Story | Tên Story | Priority (MoSCoW) | Mô tả ngắn |
|-------|-----------|--------------------|-------------|
| Story-001 | Thêm việc có hạn và ưu tiên | must | Nhập tên việc, hạn, ưu tiên rồi thêm vào danh sách |
| Story-002 | Hoàn thành và xóa việc | must | Đánh dấu xong hoặc xóa một việc |
| Story-003 | Xem và lọc danh sách | should | Lọc theo trạng thái, tô màu việc quá hạn, giữ dữ liệu sau khi tải lại |

## 3. In Scope
- Thêm, đánh dấu hoàn thành, xóa, lọc, lưu `localStorage`.

## 4. Out of Scope
- Sửa nội dung việc đã thêm, đăng nhập, đồng bộ nhiều máy, nhắc việc.

## 5. Traceability
Epic: [EP-001](../../../epic-001.md)

## 6. Business Rules
- Tên việc bắt buộc, tối đa 100 ký tự.
- Ưu tiên gồm 3 mức: cao, vừa, thấp; mặc định là vừa.
- Hạn là ngày, có thể bỏ trống. Việc chưa xong có hạn trước hôm nay là quá hạn.

## 7. Non-Functional Requirements

| NFR | Category | Target | Notes |
|-----|----------|--------|-------|
| NFR-001 | Performance | Thêm việc phản hồi dưới 1 giây | 100 việc |
| NFR-002 | Usability | Dùng được trên màn hình điện thoại | Bố cục co giãn |

## 8. Dependencies
- **Technical Dependencies**: trình duyệt có `localStorage`.
- **Business Dependencies**: không.
- **External Dependencies**: không.

## 9. Risks

| Risk | Severity | Mitigation |
|------|----------|------------|
| Xóa dữ liệu trình duyệt mất việc | Low | Ghi chú trong ứng dụng |

## 10. Personas Served

| Persona | Primary need | Volume estimate |
|---------|--------------|------------------|
| Chủ dự án (người dùng duy nhất) | Biết việc nào gấp | Dưới 100 việc |

## 11. Notes
- Dự án thực hành 30 phút.
