# Hướng dẫn cài đặt & dùng `local-mcp-server` với Gemini Web và Antigravity

> **Mục tiêu:** Cho phép **Gemini Web (`gemini.google.com`)** đọc/tìm kiếm codebase và tạo file `SPEC/*.md` trực tiếp trên máy tính Windows của bạn thông qua **MCP**, sau đó giao file `.md` đó cho **Antigravity** thực thi nhằm tiết kiệm quota hỏi đáp trên Antigravity và giữ task rõ ràng, chính xác.

---

## 1. Tổng quan quy trình

```mermaid
flowchart LR
    A["Gemini Web (MCP Client)"] -->|"HTTPS + ?key="| B["Cloudflare Tunnel"]
    B -->|"outbound -> 127.0.0.1:8123"| C["local-mcp-server (Windows)"]
    C -->|"Đọc codebase + ghi SPEC/*.md"| D["Thư mục dự án"]
    D -->|"Đọc SPEC/*.md & thực thi"| E["Antigravity (Helium / Neon / Orchestrator)"]
    E -->|"Ghi SPEC/*-report.md"| D
    D -.->|"Tùy chọn: Review báo cáo"| A
```

- **Vai trò của `local-mcp-main.zip`**: Chứa mã nguồn **`local-mcp-server` v1.0.0** (Node.js/TypeScript), cung cấp **34 tool trong 11 nhóm** (đọc/ghi/patch file, tìm kiếm glob/grep, cây thư mục, copy/move/delete, nén/giải nén zip/tar.gz, diff/checksum, `run_command`, `screenshot`, thông tin hệ thống).
- **2 chế độ kết nối**:
  - **Streamable HTTP (`/mcp`)**: Dùng cho nền tảng web (`gemini.google.com`, ChatGPT, Claude.ai, Perplexity web) thông qua HTTPS tunnel.
  - **stdio**: Dùng cho app desktop/CLI trên cùng máy (Antigravity, Cursor, VS Code, Claude Desktop/Code, Gemini CLI) — **không mở cổng mạng, không cần tunnel hay API key**.

> [!CAUTION]
> **Lưu ý bảo mật quan trọng:** Trong mã nguồn `src/tools/shell.ts`, tool `run_command` chạy lệnh shell tùy ý với quyền user Windows của bạn và mặc định `cwd` là thư mục home — tức là **`MCP_ALLOWED_ROOTS` và `MCP_DENY_PATHS` chỉ giới hạn các tool file/search/archive, KHÔNG giới hạn được lệnh shell**.
> Nếu chỉ dùng Gemini Web để đọc code và viết file `SPEC.md`, hãy **tắt cả shell và screenshot** (`MCP_ENABLE_SHELL=false`, `MCP_ENABLE_SCREENSHOT=false`).

---

## 2. Điều kiện & hiện trạng máy

### Yêu cầu hệ thống
- **Node.js `>= 20.12`** (kèm `npm`) — *đã có trên máy: `v22.18.0` / npm `10.9.3` ✅*.
- **`winget`** — *đã có sẵn ✅*.
- **`cloudflared`** (để mở HTTPS tunnel cho Gemini Web) — *chưa cài, sẽ cài ở Bước 4*.

### Điều kiện trên Gemini Web (`gemini.google.com`)
Theo tài liệu Google và hướng dẫn đi kèm gói:
1. Dùng **tài khoản Google cá nhân** (không phải tài khoản Workspace công ty/trường học).
2. **Bật Keep Activity** (lịch sử hoạt động) — nếu tắt, custom app sẽ âm thầm không hoạt động.
3. Thiết lập trên **trình duyệt máy tính** tại `gemini.google.com` → **Settings → Connected Apps → Custom apps**.
4. Tính năng Custom apps có thể bị giới hạn theo vùng/độ tuổi/đợt rollout. **Hãy kiểm tra mục này trên tài khoản của bạn trước khi cài.**

---

## 3. Cài đặt `local-mcp-server` trên Windows

### Bước 1: Giải nén vào một thư mục cố định
Không chạy trực tiếp từ thư mục tạm. Giải nén `local-mcp-main.zip` vào ví dụ:

```text
D:\tools\local-mcp-main
```

> [!WARNING]
> Package này **chưa được publish lên npm**. Tuyệt đối **không** chạy `npx -y local-mcp-server` vì sẽ tải nhầm package khác nếu có người đăng ký tên đó trên npm.

### Bước 2: Chạy setup wizard
Mở **PowerShell** tại `D:\tools\local-mcp-main` (hoặc nhấp đúp `setup.cmd`):

```powershell
cd D:\tools\local-mcp-main
.\setup.cmd
```

Wizard (`scripts/setup.mjs`) sẽ tự kiểm tra Node.js, chạy `npm install`, build `dist/index.js`, rồi hỏi lần lượt:

| Câu hỏi trong wizard | Khuyến nghị chọn |
|---|---|
| `Allowed folders:` | Nhập **hẹp đúng thư mục dự án** (ví dụ: `D:\GIT\chưa làm\Tiktok`), nhiều thư mục cách nhau bằng dấu phẩy `,`. **Không** để mặc định toàn bộ thư mục home |
| `Denied paths:` | Giữ nguyên danh sách mặc định (đã gồm `.ssh`, credentials, browser data và chính file `.env` của server) |
| `MCP_URL_API_KEY:` | Chọn `Auto-generate a strong random key` |
| `Port:` | Giữ mặc định `8123` (server tự khóa lắng nghe ở `127.0.0.1`) |
| `Allow the AI to run shell commands (run_command)?` | Chọn **`n`** *(tắt để đảm bảo an toàn khi mở ra web)* |
| `Allow the AI to take screenshots?` | Chọn **`n`** *(không cần cho quy trình đọc code / viết SPEC)* |
| `How do you want to run it?` | Chọn `In the background` (chạy nền, dùng `npm stop` để tắt) |

Khi hoàn tất, wizard sẽ in ra:
- `Bearer key (MCP_API_KEY)`: dùng cho client hỗ trợ header `Authorization: Bearer`.
- `URL key (MCP_URL_API_KEY)`: dùng cho Gemini Web (`?key=...`).

Để xem lại key sau này:

```powershell
Select-String '^MCP_(URL_)?API_KEY=' .env
```

*(Nếu muốn đổi cấu hình về sau, sửa trực tiếp file `.env` rồi chạy `npm run restart:bg`, hoặc chạy lại `.\setup.cmd` — file `.env` cũ sẽ tự được backup.)*

### Bước 3: Kiểm tra server chạy local

```powershell
curl.exe http://localhost:8123/health
```

Kết quả mong đợi: JSON chứa `"status":"ok"`.

---

## 4. Mở HTTPS tunnel cho Gemini Web

Gemini Web chạy trên cloud nên không truy cập được `http://localhost:8123`. Bạn cần mở **HTTPS tunnel** để server vẫn chỉ nghe trên `127.0.0.1`.

### Cách 1 (Nhanh nhất để dùng thử): Cloudflare Quick Tunnel
1. Cài `cloudflared`:
   ```powershell
   winget install --id Cloudflare.cloudflared
   ```
   *(Đóng và mở lại cửa sổ PowerShell mới để nhận lệnh `cloudflared`.)*
2. Chạy tunnel:
   ```powershell
   cloudflared tunnel --url http://localhost:8123
   ```
3. Lấy URL dạng `https://random-words-here.trycloudflare.com` được in ra trên màn hình.
4. Ghép thành **Endpoint MCP đầy đủ**:
   ```text
   https://random-words-here.trycloudflare.com/mcp?key=<MCP_URL_API_KEY>
   ```

> [!NOTE]
> - Giữ cửa sổ PowerShell chạy `cloudflared` **mở** suốt thời gian dùng. Nhấn `Ctrl+C` để tắt.
> - **URL Quick Tunnel đổi mới mỗi lần bật lại** → phải cập nhật lại trong Gemini Web.
> - Quick Tunnel **không hỗ trợ SSE**: luôn dùng đường dẫn `/mcp`, **không** dùng `/sse`.

### Cách 2 (Dùng hằng ngày, URL cố định)
Xem chi tiết trong `docs/EXPOSE-VI.md` của gói:
- **Cloudflare Named Tunnel**: miễn phí, cần 1 domain quản lý DNS trên Cloudflare → URL cố định `https://mcp.domain-cua-ban.com/mcp?key=...`.
- **ngrok**: miễn phí, có 1 domain tĩnh miễn phí (không cần mua domain). Lưu ý nếu gói miễn phí trả trang cảnh báo HTML chặn AI client thì chuyển sang Cloudflare.
- **Tailscale Funnel**: nếu đã dùng Tailscale (`tailscale funnel --bg 8123`).

### Kiểm tra URL public hoạt động đúng
Thay `<PUBLIC_HOST>` và `<MCP_URL_API_KEY>`:

```powershell
# 1. Health check -> mong đợi {"status":"ok",...}
curl.exe -s "https://<PUBLIC_HOST>/health"

# 2. Gọi /mcp không kèm key -> mong đợi HTTP 401 (đã bật xác thực tốt)
curl.exe -s -o NUL -w "%{http_code}`n" -X POST "https://<PUBLIC_HOST>/mcp"

# 3. MCP initialize kèm URL key -> mong đợi phản hồi có "serverInfo"
curl.exe -s -X POST "https://<PUBLIC_HOST>/mcp?key=<MCP_URL_API_KEY>" `
  -H "Content-Type: application/json" `
  -H "Accept: application/json, text/event-stream" `
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-03-26","capabilities":{},"clientInfo":{"name":"curl","version":"1"}}}'
```

---

## 5. Kết nối vào `gemini.google.com`

1. Mở https://gemini.google.com trên trình duyệt máy tính.
2. Vào **Settings** (Cài đặt) → **Connected Apps** *(nếu không thấy, vào **Personal Intelligence** trước)*.
3. Ở mục **Custom apps**, nhấn **Add a custom app**.
4. Điền thông tin:
   - **Name**: `Local files` *(hoặc tên dễ nhớ)*
   - **MCP server URL**: `https://<PUBLIC_HOST>/mcp?key=<MCP_URL_API_KEY>`
   - **Authentication / OAuth**: chọn **None / không xác thực** (vì key đã nằm sẵn trong `?key=`).
5. Lưu lại.
6. Mở khung chat Gemini, gõ `@Local files` và test:
   ```text
   @Local files liệt kê các file trong thư mục gốc và tóm tắt cấu trúc dự án hiện tại.
   ```
   *(Với các thao tác ghi/xóa file, Gemini sẽ hỏi bạn xác nhận trước khi chạy.)*

> [!IMPORTANT]
> Giá trị `?key=` nằm ngay trong URL (có thể lưu lại trong cài đặt web AI, log của nhà cung cấp tunnel hoặc lịch sử trình duyệt). **Coi toàn bộ URL này như mật khẩu**, không chụp màn hình gửi người khác.

---

## 6. Quy trình làm việc chuẩn: Gemini Web (SPEC) → Antigravity → Review

Với dự án hiện tại (`D:\GIT\chưa làm\Tiktok`), bạn đang có sẵn 4 file đặc tả (`CHUCNANG.md`, `FLOW.md`, `UC.md`, `UI.md`), rất phù hợp với quy trình 3 bước sau:

### Bước A — Gemini Web đọc dự án & viết `SPEC/<ten-task>.md`
*(Mẫu prompt copy-paste)*

```text
@Local files Hãy đọc các file đặc tả trong thư mục gốc (CHUCNANG.md, FLOW.md, UC.md, UI.md) và cấu trúc code hiện tại.

Nhiệm vụ: Lên kế hoạch chi tiết và tạo file `SPEC/<ten-task>.md` cho tính năng: <MÔ TẢ NGẮN>.

Yêu cầu nội dung file SPEC:
1. Mục tiêu và phạm vi (làm gì / KHÔNG làm gì).
2. Danh sách file cần tạo mới hoặc sửa đổi, kèm mô tả thay đổi cụ thể.
3. Ràng buộc kỹ thuật, luồng dữ liệu, xử lý lỗi và các edge case.
4. Tiêu chí hoàn thành (Acceptance Criteria) và lệnh kiểm thử/verify cần chạy.
5. Đề xuất cấu hình Antigravity để thực thi task này (ví dụ: task nhỏ/rõ ràng dùng Helium; task phức tạp nhiều module hoặc kiến trúc dùng Neon / Orchestrator) và lý do.
6. Soạn sẵn câu lệnh prompt ngắn gọn để mình copy dán sang Antigravity.
```

### Bước B — Antigravity thực thi theo file SPEC
Mở Antigravity, chọn model theo gợi ý trong `SPEC/<ten-task>.md`, rồi gửi 1 prompt ngắn:

```text
Đọc `SPEC/<ten-task>.md` và thực hiện đúng theo phạm vi trong spec.
Chạy kiểm thử/verify theo spec và ghi báo cáo kết quả (file đã đổi, lệnh đã chạy, pass/fail, việc còn tồn đọng nếu có) vào `SPEC/<ten-task>-report.md`.
```

### Bước C — (Tùy chọn) Gemini Web review lại báo cáo
```text
@Local files Hãy đọc `SPEC/<ten-task>.md` và `SPEC/<ten-task>-report.md` (cùng các file vừa sửa nếu cần).
Kiểm tra xem Antigravity đã làm đủ Acceptance Criteria chưa, có bỏ sót edge case hoặc lệch yêu cầu nào không. Nếu cần sửa, ghi danh sách chỉnh sửa ngắn gọn vào `SPEC/<ten-task>-fix.md`.
```

> **Ghi chú thực tế:** Nếu không muốn mở tunnel ra ngoài hoặc tài khoản Gemini Web chưa có mục **Custom apps**, ngay trong Antigravity bạn cũng có thể dùng `/plan` hoặc chế độ **Orchestrator** (tự ghép model lập kế hoạch với model thực thi nhanh) mà không cần cài thêm `local-mcp-server`.

---

## 7. (Tùy chọn) Kết nối local bằng `stdio` vào Antigravity / IDE

Nếu muốn gắn `local-mcp-server` trực tiếp cho các app trên máy (không cần tunnel, không cần key):
- **Antigravity CLI / IDE**: global `~/.gemini/config/mcp_config.json` hoặc workspace `.agents/mcp_config.json` *(lưu ý Antigravity dùng key `serverUrl` cho HTTP, không dùng `url`/`httpUrl`)*:

```json
{
  "mcpServers": {
    "local-fs": {
      "command": "node",
      "args": [
        "D:\\tools\\local-mcp-main\\dist\\index.js",
        "--stdio",
        "D:\\GIT\\chưa làm\\Tiktok"
      ]
    }
  }
}
```

---

## 8. Lệnh quản lý hằng ngày

Chạy bên trong `D:\tools\local-mcp-main`:

| Lệnh | Tác dụng |
|---|---|
| `npm run status` | Kiểm tra server có đang chạy không |
| `npm run logs` | Xem log realtime (mọi request JSON-RPC, tên tool, tham số, thời gian chạy, lỗi) |
| `npm run restart:bg` | Khởi động lại server chạy nền (dùng sau khi sửa `.env`) |
| `npm stop` | Dừng server của dự án này |
| `npm run start:bg` | Bật lại server chạy nền |
| `.\setup.cmd` | Chạy lại wizard để đổi thư mục được phép hoặc đổi API key mới |
| `curl.exe http://localhost:8123/health` | Kiểm tra nhanh server phản hồi |

**Khi không dùng nữa:** nhấn `Ctrl+C` ở cửa sổ `cloudflared` để tắt tunnel, và chạy `npm stop` để dừng server.

---

## 9. Xử lý sự cố thường gặp

| Triệu chứng | Nguyên nhân / Cách xử lý |
|---|---|
| `401 Missing Authorization header or key parameter` | Mất phần `?key=` khi dán vào form web AI → dán lại đủ toàn bộ URL |
| `403 Invalid API key` | Dán nhầm `MCP_API_KEY` (Bearer) thay vì `MCP_URL_API_KEY` → kiểm tra trong `.env` |
| Hôm qua chạy được, hôm nay lỗi | Quick Tunnel đổi URL sau khi restart → cập nhật URL mới trên Gemini hoặc dùng Named Tunnel / ngrok |
| Gemini nhận app nhưng không gọi tool | Kiểm tra **Keep Activity** đã bật và đúng tài khoản Google cá nhân chưa |
| `ACCESS_DENIED` khi đọc/ghi file | Đường dẫn nằm ngoài `MCP_ALLOWED_ROOTS`, trong `MCP_DENY_PATHS`, hoặc là symlink trỏ ra ngoài → sửa `.env` rồi `npm run restart:bg` |
| `run_command` báo `DISABLED` | Bình thường khi bạn đã tắt shell (`MCP_ENABLE_SHELL=false`) |
| `EADDRINUSE` khi bật server | Cổng `8123` đang bận → chạy `npm run status` / `npm stop` hoặc đổi `PORT` trong `.env` |
| `npx -y local-mcp-server` báo 404 | Package chưa có trên npm — luôn chạy từ `dist/index.js` hoặc `npm start` |

---

## 10. Checklist bảo mật trước khi mở tunnel

- [ ] `MCP_HOST=127.0.0.1` (chỉ tunnel mới chạm vào server).
- [ ] `MCP_NO_AUTH=false` (không bao giờ tắt xác thực khi mở ra internet).
- [ ] `MCP_ALLOWED_ROOTS` chỉ chứa đúng thư mục dự án cần làm.
- [ ] `MCP_DENY_PATHS` vẫn giữ `.ssh`, credentials và chính file `.env` của `local-mcp-main`.
- [ ] Đã đặt `MCP_ENABLE_SHELL=false` và `MCP_ENABLE_SCREENSHOT=false` nếu chỉ đọc code & viết `SPEC.md`.
- [ ] Không commit `.env` lên Git và không chia sẻ URL có `?key=`.
- [ ] Tắt `cloudflared` (`Ctrl+C`) và server (`npm stop`) ngay khi làm xong.
- [ ] Đổi key (chạy lại `.\setup.cmd` → *Auto-generate a new key*) nếu nghi ngờ bị lộ URL.
