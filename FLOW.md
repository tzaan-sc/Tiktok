# Đặc tả luồng nghiệp vụ - TikTok Clone

Tài liệu này mô tả luồng chính, luồng thay thế và luồng lỗi cho các use case quan trọng
được định nghĩa trong [UC.md](./UC.md). Các API, màn hình và thông báo chỉ là tên logic;
chi tiết UI được đặc tả riêng trong `UI.md`.

## 1. Quy ước chung

### 1.1 Trạng thái dùng trong luồng

- `Anonymous`: chưa đăng nhập.
- `Authenticated`: đã đăng nhập và token còn hiệu lực.
- `Uploading/Processing`: media đang được tải lên hoặc xử lý.
- `Published`: nội dung đã được kiểm duyệt tối thiểu và công khai.
- `Blocked/Private`: nội dung không được hiển thị cho actor hiện tại.

### 1.2 Quy tắc xử lý lỗi chung

1. Client hiển thị trạng thái loading trong lúc gửi request.
2. Lỗi mạng được giữ dữ liệu nhập cục bộ nếu an toàn và cung cấp nút thử lại.
3. Token hết hạn được refresh một lần; nếu thất bại, chuyển về màn hình đăng nhập.
4. Không tăng/giảm counter hoặc hiển thị thành công nếu server chưa xác nhận; có thể
   dùng optimistic UI nhưng phải rollback khi request thất bại.
5. Upload có thể pause/resume hoặc retry từ phần đã hoàn tất nếu storage hỗ trợ multipart.

## 2. FL-01 - Đăng ký và xác minh tài khoản (UC-01, UC-05)

**Actor chính:** Khách chưa đăng nhập  
**Actor phụ:** Dịch vụ email/SMS  
**Tiền điều kiện:** Ứng dụng truy cập được màn hình đăng ký.  
**Hậu điều kiện thành công:** Tài khoản được tạo, xác minh theo chính sách và có phiên đăng nhập.

### Luồng chính

1. Khách chọn **Đăng ký**.
2. Hệ thống hiển thị form email/số điện thoại, mật khẩu, ngày sinh và điều khoản.
3. Khách nhập dữ liệu và chấp nhận điều khoản.
4. Client kiểm tra định dạng, độ dài và độ mạnh mật khẩu.
5. Server kiểm tra thông tin chưa được đăng ký, băm mật khẩu và tạo tài khoản ở trạng thái
   `unverified`.
6. Server gửi mã OTP hoặc link xác minh qua dịch vụ email/SMS.
7. Khách nhập OTP hoặc mở link.
8. Server xác minh mã, chuyển tài khoản sang `verified`, tạo session và trả token.
9. Hệ thống chuyển đến feed hoặc bước onboarding sở thích.

### Luồng thay thế/lỗi

- **A1 - Email/số điện thoại đã tồn tại:** thông báo tài khoản đã tồn tại và gợi ý đăng nhập
  hoặc quên mật khẩu; không tạo bản ghi trùng.
- **A2 - OTP sai/hết hạn:** báo lỗi, cho nhập lại; giới hạn số lần và cho phép gửi lại sau cooldown.
- **A3 - Người dùng chưa đủ tuổi/vi phạm chính sách:** từ chối đăng ký và giải thích lý do.
- **A4 - Dịch vụ email/SMS lỗi:** giữ tài khoản ở `unverified`, cho phép retry gửi mã; không
  đánh dấu xác minh thành công.

## 3. FL-02 - Đăng nhập và quản lý phiên (UC-02, UC-03, UC-06)

**Actor chính:** Khách chưa đăng nhập  
**Actor phụ:** Dịch vụ xác thực xã hội  
**Tiền điều kiện:** Tài khoản tồn tại hoặc actor có tài khoản xã hội hợp lệ.  
**Hậu điều kiện:** Phiên được tạo an toàn trên thiết bị.

### Luồng chính bằng mật khẩu

1. Khách chọn **Đăng nhập** và nhập email/số điện thoại cùng mật khẩu.
2. Client kiểm tra dữ liệu bắt buộc rồi gửi request.
3. Server kiểm tra credential, trạng thái tài khoản và thiết bị.
4. Server cấp access token và refresh token.
5. Client lưu token tại vùng bảo mật, tải hồ sơ và điều hướng đến feed.

### Luồng xã hội

1. Khách chọn Google/Facebook/Apple.
2. Client mở SDK/provider và nhận authorization code.
3. Server đổi code lấy identity, tìm hoặc liên kết tài khoản.
4. Server cấp session như luồng chính.

### Luồng thay thế/lỗi

- Sai credential: thông báo chung, không tiết lộ email có tồn tại hay không; áp dụng rate limit.
- Tài khoản chưa xác minh: cho gửi lại email/OTP trước khi tiếp tục.
- Tài khoản bị khóa: từ chối đăng nhập và hiển thị hướng dẫn khiếu nại.
- Token hết hạn khi đang dùng: refresh một lần; thất bại thì xóa session cục bộ và yêu cầu đăng nhập.
- Đăng nhập xã hội bị hủy: quay lại màn hình đăng nhập, không tạo session.

## 4. FL-03 - Xem feed và phát video (UC-10, UC-11, UC-15, UC-55)

**Actor chính:** Khách hoặc Người dùng  
**Tiền điều kiện:** Có kết nối hoặc dữ liệu cache hợp lệ.  
**Hậu điều kiện:** Video hiện tại được phát, lượt xem được ghi nhận theo chính sách.

### Luồng chính

1. Actor mở **Home**.
2. Client yêu cầu batch video theo tab `For You` hoặc `Following`.
3. Server áp dụng quyền riêng tư, block list, trạng thái publish và thuật toán đề xuất.
4. Client hiển thị skeleton, tải thumbnail/video hiện tại và preload video kế tiếp.
5. Video trong viewport tự phát; video rời viewport tự pause/release.
6. Actor vuốt dọc; client snap đến video kế tiếp và lặp lại bước 4-5.
7. Actor có thể tap để pause/play, bật tắt mute hoặc kéo progress bar.
8. Client gửi event view khi đạt ngưỡng thời gian xem hợp lệ.

### Luồng thay thế/lỗi

- Chưa đăng nhập: dùng feed công khai; các nút tương tác mở yêu cầu đăng nhập.
- Hết dữ liệu: hiển thị empty state và nút refresh.
- Video lỗi/không hỗ trợ định dạng: hiển thị placeholder, nút retry và cho chuyển video.
- Mạng chậm: phát thumbnail/loading; không đánh dấu view nếu chưa đạt ngưỡng.
- Người dùng kéo refresh: hủy request cũ, tải batch mới và giữ vị trí hợp lệ.

## 5. FL-04 - Tương tác video và comment (UC-34 đến UC-38)

**Actor chính:** Người dùng đã đăng nhập  
**Tiền điều kiện:** Video ở trạng thái `Published`, actor có quyền xem.  
**Hậu điều kiện:** Tương tác được lưu và counter/thông báo được đồng bộ.

### Like/unlike

1. Actor tap nút tim hoặc double-tap video.
2. Client hiển thị animation và trạng thái tạm thời.
3. Server kiểm tra session, video và trạng thái like hiện tại.
4. Server tạo/xóa like, cập nhật counter và phát event realtime.
5. Client xác nhận trạng thái; nếu lỗi thì rollback và hiển thị retry.

### Comment/reply

1. Actor mở khu vực comment; client tải trang đầu tiên.
2. Actor nhập comment hoặc chọn **Reply** trên comment hiện có.
3. Client kiểm tra giới hạn ký tự và nội dung bị cấm ở mức cơ bản.
4. Server kiểm tra quyền, lưu comment/reply và cập nhật `commentCount`.
5. Client chèn comment, phát thông báo cho chủ video/người được reply.
6. Chủ comment chọn xóa, xác nhận; server kiểm tra ownership rồi xóa mềm hoặc xóa comment.

### Share/save/report

1. Actor chọn **Share**, **Save** hoặc **Report**.
2. Với share, hệ thống tạo link/deep link và mở share sheet; với save, cập nhật bộ sưu tập.
3. Với report, actor chọn lý do, nhập mô tả tùy chọn và gửi.
4. Server lưu thao tác/report, chống gửi trùng và trả kết quả.
5. Hệ thống hiển thị toast/confirmation; report được đưa vào hàng đợi moderator.

### Luồng lỗi

- Actor chưa đăng nhập: yêu cầu đăng nhập và giữ lại context video.
- Video đã bị xóa/ẩn: từ chối thao tác và refresh item.
- Comment vi phạm: từ chối, nêu quy tắc liên quan; không lưu comment.
- Share ngoài thất bại: cho copy link hoặc thử lại.

## 6. FL-05 - Follow và quản lý hồ sơ (UC-12, UC-20 đến UC-24)

**Actor chính:** Người dùng đã đăng nhập  
**Tiền điều kiện:** Hồ sơ đích tồn tại và không bị block.  
**Hậu điều kiện:** Quan hệ follow hoặc thông tin hồ sơ được cập nhật nhất quán.

### Follow/unfollow

1. Actor mở hồ sơ hoặc kết quả tìm kiếm của user đích.
2. Actor tap **Follow**.
3. Server kiểm tra không tự follow, không block và chưa có quan hệ.
4. Server tạo quan hệ, tăng follower/following count và gửi thông báo.
5. Client đổi nút thành **Following**.
6. Khi chọn **Unfollow**, hệ thống yêu cầu xác nhận rồi xóa quan hệ và giảm counter.

### Chỉnh sửa hồ sơ

1. Actor mở **Edit profile**, thay avatar, display name, username, bio hoặc link.
2. Client kiểm tra kích thước media và giới hạn ký tự.
3. Media được upload lên storage; server kiểm tra username không trùng.
4. Server lưu thay đổi và trả hồ sơ mới; client cập nhật cache.

### Block/privacy

1. Actor chọn block hoặc thay đổi cài đặt private/download/comment/notification.
2. Hệ thống yêu cầu xác nhận với block hoặc thay đổi nhạy cảm.
3. Server lưu policy, áp dụng ngay cho feed, tìm kiếm, profile và chat.
4. Client hiển thị trạng thái mới và xóa dữ liệu không còn quyền xem khỏi cache.

## 7. FL-06 - Tạo, chỉnh sửa và xuất bản video (UC-30 đến UC-33, UC-39)

**Actor chính:** Creator  
**Actor phụ:** Camera/Gallery/OS, Media Storage/CDN  
**Tiền điều kiện:** Creator đã đăng nhập và cấp quyền cần thiết.  
**Hậu điều kiện:** Video `Published` hoặc được lưu ở `Draft/Failed` để tiếp tục.

### Luồng chính

1. Creator chọn **Upload**.
2. Hệ thống xin quyền camera/microphone/gallery nếu chưa có.
3. Creator quay video hoặc chọn một/nhiều video từ gallery.
4. Client hiển thị preview và cho trim, lọc, tốc độ, text, sticker, effect.
5. Creator tìm/chọn sound, điều chỉnh âm lượng và metadata.
6. Creator nhập caption, hashtag, mention, quyền xem, cho phép comment/download.
7. Client tạo draft và khởi tạo multipart upload.
8. Storage nhận các chunk; client hiển thị phần trăm, tốc độ và thời gian còn lại.
9. Backend kiểm tra định dạng, kích thước, virus/safety metadata và transcode thumbnail.
10. Creator chọn **Post**; server chuyển video sang `Published` sau khi xử lý thành công.
11. Video xuất hiện trên profile/feed phù hợp và hệ thống ghi nhận event publish.

### Luồng thay thế/lỗi

- Từ chối quyền: cho phép chọn file đã có hoặc mở hướng dẫn bật quyền trong OS.
- Hủy giữa chừng: hỏi lưu draft hay bỏ; không để upload mồ côi.
- Mạng mất: giữ draft, pause upload và retry/resume.
- Storage/transcode thất bại: trạng thái `Failed`, hiển thị lý do và nút retry.
- Nội dung bị chặn: không publish, giữ private trong review queue và thông báo creator.
- Username/hashtag/mention không hợp lệ: giữ dữ liệu, đánh dấu trường lỗi để sửa.
- Sửa/xóa video: chỉ owner hoặc moderator; xóa mềm và loại khỏi feed ngay.

## 8. FL-07 - Tìm kiếm và thư viện âm thanh (UC-13, UC-14, UC-16, UC-39)

**Actor chính:** Khách hoặc Người dùng; Creator khi chọn sound  
**Tiền điều kiện:** Dịch vụ search hoạt động.  
**Hậu điều kiện:** Kết quả phù hợp được hiển thị hoặc sound được gắn vào draft.

1. Actor nhập từ khóa hoặc chọn hashtag/category/trending.
2. Client debounce request, hiển thị lịch sử và gợi ý.
3. Server tìm user, video, hashtag hoặc sound theo tab đã chọn.
4. Client hiển thị kết quả phân trang, trạng thái verified/follow và video preview.
5. Actor mở sound, nghe preview hoặc xem video dùng sound.
6. Creator chọn **Use sound**; hệ thống tạo draft với sound reference và đoạn trim mặc định.
7. Actor có thể xóa từng lịch sử hoặc xóa toàn bộ lịch sử tìm kiếm.

**Lỗi:** từ khóa rỗng/không hợp lệ, không có kết quả, sound bị gỡ bản quyền hoặc request
hết hạn đều phải có empty/error state và không tạo draft giả.

## 9. FL-08 - Thông báo (UC-40)

**Actor chính:** Người dùng  
**Actor phụ:** Dịch vụ thông báo, Dịch vụ realtime  
**Tiền điều kiện:** Actor đã đăng nhập.  
**Hậu điều kiện:** Trạng thái đọc được đồng bộ giữa các thiết bị.

1. Một event like/comment/follow/mention/message được server tạo.
2. Server kiểm tra preference, quiet hours và gộp event nếu cần.
3. Server lưu notification `unread` và gửi push/in-app.
4. Actor mở Inbox/Notifications; client tải theo trang và nhóm theo ngày/type.
5. Actor tap notification; hệ thống đánh dấu read và điều hướng tới context.
6. Actor có thể mark một hoặc tất cả là read, xóa notification hoặc thay đổi preferences.

**Lỗi:** push bị từ chối thì vẫn lưu in-app; context đã bị xóa thì mở fallback và đánh dấu read.

## 10. FL-09 - Nhắn tin (UC-41 đến UC-43)

**Actor chính:** Người dùng đã đăng nhập  
**Actor phụ:** Dịch vụ realtime, Media Storage  
**Tiền điều kiện:** Hai bên không chặn nhau và chính sách tin nhắn cho phép.  
**Hậu điều kiện:** Message được lưu với trạng thái sent/delivered/read hoặc queued.

1. Actor mở cuộc hội thoại hoặc tạo cuộc hội thoại mới.
2. Client tải message gần nhất và thiết lập WebSocket.
3. Actor nhập text, chọn media/voice hoặc emoji.
4. Client kiểm tra kích thước/nội dung; media được upload trước nếu cần.
5. Server kiểm tra quyền, lưu message với idempotency key và phát realtime.
6. Người nhận nhận message; server cập nhật delivered/read khi người nhận mở.
7. Client hiển thị typing indicator, reaction và read receipt theo event.
8. Với group chat, admin có thể thêm/xóa thành viên, đổi tên hoặc rời nhóm.

**Lỗi:** offline thì xếp hàng và retry; upload media thất bại thì cho gửi lại; bị block hoặc
vi phạm policy thì không gửi và hiển thị lý do.

## 11. FL-10 - Kiểm duyệt và quản trị (UC-38, UC-50, UC-51)

**Actor chính:** Moderator/Admin  
**Tiền điều kiện:** Actor có role quản trị và report/content tồn tại.  
**Hậu điều kiện:** Quyết định moderation được audit và áp dụng đúng phạm vi.

1. Hệ thống nhận report hoặc phát hiện nội dung cần review.
2. Moderator mở hàng đợi, xem nội dung, lịch sử report và context liên quan.
3. Moderator chọn approve, hạn chế, gỡ nội dung, cảnh cáo hoặc khóa tài khoản.
4. Server kiểm tra quyền, ghi audit log gồm actor, lý do, thời điểm và đối tượng.
5. Hệ thống cập nhật visibility/account status và gửi thông báo phù hợp.
6. Creator/user có thể xem lý do và gửi khiếu nại nếu policy cho phép.

**Lỗi:** report trùng được gộp; nội dung đã xử lý hiển thị trạng thái mới; moderator không
đủ quyền bị từ chối và ghi log bảo mật.

## 12. FL-11 - Livestream, analytics và monetization (phạm vi Advanced)

### Livestream (UC-52)

1. Creator cấp quyền camera/microphone, nhập tiêu đề và chọn visibility.
2. Server tạo live session và cấp stream key ngắn hạn.
3. Creator bắt đầu phát; CDN phân phối stream và hệ thống cập nhật viewer count.
4. Người dùng mở live, xem realtime, chat và gửi reaction theo quyền.
5. Creator kết thúc; server đóng session, lưu replay nếu được phép và phát summary.

### Analytics (UC-53)

1. Creator mở dashboard và chọn khoảng thời gian/video.
2. Server tổng hợp views, watch time, likes, comments, shares, follower growth và retention.
3. Client hiển thị biểu đồ, bảng và trạng thái không đủ dữ liệu.

### Monetization (UC-54)

1. Người dùng mua coin qua cổng thanh toán hoặc nhận quà theo policy.
2. Server xác minh webhook giao dịch, chống replay và cập nhật ledger.
3. Người dùng gửi gift; server trừ coin và cộng số dư creator theo transaction atomic.
4. Creator xem số dư/điều kiện rút và gửi yêu cầu payout.
5. Hệ thống kiểm tra KYC, hạn mức, fraud review rồi chuyển payout hoặc từ chối kèm lý do.

## 13. Ma trận actor - use case chính

| Actor | Use case chính |
|---|---|
| Khách | UC-01, UC-02, UC-03, UC-04, UC-10, UC-11, UC-12, UC-13, UC-14, UC-16 |
| Người dùng | UC-02, UC-05 đến UC-08, UC-10 đến UC-16, UC-20 đến UC-24, UC-34 đến UC-43 |
| Creator | Tất cả use case của Người dùng; UC-30 đến UC-33, UC-39, UC-52 đến UC-54 |
| Moderator/Admin | UC-50, UC-51 và các thao tác kiểm duyệt phát sinh từ UC-38 |
| Dịch vụ ngoài | Xác thực, email/SMS, media, notification, realtime, share và payment theo luồng tương ứng |

