# SPEC 01 — Khởi tạo Monorepo & MVP Video Feed (Web + Mobile)

> Trạng thái: **Chờ duyệt triển khai**  
> Căn cứ tài liệu: [CHUCNANG.md](../CHUCNANG.md) (Giai đoạn 1 - MVP), [FLOW.md](../FLOW.md) (FL-03), [UC.md](../UC.md) (UC-10, UC-11), [UI.md](../UI.md) (Design System, Home, Bottom Nav).

---

## 1. Mục tiêu & phạm vi

### Làm trong Sprint 1 (MVP)
1. Dựng **Monorepo TypeScript** gồm 3 package:
   - `apps/web`: **Next.js** (App Router, responsive cho Mobile/Tablet/Desktop theo `UI.md`).
   - `apps/mobile`: **Expo** (React Native + Expo Router + `expo-video`).
   - `packages/shared`: Dùng chung types, design tokens, formatter, mock data & mock API service.
2. Hoàn thiện **màn hình Home / Video Feed dọc (snap)**:
   - Tab `For You` | `Following` (lọc từ mock data).
   - Tự phát video trong viewport, pause khi rời viewport.
   - Tap play/pause, nút mute/unmute, thanh progress bar (tua được).
   - Overlay thông tin user (avatar, username, caption rút gọn/mở rộng, highlight `#hashtag` & `@mention`), thanh đĩa nhạc xoay, sidebar action bên phải (Avatar, Like toggle tạm local state, Comment/Share/Save placeholder, đĩa nhạc).
   - Trạng thái loading skeleton, empty state và error + nút retry.
3. Dựng **Bottom Navigation 5 tab** (`Home`, `Discover`, `Upload`, `Inbox`, `Profile`). Các tab ngoài `Home` tạm là trang placeholder gọn gàng theo dark theme của `UI.md`.

### KHÔNG làm trong Sprint 1
- Chưa làm Backend, Database, Auth thật, JWT, OAuth, Upload camera/gallery, Chat WebSocket, Push notification, Livestream, Monetization.
- Chưa tích hợp thuật toán đề xuất ML (chỉ phân tách danh sách mock cho `For You` và `Following`).
- Không tự sửa `FLOW.md` / `UC.md` / `UI.md` *(chỉ có thể sửa lỗi chính tả "scroll ngang" → "scroll dọc" ở dòng 4 `CHUCNANG.md` nếu được đồng ý)*.

---

## 2. Cấu trúc thư mục mục tiêu

```text
Tiktok/
├── apps/
│   ├── web/                          # Next.js App Router (HTML5 <video> + CSS scroll-snap)
│   │   ├── app/
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx              # Home / Video Feed
│   │   │   ├── discover/page.tsx     # Placeholder
│   │   │   ├── upload/page.tsx       # Placeholder
│   │   │   ├── inbox/page.tsx        # Placeholder
│   │   │   └── profile/page.tsx      # Placeholder
│   │   ├── components/
│   │   │   ├── VideoFeed.tsx
│   │   │   ├── VideoCard.tsx
│   │   │   ├── VideoPlayerWeb.tsx
│   │   │   ├── BottomNav.tsx
│   │   │   └── FeedSkeleton.tsx
│   │   ├── next.config.ts            # transpilePackages: ['@tiktok/shared']
│   │   └── package.json
│   │
│   └── mobile/                       # Expo + Expo Router (expo-video + FlatList paging)
│       ├── app/
│       │   ├── _layout.tsx
│       │   └── (tabs)/
│       │       ├── _layout.tsx       # Bottom Nav 5 tab
│       │       ├── index.tsx         # Home / Video Feed
│       │       ├── discover.tsx      # Placeholder
│       │       ├── upload.tsx        # Placeholder
│       │       ├── inbox.tsx         # Placeholder
│       │       └── profile.tsx       # Placeholder
│       ├── components/
│       │   ├── VideoFeedMobile.tsx
│       │   ├── VideoPlayerMobile.tsx # Dùng expo-video
│       │   └── FeedSkeleton.tsx
│       ├── metro.config.js           # Dùng expo/metro-config
│       └── package.json
│
├── packages/
│   └── shared/                       # Thuần TypeScript — KHÔNG import code native/DOM
│       ├── src/
│       │   ├── types.ts              # Video, User, Music, Comment, Stats, FeedTab
│       │   ├── tokens.ts             # Colors, spacing, radius, typography từ UI.md
│       │   ├── format.ts             # formatCount (1.2K, 1M), formatDuration (0:15)
│       │   ├── mock-data.ts          # Mock users, videos (>= 6 item), comments
│       │   ├── mock-api.ts           # getVideos(), getVideoById(), getUserVideos()
│       │   └── index.ts
│       ├── tsconfig.json
│       └── package.json
│
├── SPEC/
│   └── 01-monorepo-mvp.md
├── package.json                      # Workspace root scripts
├── pnpm-workspace.yaml               # Khuyến nghị pnpm (hoặc npm workspaces nếu không cài pnpm)
├── tsconfig.base.json
└── .gitignore                        # Bổ sung node_modules, .next, .expo, dist, .env
```

---

## 3. Quyết định kỹ thuật & ràng buộc

1. **Package manager**:
   - **Khuyến nghị `pnpm`** (cài qua `npm i -g pnpm` hoặc `corepack enable pnpm` vì máy hiện mới có `node v22.18.0`, `npm 10.9.3`, `yarn 1.22.22`).
   - Lý do: tách chặt dependencies, tránh Next.js vô tình import module native của Expo và ngược lại. Nếu gặp lỗi symlink khi chạy Expo thì đặt `node-linker=hoisted`.
   - *Phương án dự phòng:* `npm workspaces` nếu không muốn cài thêm công cụ.
2. **Cách ly tuyệt đối code nền tảng**:
   - `packages/shared` **chỉ chứa TypeScript thuần** (không React Native, không `expo-*`, không `window`/`document`).
   - `expo-video` chỉ nằm trong `apps/mobile`.
   - `apps/web` dùng thẻ HTML5 `<video>` + CSS `scroll-snap-type: y mandatory` + `IntersectionObserver` để phát/dừng video đúng viewport.
3. **Design Tokens chuẩn từ `UI.md`** (lưu ý sửa thiếu dấu `#` trong tài liệu gốc):
   - Brand: `#FF4757` (light), `#FF2E43` (normal), `#CC1C2E` (dark).
   - Background: `#000000` (primary/video feed), `#121212` (secondary), `#1E1E1E` (tertiary).
   - Text: `#FFFFFF` (primary), `#A0A0A0` (secondary), `#646464` (tertiary), `#3A3A3A` (disabled).
   - Border: `#2A2A2A` (light), `#333333` (medium), `#3D3D3D` (dark).
   - Accent: Success `#00C853`, Warning `#FFAB00`, Error `#FF3D00`, Info `#2979FF`.
   - Spacing 8pt scale: `4 / 8 / 16 / 24 / 32 / 48`.
   - Radius: `4 / 8 / 12 / 16 / 24 / 9999`.
4. **Ràng buộc dữ liệu & Edge Case**:
   - **Auto-play trên trình duyệt**: mặc định `muted={true}` trên lần tải đầu để không bị Chrome/Safari chặn auto-play; nhớ preference người dùng khi bật tiếng.
   - **Không dựa vào link video ngoài dễ chết/lỗi CORS**: dùng nguồn video test ổn định có hỗ trợ CORS/range request, hoặc cung cấp fallback error state kèm nút **Thử lại** nếu video lỗi.
   - **Scroll nhanh**: dừng video rời viewport ngay lập tức, reset về `0:00` khi rời/quay lại, tránh nhiều video phát âm thanh chồng nhau.
   - **Double-tap vs Single-tap**: tách rõ single-tap (play/pause) và double-tap (thả tim + hiệu ứng trái tim ở vị trí tap, chỉ đổi UI local tạm thời).
   - **React version**: kiểm tra tương thích React giữa `apps/web` (Next.js) và `apps/mobile` (Expo) để không bị lỗi duplicate React khi hoisted.
   - **Mock API**: có tùy chọn giả lập delay (ví dụ `400ms`) và lỗi để test skeleton + error/retry state; theo `FLOW.md` 1.2 không ghi nhận trạng thái giả khi request fail.
   - **Desktop responsive** (`UI.md`): trên màn hình desktop (`> 1024px`), giữ khung video dọc `9:16` ở giữa trên nền `#000000` (không kéo méo video full ngang 16:9).

---

## 4. Hợp đồng dữ liệu (`packages/shared/src/types.ts`)

```ts
export type FeedTab = 'for-you' | 'following';

export interface UserSummary {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string;
  verified: boolean;
  isFollowed?: boolean;
}

export interface MusicInfo {
  id: string;
  title: string;
  artist: string;
  coverUrl?: string;
}

export interface VideoStats {
  likes: number;
  comments: number;
  shares: number;
  views: number;
}

export interface VideoItem {
  id: string;
  url: string;
  thumbnailUrl: string;
  durationSec: number;
  user: UserSummary;
  description: string;
  hashtags: string[];
  mentions: string[];
  music: MusicInfo;
  stats: VideoStats;
  likedByMe: boolean;
  savedByMe: boolean;
  createdAt: string; // ISO string
}

export interface CommentItem {
  id: string;
  videoId: string;
  user: UserSummary;
  text: string;
  likes: number;
  likedByMe: boolean;
  createdAt: string;
}
```

Mock API tối thiểu:
- `getVideos(tab: FeedTab, options?: { simulateDelayMs?: number; simulateError?: boolean }): Promise<VideoItem[]>`
- `getVideoById(id: string): Promise<VideoItem | null>`
- `getUserVideos(userId: string): Promise<VideoItem[]>`

---

## 5. Tiêu chí hoàn thành (Acceptance Criteria)

- [ ] Root workspace cài dependency sạch, không lỗi version conflict nghiêm trọng.
- [ ] `packages/shared` build/typecheck độc lập, cả `apps/web` và `apps/mobile` đều import thành công `@tiktok/shared`.
- [ ] `apps/web`:
  - `typecheck` và `next build` pass.
  - Chạy `dev` mở được trên trình duyệt, cuộn dọc snap mượt qua >= 6 video.
  - Tự phát 1 video duy nhất trong viewport, tap play/pause, mute/unmute, kéo tua progress bar hoạt động.
  - Double-tap hiện hiệu ứng tim, bấm tim tăng/giảm số lượng (format `1.2K` / `1M`).
  - Đổi tab `For You` / `Following` cập nhật danh sách video.
  - Đầy đủ 5 tab Bottom Nav, chuyển trang không lỗi 404.
  - Responsive gọn trên cả mobile viewport (`390x844`) và desktop (`1440x900`).
- [ ] `apps/mobile`:
  - `typecheck` pass (`tsc --noEmit`).
  - Bundle check pass (`npx expo export --platform web` hoặc `android` dry check không crash).
  - Không có lỗi import module Web trong Mobile hoặc ngược lại.
  - Chức năng feed dọc, `expo-video`, Bottom Nav 5 tab, double-tap like, mute/unmute đồng bộ nghiệp vụ với Web.
- [ ] Có `.gitignore` chuẩn và README hướng dẫn chạy cả Web + Mobile.
- [ ] Báo cáo kết quả ghi vào `SPEC/01-monorepo-mvp-report.md`.

---

## 6. Cấu hình Antigravity đề xuất

- **Giai đoạn scaffold monorepo + `packages/shared` + cấu hình Expo/Next.js**: dùng **Orchestrator** hoặc **Gemini Helium (High)** (rất dễ vướng lỗi resolver/metro/React version nên cần kiểm tra kỹ).
- **Giai đoạn làm UI Video Card / placeholder tabs**: **Gemini Helium (Medium/High)**.
- **Review sau khi xong**: mở chat mới review `git diff` đối chiếu với mục 5 (Acceptance Criteria) của file này.

---

## 7. Prompt giao cho Antigravity (copy-paste khi muốn chạy)

```text
Đọc `SPEC/01-monorepo-mvp.md` và thực hiện đúng phạm vi Sprint 1 (Monorepo: `apps/web` Next.js + `apps/mobile` Expo + `packages/shared`).
- Giữ ranh giới tuyệt đối: không import `expo-video` vào `packages/shared` hay `apps/web`.
- Chạy đầy đủ typecheck + build web + export/bundle check mobile theo mục 5.
- Ghi báo cáo kết quả (cấu trúc đã tạo, phiên bản package chính, lệnh đã chạy, pass/fail, lưu ý/việc còn lại) vào `SPEC/01-monorepo-mvp-report.md`.
```
