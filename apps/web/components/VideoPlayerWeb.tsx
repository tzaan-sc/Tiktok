'use client';

import { useEffect, useRef, useState } from 'react';
import { Heart, Pause, Play, RefreshCw, Volume2, VolumeX } from 'lucide-react';
import { formatDuration } from '@tiktok/shared';

interface HeartBurst {
  id: number;
  x: number;
  y: number;
}

interface VideoPlayerWebProps {
  src: string;
  durationFallbackSec: number;
  posterGradient: [string, string];
  isActive: boolean;
  shouldPreload: boolean;
  muted: boolean;
  onToggleMute: () => void;
  onDoubleTapLike: () => void;
  onPlayingChange?: (playing: boolean) => void;
}

export function VideoPlayerWeb({
  src,
  durationFallbackSec,
  posterGradient,
  isActive,
  shouldPreload,
  muted,
  onToggleMute,
  onDoubleTapLike,
  onPlayingChange,
}: VideoPlayerWebProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const singleTapTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastTapRef = useRef<number>(0);
  const burstSeqRef = useRef<number>(0);

  const [userPaused, setUserPaused] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(durationFallbackSec);
  const [showCenterIcon, setShowCenterIcon] = useState<'play' | 'pause' | null>(null);
  const [hearts, setHearts] = useState<HeartBurst[]>([]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = muted;
  }, [muted]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isActive) {
      setUserPaused(false);
      setHasError(false);
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          setIsPlaying(false);
          onPlayingChange?.(false);
        });
      }
    } else {
      video.pause();
      video.currentTime = 0;
      setCurrentTime(0);
      setIsPlaying(false);
      setUserPaused(false);
      onPlayingChange?.(false);
    }
  }, [isActive, onPlayingChange]);

  useEffect(() => {
    return () => {
      if (singleTapTimerRef.current) {
        clearTimeout(singleTapTimerRef.current);
      }
    };
  }, []);

  const flashCenterIcon = (state: 'play' | 'pause') => {
    setShowCenterIcon(state);
    window.setTimeout(() => {
      setShowCenterIcon((curr) => (curr === state ? null : curr));
    }, 550);
  };

  const togglePlayPause = () => {
    const video = videoRef.current;
    if (!video || hasError) return;

    if (video.paused) {
      setUserPaused(false);
      video
        .play()
        .then(() => {
          setIsPlaying(true);
          onPlayingChange?.(true);
          flashCenterIcon('play');
        })
        .catch(() => {
          setIsPlaying(false);
          onPlayingChange?.(false);
        });
    } else {
      setUserPaused(true);
      video.pause();
      setIsPlaying(false);
      onPlayingChange?.(false);
      flashCenterIcon('pause');
    }
  };

  const handleStageClick = (event: React.MouseEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    if (target.closest('button, input, a')) return;

    const now = Date.now();
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    if (now - lastTapRef.current < 260) {
      if (singleTapTimerRef.current) {
        clearTimeout(singleTapTimerRef.current);
        singleTapTimerRef.current = null;
      }
      lastTapRef.current = 0;

      const id = ++burstSeqRef.current;
      setHearts((prev) => [...prev, { id, x, y }]);
      window.setTimeout(() => {
        setHearts((prev) => prev.filter((item) => item.id !== id));
      }, 680);

      onDoubleTapLike();
      return;
    }

    lastTapRef.current = now;
    singleTapTimerRef.current = setTimeout(() => {
      togglePlayPause();
      singleTapTimerRef.current = null;
    }, 220);
  };

  const handleSeek = (event: React.ChangeEvent<HTMLInputElement>) => {
    const nextTime = Number(event.target.value);
    const video = videoRef.current;
    if (!video || !Number.isFinite(nextTime)) return;
    video.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const handleRetry = () => {
    const video = videoRef.current;
    if (!video) return;
    setHasError(false);
    setIsBuffering(true);
    video.load();
    if (isActive && !userPaused) {
      video.play().catch(() => {
        setIsPlaying(false);
      });
    }
  };

  const safeDuration = duration > 0 ? duration : Math.max(durationFallbackSec, 1);
  const progressPct = Math.min(100, Math.max(0, (currentTime / safeDuration) * 100));

  return (
    <div
      className="video-stage"
      style={{
        background: `linear-gradient(160deg, ${posterGradient[0]} 0%, ${posterGradient[1]} 100%)`,
      }}
      onClick={handleStageClick}
      role="region"
      aria-label="Trình phát video"
    >
      <video
        ref={videoRef}
        src={src}
        className="video-element"
        playsInline
        loop
        muted={muted}
        preload={shouldPreload ? 'auto' : 'metadata'}
        onLoadedMetadata={(e) => {
          const mediaDuration = e.currentTarget.duration;
          if (Number.isFinite(mediaDuration) && mediaDuration > 0) {
            setDuration(mediaDuration);
          }
        }}
        onTimeUpdate={(e) => {
          setCurrentTime(e.currentTarget.currentTime);
        }}
        onPlay={() => {
          setIsPlaying(true);
          setIsBuffering(false);
          onPlayingChange?.(true);
        }}
        onPause={() => {
          setIsPlaying(false);
          onPlayingChange?.(false);
        }}
        onWaiting={() => setIsBuffering(true)}
        onCanPlay={() => setIsBuffering(false)}
        onError={() => {
          setHasError(true);
          setIsBuffering(false);
          setIsPlaying(false);
          onPlayingChange?.(false);
        }}
      />

      <div className="gradient-top" />
      <div className="gradient-bottom" />

      <button
        type="button"
        className="mute-btn"
        onClick={(e) => {
          e.stopPropagation();
          onToggleMute();
        }}
        aria-label={muted ? 'Bật âm thanh' : 'Tắt âm thanh'}
      >
        {muted ? (
          <VolumeX size={18} aria-hidden="true" />
        ) : (
          <Volume2 size={18} aria-hidden="true" />
        )}
      </button>

      {isBuffering && !hasError && (
        <div className="play-indicator" aria-label="Đang tải video">
          <RefreshCw
            size={26}
            style={{ animation: 'spin 1s linear infinite' }}
            aria-hidden="true"
          />
        </div>
      )}

      {!isPlaying && !isBuffering && !hasError && userPaused && (
        <div className="play-indicator" aria-hidden="true">
          <Play size={30} fill="#FFFFFF" color="#FFFFFF" />
        </div>
      )}

      {showCenterIcon && !hasError && (
        <div className="play-indicator" aria-hidden="true">
          {showCenterIcon === 'pause' ? (
            <Pause size={30} fill="#FFFFFF" color="#FFFFFF" />
          ) : (
            <Play size={30} fill="#FFFFFF" color="#FFFFFF" />
          )}
        </div>
      )}

      {hasError && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 14,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 12,
            padding: 24,
            background: 'rgba(0, 0, 0, 0.72)',
            textAlign: 'center',
          }}
        >
          <p style={{ margin: 0, fontSize: 15, fontWeight: 600 }}>
            Không phát được video này
          </p>
          <p style={{ margin: 0, fontSize: 13, color: 'var(--color-text-secondary)' }}>
            Kiểm tra kết nối mạng hoặc thử tải lại.
          </p>
          <button
            type="button"
            className="btn-primary"
            onClick={(e) => {
              e.stopPropagation();
              handleRetry();
            }}
          >
            <RefreshCw size={15} aria-hidden="true" />
            <span>Thử lại</span>
          </button>
        </div>
      )}

      {hearts.map((burst) => (
        <span
          key={burst.id}
          className="heart-burst"
          style={{ left: burst.x, top: burst.y }}
          aria-hidden="true"
        >
          <Heart size={82} fill="#FF2E43" color="#FF2E43" />
        </span>
      ))}

      <div
        className="progress-wrap"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="progress-meta">
          <span>{formatDuration(currentTime)}</span>
          <span>{formatDuration(safeDuration)}</span>
        </div>
        <input
          type="range"
          min={0}
          max={safeDuration}
          step={0.1}
          value={Math.min(currentTime, safeDuration)}
          onChange={handleSeek}
          className="progress-range"
          aria-label="Thanh tua video"
          style={{
            background: `linear-gradient(90deg, #FF2E43 0%, #FF4757 ${progressPct}%, rgba(255,255,255,0.28) ${progressPct}%)`,
          }}
        />
      </div>
    </div>
  );
}
