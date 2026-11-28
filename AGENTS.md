# TodoApp

<!-- BEGIN:sdlc-guide (auto - do not edit; managed by `sdlc init`) -->
## sdlc project

Dự án này được quản trị bởi **sdlc** (governance-first SDLC: BA/Tech/Dev plugin, RTM, audit hash-chain, promote gate). Kiến thức SDLC chung thường SAI cho hệ này (bịa `P0-P3`, `ISSUE-NNN`, flag CLI không tồn tại). Đừng đoán tên để truyền vào lệnh - **khám phá tên chính xác trước, rồi mới drill vào**.

**Bước 1 - liệt kê tên thật trước (đừng đoán token):**
- `sdlc guide show` (không tham số) - liệt kê MỌI artifact type bound (vd `issue-log`, `change-request`, `task`, `adr`). Đừng đoán `issue`/`ba-issue`.
- `sdlc guide capabilities` - liệt kê MỌI lệnh plugin đã cài (tên + mục đích).

**Bước 2 - drill vào tên chính xác vừa thấy:**
- Quy trình / lifecycle / bước kế: `sdlc guide show <type>` (state machine), `sdlc guide workflow`, hoặc `sdlc guide next <id>`.
- Field / severity / status enum của một type: đọc `rules/artifact_schema.yml` + `*_RULES.md` của plugin. Đừng chế vocabulary.

**Quy ước riêng của workspace (đọc TRƯỚC khi tạo/sửa artifact):** nếu workspace có thư mục `_conventions/` (thường ở `docs/<lĩnh vực>/_conventions/`), **liệt kê nó** rồi đọc file liên quan tới việc đang làm. Đây là luật của dự án - khi trái nhau, nó **thắng** cả kiến thức chung lẫn mặc định của plugin. Liệt kê thư mục chứ đừng tin vào danh sách kê sẵn: quy ước mới thêm có hiệu lực ngay.

**KHÔNG** chạy tên lệnh plugin trong bash (vd `ba-issue --help` là vô nghĩa) - chúng là **Claude Code slash-command** (gõ `/ba-issue` trong prompt), không phải shell executable, không phải `sdlc ba <name> --flags`. Nếu `sdlc guide show <x>` báo "No binding for '<x>'" thì token sai: chạy bare `sdlc guide show` lấy tên đúng, đừng thử biến thể đoán khác. Mọi lệnh/flag/ID/status/field nêu ra phải tra được từ output đã chạy trong phiên này.

**Tài liệu tham chiếu sdlc** (đọc khi user hỏi "sdlc là gì / làm X thế nào", đừng trả lời bằng kiến thức chung): nếu cài qua bundle thì có sẵn tại `~/.sdlc-ecosystem/docs/` + `~/.sdlc-ecosystem/proposals/` (Read trực tiếp). Điểm vào: `docs/explanation/overview-features.md` (sdlc là gì), `docs/reference/operating-playbook.md` (state -> lệnh kế), `docs/reference/cli-spec.md` (CLI), `docs/reference/adr-index.md` + `proposals/ADR-*.md` (quyết định thiết kế). Không tìm thấy thư mục đó -> dùng `sdlc ask "<câu hỏi>"` (grounded meta-help).
<!-- END:sdlc-guide -->
