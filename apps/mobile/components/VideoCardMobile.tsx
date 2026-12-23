import { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { Bookmark, Check, Heart, MessageCircle, Music2, Share2 } from 'lucide-react-native';
import {
  colors,
  formatCount,
  radius,
  spacing,
  tokenizeDescription,
  type VideoItem,
} from '@tiktok/shared';
import { VideoPlayerMobile } from './VideoPlayerMobile';

interface VideoCardMobileProps {
  video: VideoItem;
  height: number;
  liked: boolean;
  likeCount: number;
  saved: boolean;
  isActive: boolean;
  muted: boolean;
  onToggleMute: () => void;
  onToggleLike: () => void;
  onEnsureLike: () => void;
  onToggleSave: () => void;
  onInfoAction: (message: string) => void;
}

export function VideoCardMobile({
  video,
  height,
  liked,
  likeCount,
  saved,
  isActive,
  muted,
  onToggleMute,
  onToggleLike,
  onEnsureLike,
  onToggleSave,
  onInfoAction,
}: VideoCardMobileProps) {
  const [expanded, setExpanded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const spinValue = useRef(new Animated.Value(0)).current;
  const spinAnimRef = useRef<Animated.CompositeAnimation | null>(null);

  useEffect(() => {
    if (isActive && isPlaying) {
      spinAnimRef.current = Animated.loop(
        Animated.timing(spinValue, {
          toValue: 1,
          duration: 4500,
          easing: Easing.linear,
          useNativeDriver: Platform.OS !== 'web',
        })
      );
      spinAnimRef.current.start();
    } else {
      spinAnimRef.current?.stop();
    }
    return () => {
      spinAnimRef.current?.stop();
    };
  }, [isActive, isPlaying, spinValue]);

  const rotate = spinValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const tokens = tokenizeDescription(video.description);
  const shouldClamp = video.description.length > 72;

  return (
    <View style={[styles.slide, { height }]}>
      <VideoPlayerMobile
        src={video.url}
        durationFallbackSec={video.durationSec}
        posterGradient={video.posterGradient}
        isActive={isActive}
        muted={muted}
        onToggleMute={onToggleMute}
        onDoubleTapLike={onEnsureLike}
        onPlayingChange={setIsPlaying}
      />

      <View style={styles.sidebar} pointerEvents="box-none">
        <Pressable
          style={styles.actionBtn}
          onPress={() => onInfoAction(`Hồ sơ @${video.user.username} sẽ có ở Sprint 2.`)}
          accessibilityLabel={`Xem hồ sơ @${video.user.username}`}
        >
          <View
            style={[
              styles.avatar,
              { backgroundColor: video.user.avatarColor },
              video.user.isFollowed && styles.avatarFollowed,
            ]}
          >
            <Text style={styles.avatarText}>{video.user.avatarInitials}</Text>
          </View>
        </Pressable>

        <Pressable
          style={styles.actionBtn}
          onPress={onToggleLike}
          accessibilityRole="button"
          accessibilityLabel={liked ? 'Bỏ thích video' : 'Thích video'}
        >
          <Heart
            size={30}
            color={liked ? colors.brand.normal : colors.text.primary}
            fill={liked ? colors.brand.normal : 'transparent'}
          />
          <Text style={styles.actionCount}>{formatCount(likeCount)}</Text>
        </Pressable>

        <Pressable
          style={styles.actionBtn}
          onPress={() => onInfoAction('Bình luận chi tiết (UC-35) sẽ có ở Sprint 3.')}
          accessibilityRole="button"
          accessibilityLabel="Bình luận"
        >
          <MessageCircle size={29} color={colors.text.primary} />
          <Text style={styles.actionCount}>{formatCount(video.stats.comments)}</Text>
        </Pressable>

        <Pressable
          style={styles.actionBtn}
          onPress={onToggleSave}
          accessibilityRole="button"
          accessibilityLabel={saved ? 'Bỏ lưu video' : 'Lưu video'}
        >
          <Bookmark
            size={27}
            color={saved ? colors.accent.warning : colors.text.primary}
            fill={saved ? colors.accent.warning : 'transparent'}
          />
          <Text style={styles.actionCount}>{saved ? 'Đã lưu' : 'Lưu'}</Text>
        </Pressable>

        <Pressable
          style={styles.actionBtn}
          onPress={() => onInfoAction('Chia sẻ video (UC-37) sẽ có ở Sprint 3.')}
          accessibilityRole="button"
          accessibilityLabel="Chia sẻ"
        >
          <Share2 size={27} color={colors.text.primary} />
          <Text style={styles.actionCount}>{formatCount(video.stats.shares)}</Text>
        </Pressable>

        <Pressable
          style={styles.actionBtn}
          onPress={() => onInfoAction(`Âm thanh: ${video.music.title} — ${video.music.artist}`)}
          accessibilityRole="button"
          accessibilityLabel="Xem âm thanh"
        >
          <Animated.View style={[styles.disc, { transform: [{ rotate }] }]}>
            <View style={styles.discCore} />
          </Animated.View>
        </Pressable>
      </View>

      <View style={styles.infoOverlay} pointerEvents="box-none">
        <View style={styles.userRow}>
          <Text style={styles.username}>@{video.user.username}</Text>
          {video.user.verified && (
            <View style={styles.verifiedBadge}>
              <Check size={10} color={colors.text.primary} strokeWidth={3.2} />
            </View>
          )}
        </View>

        <Text
          style={styles.caption}
          numberOfLines={!expanded && shouldClamp ? 2 : undefined}
        >
          {tokens.map((tok, idx) => {
            if (tok.type === 'hashtag') {
              return (
                <Text key={`${tok.value}-${idx}`} style={styles.hashtag}>
                  {tok.value}
                </Text>
              );
            }
            if (tok.type === 'mention') {
              return (
                <Text key={`${tok.value}-${idx}`} style={styles.mention}>
                  {tok.value}
                </Text>
              );
            }
            return <Text key={idx}>{tok.value}</Text>;
          })}
        </Text>

        {shouldClamp && (
          <Pressable onPress={() => setExpanded((prev) => !prev)}>
            <Text style={styles.moreText}>{expanded ? 'Thu gọn' : 'Xem thêm'}</Text>
          </Pressable>
        )}

        <View style={styles.musicRow}>
          <Music2 size={14} color={colors.text.primary} />
          <Text style={styles.musicText} numberOfLines={1}>
            {video.music.title} • {video.music.artist}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  slide: {
    width: '100%',
    backgroundColor: colors.background.primary,
    position: 'relative',
  },
  sidebar: {
    position: 'absolute',
    right: 12,
    bottom: 34,
    alignItems: 'center',
    gap: 14,
  },
  actionBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 44,
    minHeight: 44,
    gap: 4,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: radius.full,
    borderWidth: 2,
    borderColor: colors.text.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarFollowed: {
    borderColor: colors.brand.normal,
  },
  avatarText: {
    color: colors.text.primary,
    fontSize: 15,
    fontWeight: '700',
  },
  actionCount: {
    color: colors.text.primary,
    fontSize: 12,
    fontWeight: '600',
  },
  disc: {
    width: 44,
    height: 44,
    borderRadius: radius.full,
    backgroundColor: '#181818',
    borderWidth: 6,
    borderColor: '#2A2A2A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  discCore: {
    width: 12,
    height: 12,
    borderRadius: radius.full,
    backgroundColor: colors.brand.normal,
  },
  infoOverlay: {
    position: 'absolute',
    left: spacing.m - 2,
    right: 78,
    bottom: 34,
    gap: 6,
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  username: {
    color: colors.text.primary,
    fontSize: 15,
    fontWeight: '700',
  },
  verifiedBadge: {
    width: 16,
    height: 16,
    borderRadius: radius.full,
    backgroundColor: colors.accent.info,
    alignItems: 'center',
    justifyContent: 'center',
  },
  caption: {
    color: 'rgba(255,255,255,0.94)',
    fontSize: 14,
    lineHeight: 20,
  },
  hashtag: {
    color: '#FFD166',
    fontWeight: '600',
  },
  mention: {
    color: '#7CC4FF',
    fontWeight: '600',
  },
  moreText: {
    color: colors.text.secondary,
    fontSize: 13,
    fontWeight: '600',
  },
  musicRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 2,
  },
  musicText: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 13,
    flex: 1,
  },
});
