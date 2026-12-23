import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Animated,
  Easing,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  type GestureResponderEvent,
  type LayoutChangeEvent,
} from 'react-native';
import { VideoView, useVideoPlayer } from 'expo-video';
import { Heart, Pause, Play, RefreshCw, Volume2, VolumeX } from 'lucide-react-native';
import { colors, formatDuration, radius, spacing } from '@tiktok/shared';

interface VideoPlayerMobileProps {
  src: string;
  durationFallbackSec: number;
  posterGradient: [string, string];
  isActive: boolean;
  muted: boolean;
  onToggleMute: () => void;
  onDoubleTapLike: () => void;
  onPlayingChange?: (playing: boolean) => void;
}

export function VideoPlayerMobile({
  src,
  durationFallbackSec,
  posterGradient,
  isActive,
  muted,
  onToggleMute,
  onDoubleTapLike,
  onPlayingChange,
}: VideoPlayerMobileProps) {
  const player = useVideoPlayer(src, (instance) => {
    instance.loop = true;
    instance.muted = muted;
    instance.timeUpdateEventInterval = 0.25;
  });

  const lastTapRef = useRef(0);
  const singleTapTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const progressBarWidthRef = useRef(1);

  const [userPaused, setUserPaused] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(durationFallbackSec);
  const [centerIcon, setCenterIcon] = useState<'play' | 'pause' | null>(null);
  const [burstPos, setBurstPos] = useState<{ x: number; y: number } | null>(null);

  const heartScale = useRef(new Animated.Value(0)).current;
  const heartOpacity = useRef(new Animated.Value(0)).current;
  const useNativeDriver = Platform.OS !== 'web';

  useEffect(() => {
    player.muted = muted;
  }, [player, muted]);

  useEffect(() => {
    const statusSub = player.addListener('statusChange', ({ status, error }) => {
      if (status === 'loading') {
        setIsLoading(true);
        setHasError(false);
      } else if (status === 'readyToPlay') {
        setIsLoading(false);
        setHasError(false);
        if (player.duration > 0) {
          setDuration(player.duration);
        }
      } else if (status === 'error' || error) {
        setIsLoading(false);
        setHasError(true);
        setIsPlaying(false);
        onPlayingChange?.(false);
      }
    });

    const playingSub = player.addListener('playingChange', ({ isPlaying: nextPlaying }) => {
      setIsPlaying(nextPlaying);
      onPlayingChange?.(nextPlaying);
    });

    const timeSub = player.addListener('timeUpdate', ({ currentTime: nextTime }) => {
      setCurrentTime(nextTime);
    });

    const loadSub = player.addListener('sourceLoad', ({ duration: loadedDuration }) => {
      if (loadedDuration > 0) {
        setDuration(loadedDuration);
      }
    });

    return () => {
      statusSub.remove();
      playingSub.remove();
      timeSub.remove();
      loadSub.remove();
    };
  }, [player, onPlayingChange]);

  useEffect(() => {
    if (isActive) {
      setUserPaused(false);
      if (!hasError) {
        player.play();
      }
    } else {
      player.pause();
      player.currentTime = 0;
      setCurrentTime(0);
      setUserPaused(false);
    }
  }, [isActive, hasError, player]);

  useEffect(() => {
    return () => {
      if (singleTapTimerRef.current) {
        clearTimeout(singleTapTimerRef.current);
      }
    };
  }, []);

  const flashIcon = (kind: 'play' | 'pause') => {
    setCenterIcon(kind);
    setTimeout(() => {
      setCenterIcon((curr) => (curr === kind ? null : curr));
    }, 520);
  };

  const triggerHeartBurst = (x: number, y: number) => {
    setBurstPos({ x, y });
    heartScale.setValue(0.3);
    heartOpacity.setValue(1);
    Animated.parallel([
      Animated.timing(heartScale, {
        toValue: 1.45,
        duration: 500,
        easing: Easing.out(Easing.back(1.6)),
        useNativeDriver,
      }),
      Animated.sequence([
        Animated.delay(180),
        Animated.timing(heartOpacity, {
          toValue: 0,
          duration: 380,
          useNativeDriver,
        }),
      ]),
    ]).start(() => {
      setBurstPos(null);
    });
  };

  const handleStagePress = (event: GestureResponderEvent) => {
    const now = Date.now();
    const { locationX, locationY } = event.nativeEvent;

    if (now - lastTapRef.current < 260) {
      if (singleTapTimerRef.current) {
        clearTimeout(singleTapTimerRef.current);
        singleTapTimerRef.current = null;
      }
      lastTapRef.current = 0;
      triggerHeartBurst(locationX, locationY);
      onDoubleTapLike();
      return;
    }

    lastTapRef.current = now;
    singleTapTimerRef.current = setTimeout(() => {
      singleTapTimerRef.current = null;
      if (hasError) return;
      if (player.playing) {
        setUserPaused(true);
        player.pause();
        flashIcon('pause');
      } else {
        setUserPaused(false);
        player.play();
        flashIcon('play');
      }
    }, 220);
  };

  const handleRetry = () => {
    setHasError(false);
    setIsLoading(true);
    void player.replaceAsync(src).then(() => {
      if (isActive && !userPaused) {
        player.play();
      }
    });
  };

  const handleProgressLayout = (event: LayoutChangeEvent) => {
    progressBarWidthRef.current = Math.max(1, event.nativeEvent.layout.width);
  };

  const handleSeekPress = (event: GestureResponderEvent) => {
    const safeDur = duration > 0 ? duration : Math.max(durationFallbackSec, 1);
    const ratio = Math.min(1, Math.max(0, event.nativeEvent.locationX / progressBarWidthRef.current));
    const nextTime = ratio * safeDur;
    player.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const safeDuration = duration > 0 ? duration : Math.max(durationFallbackSec, 1);
  const progressPct = Math.min(100, Math.max(0, (currentTime / safeDuration) * 100));

  return (
    <View style={[styles.stage, { backgroundColor: posterGradient[0] }]}>
      <VideoView
        player={player}
        style={StyleSheet.absoluteFill}
        contentFit="cover"
        nativeControls={false}
        playsInline
        fullscreenOptions={{ enable: false }}
      />

      <Pressable
        style={StyleSheet.absoluteFill}
        onPress={handleStagePress}
        accessibilityRole="button"
        accessibilityLabel="Chạm để phát hoặc tạm dừng, chạm đúp để thích"
      />

      {/* Subtle top and bottom scrims for text legibility */}
      <View style={styles.topScrim} pointerEvents="none" />
      <View style={styles.bottomScrim} pointerEvents="none" />

      <Pressable
        style={styles.muteBtn}
        onPress={onToggleMute}
        accessibilityRole="button"
        accessibilityLabel={muted ? 'Bật âm thanh' : 'Tắt âm thanh'}
      >
        {muted ? (
          <VolumeX size={18} color={colors.text.primary} />
        ) : (
          <Volume2 size={18} color={colors.text.primary} />
        )}
      </Pressable>

      {isLoading && !hasError && (
        <View style={styles.centerBadge} pointerEvents="none">
          <ActivityIndicator size="small" color={colors.text.primary} />
        </View>
      )}

      {!isPlaying && !isLoading && !hasError && userPaused && (
        <View style={styles.centerBadge} pointerEvents="none">
          <Play size={30} color={colors.text.primary} fill={colors.text.primary} />
        </View>
      )}

      {centerIcon && !hasError && (
        <View style={styles.centerBadge} pointerEvents="none">
          {centerIcon === 'pause' ? (
            <Pause size={30} color={colors.text.primary} fill={colors.text.primary} />
          ) : (
            <Play size={30} color={colors.text.primary} fill={colors.text.primary} />
          )}
        </View>
      )}

      {burstPos && (
        <Animated.View
          pointerEvents="none"
          style={[
            styles.heartBurst,
            {
              left: burstPos.x - 42,
              top: burstPos.y - 42,
              opacity: heartOpacity,
              transform: [{ scale: heartScale }],
            },
          ]}
        >
          <Heart size={84} color={colors.brand.normal} fill={colors.brand.normal} />
        </Animated.View>
      )}

      {hasError && (
        <View style={styles.errorBox}>
          <Text style={styles.errorTitle}>Không phát được video này</Text>
          <Text style={styles.errorDesc}>Kiểm tra mạng hoặc thử tải lại.</Text>
          <Pressable style={styles.retryBtn} onPress={handleRetry}>
            <RefreshCw size={15} color={colors.text.primary} />
            <Text style={styles.retryText}>Thử lại</Text>
          </Pressable>
        </View>
      )}

      <View style={styles.progressWrap}>
        <View style={styles.progressMeta}>
          <Text style={styles.timeText}>{formatDuration(currentTime)}</Text>
          <Text style={styles.timeText}>{formatDuration(safeDuration)}</Text>
        </View>
        <Pressable
          style={styles.progressTouch}
          onLayout={handleProgressLayout}
          onPress={handleSeekPress}
          accessibilityRole="adjustable"
          accessibilityLabel="Thanh tua video"
        >
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${progressPct}%` }]} />
          </View>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  stage: {
    flex: 1,
    width: '100%',
    height: '100%',
    overflow: 'hidden',
    position: 'relative',
  },
  topScrim: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '18%',
    backgroundColor: 'rgba(0,0,0,0.32)',
  },
  bottomScrim: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '38%',
    backgroundColor: 'rgba(0,0,0,0.46)',
  },
  muteBtn: {
    position: 'absolute',
    top: 96,
    right: spacing.m - 4,
    width: 40,
    height: 40,
    borderRadius: radius.full,
    backgroundColor: 'rgba(0,0,0,0.48)',
    borderColor: 'rgba(255,255,255,0.18)',
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerBadge: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: 68,
    height: 68,
    marginLeft: -34,
    marginTop: -34,
    borderRadius: radius.full,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heartBurst: {
    position: 'absolute',
  },
  errorBox: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(0,0,0,0.74)',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.s + 2,
    padding: spacing.l,
  },
  errorTitle: {
    color: colors.text.primary,
    fontSize: 16,
    fontWeight: '600',
  },
  errorDesc: {
    color: colors.text.secondary,
    fontSize: 13,
  },
  retryBtn: {
    marginTop: spacing.xs,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.s,
    backgroundColor: colors.brand.normal,
    borderRadius: radius.s,
    paddingHorizontal: 18,
    paddingVertical: 10,
    minHeight: 44,
  },
  retryText: {
    color: colors.text.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  progressWrap: {
    position: 'absolute',
    left: 10,
    right: 10,
    bottom: 6,
  },
  progressMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  timeText: {
    color: 'rgba(255,255,255,0.82)',
    fontSize: 11,
  },
  progressTouch: {
    height: 18,
    justifyContent: 'center',
  },
  progressTrack: {
    width: '100%',
    height: 4,
    borderRadius: radius.full,
    backgroundColor: 'rgba(255,255,255,0.28)',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.brand.normal,
  },
});
