'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { getVideos, type FeedTab, type VideoItem } from '@tiktok/shared';
import { FeedSkeleton } from './FeedSkeleton';
import { VideoCard } from './VideoCard';

const MUTE_STORAGE_KEY = 'tiktok-clone-muted';

export function VideoFeed() {
  const [tab, setTab] = useState<FeedTab>('for-you');
  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [muted, setMuted] = useState(true);
  const [likedMap, setLikedMap] = useState<Record<string, boolean>>({});
  const [savedMap, setSavedMap] = useState<Record<string, boolean>>({});
  const [toast, setToast] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      const savedPref = window.localStorage.getItem(MUTE_STORAGE_KEY);
      if (savedPref === 'false') {
        setMuted(false);
      }
    } catch {
      // Ignore storage errors (private browsing)
    }
  }, []);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 2200);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const loadFeed = useCallback(async (selectedTab: FeedTab) => {
    setLoading(true);
    setError(null);
    setActiveIndex(0);
    try {
      const list = await getVideos(selectedTab, { simulateDelayMs: 280 });
      setVideos(list);
      setLikedMap((prev) => {
        const next = { ...prev };
        for (const item of list) {
          if (next[item.id] === undefined) {
            next[item.id] = item.likedByMe;
          }
        }
        return next;
      });
      setSavedMap((prev) => {
        const next = { ...prev };
        for (const item of list) {
          if (next[item.id] === undefined) {
            next[item.id] = item.savedByMe;
          }
        }
        return next;
      });
      containerRef.current?.scrollTo({ top: 0, behavior: 'auto' });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Không thể tải danh sách video.';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadFeed(tab);
  }, [tab, loadFeed]);

  useEffect(() => {
    const root = containerRef.current;
    if (!root || videos.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        let bestIndex = -1;
        let bestRatio = 0;
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio > bestRatio) {
            const idx = Number((entry.target as HTMLElement).dataset.index);
            if (Number.isInteger(idx)) {
              bestRatio = entry.intersectionRatio;
              bestIndex = idx;
            }
          }
        }
        if (bestIndex >= 0) {
          setActiveIndex(bestIndex);
        }
      },
      { root, threshold: [0.55, 0.75, 0.9] }
    );

    itemRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [videos]);

  const handleToggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(MUTE_STORAGE_KEY, String(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const handleToggleLike = useCallback((videoId: string) => {
    setLikedMap((prev) => ({
      ...prev,
      [videoId]: !prev[videoId],
    }));
  }, []);

  const handleEnsureLike = useCallback((videoId: string) => {
    setLikedMap((prev) => ({
      ...prev,
      [videoId]: true,
    }));
  }, []);

  const handleToggleSave = useCallback(
    (videoId: string) => {
      setSavedMap((prev) => {
        const nextVal = !prev[videoId];
        showToast(nextVal ? 'Đã lưu video (mock local)' : 'Đã bỏ lưu video');
        return { ...prev, [videoId]: nextVal };
      });
    },
    [showToast]
  );

  return (
    <div style={{ position: 'relative', width: '100%' }}>
      <header className="top-tabs" aria-label="Chọn bảng tin">
        <div className="top-tabs-inner">
          <button
            type="button"
            className={`top-tab-btn ${tab === 'following' ? 'active' : ''}`}
            onClick={() => setTab('following')}
            aria-pressed={tab === 'following'}
          >
            Đang theo dõi
          </button>
          <span style={{ color: 'rgba(255,255,255,0.28)' }} aria-hidden="true">
            |
          </span>
          <button
            type="button"
            className={`top-tab-btn ${tab === 'for-you' ? 'active' : ''}`}
            onClick={() => setTab('for-you')}
            aria-pressed={tab === 'for-you'}
          >
            Dành cho bạn
          </button>
        </div>
      </header>

      {loading && <FeedSkeleton />}

      {!loading && error && (
        <div className="state-card">
          <p style={{ margin: 0, fontSize: 16, fontWeight: 600 }}>{error}</p>
          <button
            type="button"
            className="btn-primary"
            onClick={() => void loadFeed(tab)}
          >
            <RefreshCw size={16} aria-hidden="true" />
            <span>Thử lại</span>
          </button>
        </div>
      )}

      {!loading && !error && videos.length === 0 && (
        <div className="state-card">
          <p style={{ margin: 0, fontSize: 16, fontWeight: 600 }}>
            Chưa có video nào ở mục này
          </p>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => void loadFeed(tab)}
          >
            <RefreshCw size={16} aria-hidden="true" />
            <span>Làm mới</span>
          </button>
        </div>
      )}

      {!loading && !error && videos.length > 0 && (
        <div ref={containerRef} className="feed-container">
          {videos.map((video, index) => {
            const liked = likedMap[video.id] ?? video.likedByMe;
            const saved = savedMap[video.id] ?? video.savedByMe;
            const likeDelta =
              liked === video.likedByMe ? 0 : liked ? 1 : -1;
            const likeCount = Math.max(0, video.stats.likes + likeDelta);
            const isActive = index === activeIndex;
            const shouldPreload = Math.abs(index - activeIndex) <= 1;

            return (
              <div
                key={video.id}
                data-index={index}
                ref={(el) => {
                  itemRefs.current[index] = el;
                }}
              >
                <VideoCard
                  video={video}
                  liked={liked}
                  likeCount={likeCount}
                  saved={saved}
                  isActive={isActive}
                  shouldPreload={shouldPreload}
                  muted={muted}
                  onToggleMute={handleToggleMute}
                  onToggleLike={() => handleToggleLike(video.id)}
                  onEnsureLike={() => handleEnsureLike(video.id)}
                  onToggleSave={() => handleToggleSave(video.id)}
                  onInfoAction={showToast}
                />
              </div>
            );
          })}
        </div>
      )}

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}
