---
schema: ecosystem-meta-v1
plugin: tech
type: adr
id: ADR-001
title: Dùng HTML/JS thuần và localStorage cho ứng dụng Todo
status: review
phase: T2
trace:
  upstream:
  - ba/EP-001
  - ba/FEA-001
  - ba/Story-001
  - ba/Story-002
  - ba/Story-003
audit_ref: _audit/tech/ADR-001.jsonl#0000000000000000000000000000000000000000000000000000000000000000
extensions:
  tech:
    version: 1.0.0
    adr-ready-score: 0
---

# ADR-001: Dùng HTML/JS thuần và localStorage cho ứng dụng Todo

## Ngày

2026-11-28

## Người quyết định

- Chủ dự án (Sponsor, người dùng duy nhất)

## Architecture Drivers

- Thời gian làm tối đa 30 phút (Charter CHR-01, mục 11).
- Một người dùng, dưới 100 việc, không cần đồng bộ nhiều máy (Charter, phạm vi).
- NFR-001: thêm việc phản hồi dưới 1 giây; NFR-002: dùng được trên điện thoại (Feature FEA-001).

## Bối cảnh

Ứng dụng chỉ có một người dùng và một màn hình. Dữ liệu là danh sách việc nhỏ. Charter đã loại đăng nhập, đồng bộ nhiều máy và nhắc việc. Cần chọn công nghệ giao diện và nơi lưu dữ liệu.

Ràng buộc: làm xong trong 30 phút, không có máy chủ để vận hành, mở trực tiếp file bằng trình duyệt.

<!-- alternatives-section -->
## Các Phương Án Xem Xét

### Phương án A: HTML, CSS, JavaScript thuần, lưu bằng `localStorage`

- **Ưu điểm**:
  - Một file `index.html`, không cần cài đặt hay build.
  - Không có máy chủ nên không có chi phí vận hành.
- **Nhược điểm**:
  - Dữ liệu chỉ nằm trên một trình duyệt, không đồng bộ giữa các máy.
  - Xóa dữ liệu trình duyệt thì mất việc.

### Phương án B: Framework (React hoặc Vue) và `localStorage`

- **Ưu điểm**:
  - Dễ mở rộng giao diện khi tính năng nhiều.
- **Nhược điểm**:
  - Cần công cụ build và cài thư viện, vượt thời gian 30 phút cho ứng dụng nhỏ.

### Phương án C: Máy chủ (API) và cơ sở dữ liệu

- **Ưu điểm**:
  - Đồng bộ nhiều máy, dữ liệu bền vững.
- **Nhược điểm**:
  - Thêm máy chủ, cơ sở dữ liệu và triển khai; ngoài phạm vi Charter.

<!-- decision-matrix-section -->
## Decision Matrix

| Tiêu chí (trọng số) | Phương án A | Phương án B | Phương án C |
|---|---|---|---|
| Tốc độ làm (x3) | 5 | 3 | 1 |
| Chi phí vận hành (x2) | 5 | 5 | 2 |
| Khả năng mở rộng (x1) | 2 | 4 | 5 |
| **Tổng có trọng số** | 27 | 23 | 14 |

## Quyết Định

Sử dụng **Phương án A: HTML, CSS, JavaScript thuần, lưu bằng `localStorage`**. Đáp ứng đủ phạm vi Charter trong 30 phút và không cần hạ tầng.

## Hệ Quả

### Tích cực

- Chạy bằng cách mở file, không cài đặt.
- Phản hồi tức thì vì không có mạng.
- Mã nguồn nhỏ, dễ kiểm thử thủ công.

### Tiêu cực

- Dữ liệu gắn với một trình duyệt trên một máy.
- Không có sao lưu tự động.

### Rủi ro

- Người dùng xóa dữ liệu trình duyệt làm mất việc - **Mitigation**: ghi chú trong ứng dụng; có thể thêm xuất/nhập JSON ở phiên bản sau.
- Dữ liệu lưu bị hỏng - **Mitigation**: khi đọc lỗi thì bắt đầu với danh sách trống (Story-003, AC5).

## Rollback Strategy

Không có dữ liệu nhạy cảm hay hạ tầng. Nếu cần đảo quyết định, chuyển sang Phương án C bằng cách thay lớp lưu trữ `TodoStore` (COMP-001), giữ nguyên giao diện.

## Testability Impact

- **Fitness function**: thêm 10 việc, tải lại trang, cả 10 việc còn nguyên (Story-003, AC3).
- **CI gate command**: `node --check app.js` (kiểm tra cú pháp); kiểm thử chức năng làm thủ công theo tiêu chí chấp nhận.

## Review Trigger

Xem lại quyết định này khi: có nhu cầu dùng trên từ 2 thiết bị trở lên, hoặc số việc vượt 1.000.

## Hành Động Tiếp Theo

- [ ] Thiết kế component lưu trữ `TodoStore` (COMP-001).
- [ ] Tạo Task phát triển (giai đoạn Dev).

## Liên Quan

**BA upstream**:
- Story-001, Story-002, Story-003 trong `docs/business-analysis/02-functional-groups/epics/features/epic-001/feature-001-quan-ly-viec/stories/`
