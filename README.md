# TikTok Clone — Monorepo (Web + Mobile)

Dự án clone TikTok kiến trúc **Monorepo (`pnpm` workspaces)**, gồm:

- `apps/web` — **Next.js** (App Router, HTML5 `<video>`, CSS vertical scroll-snap, responsive Mobile/Tablet/Desktop).
- `apps/mobile` — **Expo** (React Native + Expo Router + `expo-video`, `FlatList` paging dọc).
- `packages/shared` — **TypeScript thuần** (types, design tokens từ `UI.md`, formatters, mock data & mock API).

## Tài liệu dự án

- [CHUCNANG.md](./CHUCNANG.md) — Kế hoạch phát triển & lộ trình tính năng.
- [UC.md](./UC.md) — Actor & Use Case.
- [FLOW.md](./FLOW.md) — Đặc tả luồng nghiệp vụ.
- [UI.md](./UI.md) — Design System & mô tả màn hình.
- [SPEC/01-monorepo-mvp.md](./SPEC/01-monorepo-mvp.md) — Đặc tả Sprint 1 (MVP).

## Yêu cầu

- Node.js `>= 20`
- `pnpm` (`npm install -g pnpm`)

## Cài đặt & chạy

```bash
pnpm install
```

### Chạy Web (Next.js)

```bash
pnpm dev:web
# Mở http://localhost:3000
```

### Chạy Mobile (Expo)

```bash
pnpm dev:mobile
# Quét QR bằng Expo Go trên điện thoại, hoặc nhấn `w` để xem bản Expo Web
```

### Kiểm tra chất lượng

```bash
pnpm typecheck      # Kiểm tra TypeScript toàn bộ 3 package
pnpm build:web      # Build production Next.js
pnpm export:mobile  # Kiểm tra bundle Expo (web export)
```

## Ranh giới kiến trúc

- `packages/shared` **không** được import thư viện native (`expo-*`, `react-native`) hoặc DOM (`window`, `document`).
- `expo-video` chỉ dùng trong `apps/mobile`.
- `apps/web` dùng HTML5 `<video>` + `IntersectionObserver` + CSS `scroll-snap`.
