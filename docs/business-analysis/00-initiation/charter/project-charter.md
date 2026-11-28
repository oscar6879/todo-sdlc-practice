---
schema: ecosystem-meta-v1
plugin: ba
type: project-charter
id: CHR-01
title: Việc cần làm có hạn và ưu tiên
phase: phase-0
status: draft
extensions:
  ba:
    version: 1.0.0
trace: {}
audit_ref: _audit/ba/CHR-01.jsonl#0000000000000000000000000000000000000000000000000000000000000000
---

# CHR-01 - Việc cần làm có hạn và ưu tiên

> Tham chiếu: PROJECT_CHARTER_RULES.md
> Dự án thực hành SDLC trong 30 phút. Charter rút gọn; các mục không áp dụng ghi rõ lý do.

## 1. Project Identity

- **Project Name**: Việc cần làm có hạn và ưu tiên
- **Project Code**: TODO
- **Sponsor**: Chủ dự án (người thực hành)
- **Project Manager**: Chủ dự án
- **BA Lead**: Claude (hỗ trợ)
- **Charter Date**: 2026-11-28
- **Authorization**: Không áp dụng (dự án cá nhân)

## 2. Vision & Mission

- **Vision**: Một công cụ nhỏ giúp một người nhìn thấy ngay việc nào cần làm trước.
- **Mission**: Ứng dụng web một trang để ghi việc, đặt hạn và mức ưu tiên, đánh dấu hoàn thành.

## 3. Business Need / Problem Statement

### Vấn đề hiện tại
- Việc cần làm ghi rải rác (giấy nhớ, tin nhắn), dễ quên hạn và không biết việc nào gấp.

### Cost of inaction
- Quên việc quan trọng, trễ hạn.

## 4. Project Objectives

1. Thêm một việc kèm hạn và ưu tiên trong dưới 10 giây.
2. Thấy ngay các việc quá hạn và việc ưu tiên cao trên màn hình chính.
3. Dữ liệu còn nguyên sau khi tải lại trang.

## 5. Success Criteria

### KPIs định lượng

| KPI | Target | Cách đo | Nguồn dữ liệu |
|-----|--------|---------|---------------|
| Thời gian thêm một việc | < 10 giây | Bấm giờ thử 5 lần | Kiểm thử thủ công |
| Số việc hiển thị đúng sau tải lại trang | 100% | Thêm 10 việc, tải lại, đếm | Kiểm thử thủ công |

### Acceptance criteria

- Cả 3 Story đạt toàn bộ tiêu chí chấp nhận.

## 6. High-level Scope

### In Scope

- Thêm, sửa, xóa việc; đặt hạn và ưu tiên; đánh dấu hoàn thành; lọc theo trạng thái.
- Lưu dữ liệu trên trình duyệt (`localStorage`).

### Out of Scope

- Đăng nhập, nhiều người dùng, đồng bộ giữa các máy.
- Nhắc việc qua thông báo, ứng dụng di động riêng.

<!-- design-rationale -->
## Design rationale

### Phương án A: Web một trang, lưu trên trình duyệt (được chọn)

- Ưu điểm: làm nhanh, không cần máy chủ.
- Nhược điểm: dữ liệu chỉ nằm trên một trình duyệt.

### Phương án B: Web có máy chủ và cơ sở dữ liệu

- Ưu điểm: đồng bộ nhiều máy.
- Nhược điểm: vượt thời gian 30 phút.
- Lý do loại: ngoài phạm vi bài thực hành.

## 7. Key Deliverables

- Ứng dụng `index.html` chạy được; bộ tài liệu BA, Tech, Dev truy vết được.

## 8. High-level Timeline

| Milestone | Target Date | Notes |
|-----------|-------------|-------|
| Project kick-off | 2026-11-28 | Bắt đầu |
| Go-live | 2026-11-28 | Trong 30 phút |

## 9. Budget Envelope

- **Total**: 0 (không chi phí)
- **CapEx**: không
- **OpEx**: không
- **Contingency**: không áp dụng

## 10. Stakeholders (high-level)

- **Sponsor**: Chủ dự án, đồng thời là người dùng duy nhất.

## 11. High-level Constraints & Assumptions

### Constraints

- **Timeline**: 30 phút.
- **Technology**: HTML, CSS, JavaScript thuần, không thư viện ngoài.

### Assumptions

- Người dùng dùng trình duyệt hiện đại có `localStorage`.

## 12. High-level Risks

| Top Risks | Severity | Mitigation Approach |
|-----------|----------|---------------------|
| Xóa dữ liệu trình duyệt làm mất việc | Low | Chấp nhận, ghi rõ trong ghi chú |

## 13. Approval

| Role | Name | Signature | Date |
|------|------|-----------|------|
| Sponsor | | | |

**Charter status**: draft
