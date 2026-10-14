# Đặc tả Actor và Use Case - TikTok Clone

## 1. Mục đích và phạm vi

Tài liệu xác định ranh giới chức năng của hệ thống TikTok Clone, các actor tương tác với
hệ thống và danh mục use case cần hỗ trợ. Hệ thống mô phỏng một nền tảng video ngắn:

- Người dùng có thể xem, tìm kiếm, đăng tải và tương tác với video.
- Người dùng có thể xây dựng hồ sơ, theo dõi tài khoản khác và nhắn tin.
- Hệ thống hỗ trợ thông báo, đề xuất nội dung, quản lý âm thanh và kiểm duyệt.
- Các tính năng nâng cao như livestream, phân tích creator và kiếm tiền được xem là
  phạm vi mở rộng, triển khai sau MVP.

### 1.1 Trong phạm vi

1. Xác thực và quản lý tài khoản.
2. Feed video dọc, phát video và khám phá nội dung.
3. Hồ sơ, follow/follower và cài đặt riêng tư.
4. Tạo, chỉnh sửa, tải lên và quản lý video.
5. Like, comment, reply, share, lưu video và report.
6. Tìm kiếm user, hashtag, video và âm thanh.
7. Thông báo và nhắn tin.
8. Thư viện âm thanh.
9. Kiểm duyệt nội dung, an toàn và quyền riêng tư.
10. Tính năng nâng cao: đề xuất, livestream, analytics, monetization.

### 1.2 Ngoài phạm vi phiên bản MVP

- Thuật toán đề xuất bằng machine learning hoàn chỉnh.
- Livestream đa khách, quà tặng và thanh toán thực.
- Creator fund, marketplace, affiliate và rút tiền thật.
- Nhận diện bản quyền/tự động kiểm duyệt ở mức production.
- Hạ tầng CDN, sharding, autoscaling và vận hành production.

Các mục ngoài MVP vẫn được mô tả như use case mở rộng để không làm mất định hướng
phát triển trong `CHUCNANG.md`.

## 2. Ranh giới hệ thống

**TikTok Clone** là hệ thống trung tâm gồm mobile/web client, API backend, cơ sở dữ liệu,
kho lưu trữ media, dịch vụ realtime và dịch vụ thông báo. Các dịch vụ xác thực xã hội,
camera/gallery, hệ điều hành, mạng xã hội bên ngoài và cổng thanh toán nằm ngoài ranh
giới hệ thống nhưng có thể trao đổi dữ liệu với hệ thống.

## 3. Actor

### 3.1 Actor chính

| Actor | Mô tả | Quyền/chức năng tiêu biểu |
|---|---|---|
| Khách chưa đăng nhập | Người truy cập chưa có phiên đăng nhập | Xem feed công khai, xem hồ sơ/video công khai, tìm kiếm; được yêu cầu đăng nhập khi tương tác |
| Người dùng đã đăng nhập | Tài khoản thông thường | Quản lý hồ sơ, xem feed cá nhân hóa, like, comment, share, follow, lưu, nhắn tin, báo cáo |
| Creator | Người dùng đã đăng nhập có video hoặc livestream | Tạo/chỉnh sửa/upload video, quản lý nội dung, xem analytics, livestream |
| Moderator/Admin | Nhân sự vận hành hệ thống | Xử lý report, duyệt/gỡ nội dung, khóa tài khoản, quản lý danh mục và thống kê |

`Creator` là chuyên biệt của `Người dùng đã đăng nhập`; một người dùng có thể đồng thời
là creator. `Moderator/Admin` không phải người dùng thông thường trong các luồng công khai.

### 3.2 Actor phụ và hệ thống bên ngoài

| Actor | Mô tả | Tương tác |
|---|---|---|
| Dịch vụ xác thực xã hội | Google/Facebook/Apple hoặc nhà cung cấp OAuth | Cấp identity/token cho đăng nhập liên kết |
| Dịch vụ email/SMS | Gửi OTP, email xác minh và link đặt lại mật khẩu | Nhận yêu cầu gửi và trả trạng thái phát |
| Camera/Gallery/OS | Thiết bị, bộ chọn file, quyền camera/microphone/storage | Cấp media và trạng thái quyền |
| Media Storage/CDN | Lưu, xử lý, phân phối thumbnail/video/ảnh/âm thanh | Upload, nén, transcode, download và streaming |
| Dịch vụ thông báo | FCM/APNs hoặc tương đương | Gửi push notification đến thiết bị |
| Dịch vụ realtime | WebSocket/Socket.io | Đồng bộ like, comment, chat, typing và trạng thái đọc |
| Nền tảng chia sẻ ngoài | WhatsApp, Facebook, Instagram, X... | Nhận link/media từ thao tác share |
| Cổng thanh toán | Dịch vụ thanh toán bên thứ ba | Thanh toán coin/quà tặng/rút tiền ở phạm vi mở rộng |

## 4. Quy ước use case

- **Mã**: `UC-XX`, dùng để tham chiếu trong `FLOW.md`.
- **Mức**: `MVP`, `Core`, `Social`, `Advanced`, `Safety`.
- **Actor chính**: actor khởi tạo mục tiêu.
- Một use case có thể `<<include>>` use case dùng chung như xác thực phiên, kiểm tra
  quyền hoặc lưu media.
- `<<extend>>` biểu diễn hành vi tùy chọn, lỗi hoặc chức năng mở rộng.

## 5. Danh mục use case

### 5.1 Xác thực và tài khoản

| Mã | Use case | Actor chính | Mức |
|---|---|---|---|
| UC-01 | Đăng ký bằng email/số điện thoại | Khách | MVP |
| UC-02 | Đăng nhập/đăng xuất | Khách, Người dùng | MVP |
| UC-03 | Đăng nhập xã hội | Khách | Core |
| UC-04 | Quên và đặt lại mật khẩu | Khách, Người dùng | Core |
| UC-05 | Xác minh email/số điện thoại | Người dùng | Core |
| UC-06 | Quản lý phiên và thiết bị | Người dùng | Core |
| UC-07 | Đăng nhập sinh trắc học | Người dùng | Core |
| UC-08 | Xóa tài khoản | Người dùng | Safety |

### 5.2 Xem và khám phá video

| Mã | Use case | Actor chính | Mức |
|---|---|---|---|
| UC-10 | Xem feed video dọc | Khách, Người dùng | MVP |
| UC-11 | Phát/tạm dừng, mute và tua video | Khách, Người dùng | MVP |
| UC-12 | Xem hồ sơ và video của user | Khách, Người dùng | MVP |
| UC-13 | Tìm kiếm user/hashtag/video | Khách, Người dùng | Social |
| UC-14 | Duyệt danh mục và hashtag thịnh hành | Khách, Người dùng | Social |
| UC-15 | Xem feed Following/For You | Người dùng | Social |
| UC-16 | Xem video theo âm thanh | Khách, Người dùng | Social |

### 5.3 Hồ sơ và quan hệ xã hội

| Mã | Use case | Actor chính | Mức |
|---|---|---|---|
| UC-20 | Xem/chỉnh sửa hồ sơ | Người dùng | Core |
| UC-21 | Follow/unfollow user | Người dùng | Social |
| UC-22 | Xem danh sách follower/following | Người dùng | Social |
| UC-23 | Chặn/bỏ chặn user | Người dùng | Safety |
| UC-24 | Quản lý cài đặt riêng tư/thông báo | Người dùng | Safety |

### 5.4 Nội dung và tương tác

| Mã | Use case | Actor chính | Mức |
|---|---|---|---|
| UC-30 | Quay/chọn video từ thiết bị | Creator | Core |
| UC-31 | Chỉnh sửa video và thêm âm thanh/hiệu ứng | Creator | Core |
| UC-32 | Đăng tải và xuất bản video | Creator | Core |
| UC-33 | Sửa/xóa video đã đăng | Creator | Core |
| UC-34 | Like/unlike video | Người dùng | Core |
| UC-35 | Comment/reply/xóa comment | Người dùng | Core |
| UC-36 | Like/unlike comment | Người dùng | Core |
| UC-37 | Share/copy link/lưu video | Người dùng | Core |
| UC-38 | Báo cáo nội dung/user | Người dùng | Safety |
| UC-39 | Duyệt và sử dụng âm thanh | Creator, Người dùng | Social |

### 5.5 Thông báo và liên lạc

| Mã | Use case | Actor chính | Mức |
|---|---|---|---|
| UC-40 | Xem và đánh dấu thông báo đã đọc | Người dùng | Social |
| UC-41 | Gửi/nhận tin nhắn 1-1 | Người dùng | Social |
| UC-42 | Gửi media/voice message | Người dùng | Social |
| UC-43 | Tạo và quản lý group chat | Người dùng | Social |

### 5.6 Quản trị, nâng cao và vận hành

| Mã | Use case | Actor chính | Mức |
|---|---|---|---|
| UC-50 | Xử lý report và kiểm duyệt nội dung | Moderator/Admin | Safety |
| UC-51 | Quản lý user và khóa tài khoản | Moderator/Admin | Safety |
| UC-52 | Tạo/xem livestream | Creator, Người dùng | Advanced |
| UC-53 | Xem analytics creator | Creator | Advanced |
| UC-54 | Quản lý coin/quà tặng/monetization | Creator, Người dùng | Advanced |
| UC-55 | Đề xuất nội dung cá nhân hóa | Hệ thống, Người dùng | Advanced |

## 6. Quan hệ include/extend chính

```text
UC-01 Đăng ký
  -> <<include>> UC-05 Xác minh tài khoản

UC-02 Đăng nhập
  -> <<extend>> UC-03 Đăng nhập xã hội
  -> <<extend>> UC-07 Đăng nhập sinh trắc học

UC-10 Xem feed
  -> <<include>> UC-11 Phát video
  -> <<include>> UC-55 Đề xuất nội dung (khi đã đăng nhập)

UC-32 Xuất bản video
  -> <<include>> UC-30 Chọn/quay video
  -> <<include>> UC-31 Chỉnh sửa video
  -> <<include>> UC-39 Chọn âm thanh (tùy chọn)

UC-37 Share/lưu video
  -> <<extend>> Chia sẻ ra nền tảng ngoài
  -> <<extend>> Tải video về thiết bị

UC-38 Báo cáo
  -> <<include>> UC-50 Xử lý report
```

## 7. Quy tắc nghiệp vụ và quyền truy cập

1. Khách được xem nội dung công khai nhưng phải đăng nhập để like, comment, follow,
   lưu, nhắn tin hoặc upload.
2. Chỉ chủ sở hữu hoặc moderator/admin được sửa/xóa nội dung; thao tác xóa cần xác nhận.
3. Nội dung và hồ sơ của tài khoản bị chặn không xuất hiện trong feed, tìm kiếm hoặc chat
   của bên chặn, trừ dữ liệu cần thiết cho moderator.
4. Video phải qua trạng thái `draft -> uploading -> processing -> published` hoặc
   `failed`; chỉ video `published` mới xuất hiện công khai.
5. Chỉ người có quyền xem video mới được comment, share hoặc sử dụng âm thanh của video.
6. Các thao tác tương tác phải kiểm tra phiên, quyền và trạng thái mạng; lỗi phải được
   hiển thị để người dùng retry, không ghi nhận thành công giả.
7. Hành động nhạy cảm (đổi mật khẩu, xóa tài khoản, rút tiền) yêu cầu xác nhận lại
   danh tính hoặc mật khẩu theo chính sách triển khai.

## 8. Tài liệu liên quan

- Đặc tả luồng chi tiết: [FLOW.md](./FLOW.md)
- Danh sách chức năng và lộ trình: [CHUCNANG.md](./CHUCNANG.md)