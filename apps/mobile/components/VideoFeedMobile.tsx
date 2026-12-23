import { useCallback, useEffect, useRef, useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
  type LayoutChangeEvent,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RefreshCw } from 'lucide-react-native';
import { colors, getVideos, radius, spacing, type FeedTab, type VideoItem } from '@tiktok/shared';
import { FeedSkeleton } from './FeedSkeleton';
import { VideoCardMobile } from './VideoCardMobile';

export function VideoFeedMobile() {
  const insets = useSafeAreaInsets();
  const [containerHeight, setContainerHeight] = useState(640);
  const [tab, setTab] = useState<FeedTab>('for-you');
  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [muted, setMuted] = useState(true);
  const [likedMap, setLikedMap] = useState<Record<string, boolean>>({});
  const [savedMap, setSavedMap] = useState<Record<string, boolean>>({});
  const [toast, setToast] = useState<string | null>(null);

  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const listRef = useRef<FlatList<VideoItem> | null>(null);

  const viewabilityConfig = useRef({ itemVisiblePercentThreshold: 60 }).current;
  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: Array<{ index?: number | null }> }) => {
      const first = viewableItems[0];
      if (first && typeof first.index === 'number') {
        setActiveIndex(first.index);
      }
    }
  ).current;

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
      listRef.current?.scrollToOffset({ offset: 0, animated: false });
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

  const handleLayout = (event: LayoutChangeEvent) => {
    const nextHeight = Math.floor(event.nativeEvent.layout.height);
    if (nextHeight > 0 && nextHeight !== containerHeight) {
      setContainerHeight(nextHeight);
    }
  };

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
    <View style={styles.root} onLayout={handleLayout}>
      <View style={[styles.topTabs, { top: Math.max(insets.top, 12) + 8 }]} pointerEvents="box-none">
        <Pressable
          style={styles.tabBtn}
          onPress={() => setTab('following')}
          accessibilityRole="tab"
          accessibilityState={{ selected: tab === 'following' }}
        >
          <Text style={[styles.tabText, tab === 'following' && styles.tabTextActive]}>
            Đang theo dõi
          </Text>
          {tab === 'following' && <View style={styles.tabUnderline} />}
        </Pressable>

        <Text style={styles.tabDivider}>|</Text>

        <Pressable
          style={styles.tabBtn}
          onPress={() => setTab('for-you')}
          accessibilityRole="tab"
          accessibilityState={{ selected: tab === 'for-you' }}
        >
          <Text style={[styles.tabText, tab === 'for-you' && styles.tabTextActive]}>
            Dành cho bạn
          </Text>
          {tab === 'for-you' && <View style={styles.tabUnderline} />}
        </Pressable>
      </View>

      {loading && <FeedSkeleton height={containerHeight} />}

      {!loading && error && (
        <View style={styles.stateBox}>
          <Text style={styles.stateTitle}>{error}</Text>
          <Pressable style={styles.retryBtn} onPress={() => void loadFeed(tab)}>
            <RefreshCw size={16} color={colors.text.primary} />
            <Text style={styles.retryText}>Thử lại</Text>
          </Pressable>
        </View>
      )}

      {!loading && !error && videos.length === 0 && (
        <View style={styles.stateBox}>
          <Text style={styles.stateTitle}>Chưa có video nào ở mục này</Text>
          <Pressable style={styles.secondaryBtn} onPress={() => void loadFeed(tab)}>
            <RefreshCw size={16} color={colors.text.primary} />
            <Text style={styles.retryText}>Làm mới</Text>
          </Pressable>
        </View>
      )}

      {!loading && !error && videos.length > 0 && (
        <FlatList
          ref={listRef}
          data={videos}
          keyExtractor={(item) => item.id}
          pagingEnabled
          snapToInterval={containerHeight}
          decelerationRate="fast"
          bounces={false}
          showsVerticalScrollIndicator={false}
          viewabilityConfig={viewabilityConfig}
          onViewableItemsChanged={onViewableItemsChanged}
          windowSize={3}
          maxToRenderPerBatch={2}
          getItemLayout={(_, index) => ({
            length: containerHeight,
            offset: containerHeight * index,
            index,
          })}
          renderItem={({ item, index }) => {
            const liked = likedMap[item.id] ?? item.likedByMe;
            const saved = savedMap[item.id] ?? item.savedByMe;
            const delta = liked === item.likedByMe ? 0 : liked ? 1 : -1;
            const likeCount = Math.max(0, item.stats.likes + delta);

            return (
              <VideoCardMobile
                video={item}
                height={containerHeight}
                liked={liked}
                likeCount={likeCount}
                saved={saved}
                isActive={index === activeIndex}
                muted={muted}
                onToggleMute={() => setMuted((prev) => !prev)}
                onToggleLike={() => handleToggleLike(item.id)}
                onEnsureLike={() => handleEnsureLike(item.id)}
                onToggleSave={() => handleToggleSave(item.id)}
                onInfoAction={showToast}
              />
            );
          }}
        />
      )}

      {toast && (
        <View style={styles.toast} pointerEvents="none">
          <Text style={styles.toastText}>{toast}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  topTabs: {
    position: 'absolute',
    left: 0,
    right: 0,
    zIndex: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  tabBtn: {
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  tabText: {
    color: 'rgba(255,255,255,0.68)',
    fontSize: 16,
    fontWeight: '600',
  },
  tabTextActive: {
    color: colors.text.primary,
    fontWeight: '700',
  },
  tabUnderline: {
    marginTop: 4,
    width: 28,
    height: 3,
    borderRadius: radius.full,
    backgroundColor: colors.text.primary,
  },
  tabDivider: {
    color: 'rgba(255,255,255,0.3)',
    fontSize: 14,
  },
  stateBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.m,
    padding: spacing.l,
  },
  stateTitle: {
    color: colors.text.primary,
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  retryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.s,
    backgroundColor: colors.brand.normal,
    borderRadius: radius.s,
    paddingHorizontal: 20,
    paddingVertical: 12,
    minHeight: 44,
  },
  secondaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.s,
    borderColor: colors.border.medium,
    borderWidth: 1,
    borderRadius: radius.s,
    paddingHorizontal: 20,
    paddingVertical: 12,
    minHeight: 44,
  },
  retryText: {
    color: colors.text.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  toast: {
    position: 'absolute',
    bottom: 20,
    alignSelf: 'center',
    backgroundColor: 'rgba(30,30,30,0.95)',
    borderColor: colors.border.medium,
    borderWidth: 1,
    borderRadius: radius.full,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  toastText: {
    color: colors.text.primary,
    fontSize: 13,
    fontWeight: '500',
  },
});
