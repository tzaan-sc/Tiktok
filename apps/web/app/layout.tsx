import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import { BottomNav } from '@/components/BottomNav';
import './globals.css';

const inter = Inter({
  subsets: ['latin', 'vietnamese'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'TikTok Clone — Video Feed MVP',
  description: 'Sprint 1 MVP monorepo (Next.js + Expo + Shared) theo tài liệu UI/FLOW/UC.',
};

export const viewport: Viewport = {
  themeColor: '#000000',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={inter.variable}>
      <body>
        <div className="app-shell">
          <main>{children}</main>
          <BottomNav />
        </div>
      </body>
    </html>
  );
}
