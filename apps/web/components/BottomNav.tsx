'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Compass, Home, MessageSquare, Plus, User } from 'lucide-react';
import { NAV_TABS } from '@tiktok/shared';

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="bottom-nav" aria-label="Điều hướng chính">
      <div className="bottom-nav-inner">
        {NAV_TABS.map((tab) => {
          const active = pathname === tab.webPath;
          const iconProps = {
            size: 22,
            strokeWidth: active ? 2.6 : 1.9,
            'aria-hidden': true as const,
          };

          if (tab.key === 'upload') {
            return (
              <Link
                key={tab.key}
                href={tab.webPath}
                className={`nav-item ${active ? 'active' : ''}`}
                aria-label={tab.label}
              >
                <span className="upload-pill">
                  <Plus size={20} strokeWidth={2.8} aria-hidden="true" />
                </span>
              </Link>
            );
          }

          return (
            <Link
              key={tab.key}
              href={tab.webPath}
              className={`nav-item ${active ? 'active' : ''}`}
              aria-current={active ? 'page' : undefined}
            >
              {tab.key === 'home' && <Home {...iconProps} />}
              {tab.key === 'discover' && <Compass {...iconProps} />}
              {tab.key === 'inbox' && <MessageSquare {...iconProps} />}
              {tab.key === 'profile' && <User {...iconProps} />}
              <span>{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
