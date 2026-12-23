# Báo cáo hoàn thành — SPEC 01 (Monorepo & MVP Video Feed)

> Ngày hoàn thành: 2026-12-22  
> Trạng thái: **Pass các kiểm tra build/typecheck/export** (chưa kiểm thử thực tế trên thiết bị iOS/Android thật)

## 1. Cấu trúc Monorepo đã tạo

```text
Tiktok/
├── apps/
│   ├── web/            # Next.js 16.5.3 (App Router, HTML5 <video>, CSS scroll-snap)
│   └── mobile/         # Expo 58.1.4 + Expo Router 58.1.1 + expo-video 58.0.14
├── packages/
│   └── shared/         # TypeScript thuần (@tiktok/shared)
├── SPEC/
│   ├── 01-monorepo-mvp.md
│   └── 01-monorepo-mvp-report.md
├── package.json
├── pnpm-workspace.yaml
├── tsconfig.base.json
├── .gitignore
└── README.md
```

## 2. Phiên bản chính đã chốt

- **Node.js**: `v22.18.0` / **pnpm**: `12.30.1` (`nodeLinker: hoisted`)
- **TypeScript**: `~5.9.3` (strict + `noUncheckedIndexedAccess`)
- **React / React DOM**: `19.3.0` (đồng bộ giữa `apps/web` và `apps/mobile`)
- **Web**: `next@16.5.3`, `lucide-react@1.95.0`
- **Mobile**: `expo@58.1.4`, `expo-router@~58.1.1`, `expo-video@~58.0.14`, `react-native@0.88.2`, `react-native-svg@15.16.0`, `lucide-react-native@1.95.0`

## 3. Các commit đã chia nhỏ

1. `a6e6cb4` — `docs: add local MCP guide and Sprint 1 monorepo MVP spec`
2. `1aa90f1` — `chore: initialize pnpm monorepo workspace and fix doc typo` (sửa `"scroll ngang"` → `"scroll dọc"` trong `CHUCNANG.md`)
3. `c7ae5d7` — `feat(shared): add shared types, design tokens, formatters, and mock API`
4. `6170a82` — `feat(web): scaffold Next.js app shell and 5-tab navigation`
5. `aeffce2` — `feat(web): implement vertical snap video feed MVP`
6. `00de64f` — `feat(mobile): scaffold Expo Router app shell and 5-tab navigation`
7. *(commit tiếp theo)* — `feat(mobile): implement vertical snap video feed MVP`
8. *(commit cuối)* — `docs: add monorepo README and Sprint 1 completion report`

## 4. Kết quả kiểm thử & verify

| Lệnh / Kiểm tra | Kết quả | Chi tiết |
|---|---|---|
| `pnpm typecheck` | **PASS** | `@tiktok/shared`, `@tiktok/web`, `@tiktok/mobile` đều 0 lỗi TS |
| `pnpm --filter @tiktok/web build` | **PASS** | Next.js 16.5.3 Turbopack compile 2.0s, prerender 7 route (`/`, `/_not-found`, `/discover`, `/inbox`, `/profile`, `/upload`) |
| `pnpm export:mobile` | **PASS** | Metro bundler export web 3057 modules trong 14.6s, đầy đủ 5 route tab |
| Boundary check (import leak) | **PASS** | Không có `expo-*`/`react-native`/`window`/`document` trong `packages/shared`; không có `expo-video`/`react-native` trong `apps/web` |
| Kiểm tra URL video mẫu (`curl.exe -I`) | **PASS** | 6 URL trong `mock-data.ts` đều trả `HTTP 200`, `video/mp4`, `Accept-Ranges: bytes` (đã loại bỏ `commondatastorage.googleapis.com/gtv-videos-bucket` và `w3schools.com` vì trả `403`) |

## 5. Lưu ý & việc nên làm tiếp (Sprint 2)

- **Peer warning không chặn build**: khi cài Expo 58, pnpm báo 1 peer dependency issue ở `@react-native/metro-config` và tự thêm `lucide-react@1.95.0` / `lucide-react-native@1.95.0` vào `minimumReleaseAgeExclude` trong `pnpm-workspace.yaml`.
- **Chưa kiểm thử runtime trên trình duyệt / Expo Go**: bạn nên chạy `pnpm dev:web` và `pnpm dev:mobile` để xác nhận trải nghiệm vuốt dọc, auto-play, double-tap like và thanh tua trên máy thật.
- **Tài nguyên media**: các video mock đang dùng nguồn test công khai (`mdn`, `placeholdervideo.dev`, `test-videos.co.uk`); khi có backend/CDN riêng (Sprint 2–3) hãy chuyển sang API thật trong `packages/shared`.
- **Tính năng mở rộng gợi ý Sprint 2**: Auth + Profile (`UC-01`, `UC-02`, `UC-12`, `UC-20` đến `UC-24`), lưới video cá nhân, và kết nối API backend thật.
