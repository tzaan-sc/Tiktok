'use client';

import { useState } from 'react';
import {
  Bookmark,
  Check,
  Heart,
  MessageCircle,
  Music2,
  Share2,
} from 'lucide-react';
import {
  formatCount,
  tokenizeDescription,
  type VideoItem,
} from '@tiktok/shared';
import { VideoPlayerWeb } from './VideoPlayerWeb';

interface VideoCardProps {
  video: VideoItem;
  liked: boolean;
  likeCount: number;
  saved: boolean;
  isActive: boolean;
  shouldPreload: boolean;
  muted: boolean;
  onToggleMute: () => void;
  onToggleLike: () => void;
  onEnsureLike: () => void;
  onToggleSave: () => void;
  onInfoAction: (message: string) => void;
}

export function VideoCard({
  video,
  liked,
  likeCount,
  saved,
  isActive,
  shouldPreload,
  muted,
  onToggleMute,
  onToggleLike,
  onEnsureLike,
  onToggleSave,
  onInfoAction,
}: VideoCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const tokens = tokenizeDescription(video.description);
  const shouldClamp = video.description.length > 72;

  return (
    <article className="feed-slide" aria-label={`Video của @${video.user.username}`}>
      <div style={{ position: 'relative', display: 'flex', height: '100%', width: '100%', alignItems: 'center', justifyContent: 'center' }}>
        <VideoPlayerWeb
          src={video.url}
          durationFallbackSec={video.durationSec}
          posterGradient={video.posterGradient}
          isActive={isActive}
          shouldPreload={shouldPreload}
          muted={muted}
          onToggleMute={onToggleMute}
          onDoubleTapLike={onEnsureLike}
          onPlayingChange={setIsPlaying}
        />

        {/* Overlay container matches video-stage bounds cleanly */}
        <div
          className="video-stage"
          style={{
            position: 'absolute',
            background: 'transparent',
            borderColor: 'transparent',
            boxShadow: 'none',
            pointerEvents: 'none',
          }}
        >
          <div className="action-sidebar" style={{ pointerEvents: 'auto' }}>
            <button
              type="button"
              className="action-btn"
              onClick={() => onInfoAction(`Hồ sơ @${video.user.username} sẽ có ở Sprint 2.`)}
              aria-label={`Xem hồ sơ @${video.user.username}`}
            >
              <span
                className={`avatar-circle ${video.user.isFollowed ? 'followed' : ''}`}
                style={{ backgroundColor: video.user.avatarColor }}
              >
                {video.user.avatarInitials}
              </span>
            </button>

            <button
              type="button"
              className="action-btn"
              onClick={onToggleLike}
              aria-label={liked ? 'Bỏ thích video' : 'Thích video'}
              aria-pressed={liked}
            >
              <Heart
                size={30}
                fill={liked ? '#FF2E43' : 'rgba(255,255,255,0.12)'}
                color={liked ? '#FF2E43' : '#FFFFFF'}
                strokeWidth={2}
                aria-hidden="true"
              />
              <span className="action-count">{formatCount(likeCount)}</span>
            </button>

            <button
              type="button"
              className="action-btn"
              onClick={() =>
                onInfoAction('Bình luận chi tiết (UC-35) sẽ có ở Sprint 3.')
              }
              aria-label={`Bình luận (${formatCount(video.stats.comments)})`}
            >
              <MessageCircle size={29} strokeWidth={2} aria-hidden="true" />
              <span className="action-count">
                {formatCount(video.stats.comments)}
              </span>
            </button>

            <button
              type="button"
              className="action-btn"
              onClick={onToggleSave}
              aria-label={saved ? 'Bỏ lưu video' : 'Lưu video'}
              aria-pressed={saved}
            >
              <Bookmark
                size={27}
                fill={saved ? '#FFAB00' : 'transparent'}
                color={saved ? '#FFAB00' : '#FFFFFF'}
                strokeWidth={2}
                aria-hidden="true"
              />
              <span className="action-count">{saved ? 'Đã lưu' : 'Lưu'}</span>
            </button>

            <button
              type="button"
              className="action-btn"
              onClick={() =>
                onInfoAction('Chia sẻ / sao chép liên kết (UC-37) sẽ có ở Sprint 3.')
              }
              aria-label={`Chia sẻ (${formatCount(video.stats.shares)})`}
            >
              <Share2 size={27} strokeWidth={2} aria-hidden="true" />
              <span className="action-count">
                {formatCount(video.stats.shares)}
              </span>
            </button>

            <button
              type="button"
              className="action-btn"
              onClick={() =>
                onInfoAction(`Âm thanh: ${video.music.title} — ${video.music.artist}`)
              }
              aria-label={`Âm thanh ${video.music.title}`}
            >
              <span className={`music-disc ${isActive && isPlaying ? '' : 'paused'}`}>
                <span className="music-disc-core" />
              </span>
            </button>
          </div>

          <div className="info-overlay" style={{ pointerEvents: 'auto' }}>
            <div className="user-row">
              <span>@{video.user.username}</span>
              {video.user.verified && (
                <span className="verified-dot" aria-label="Tài khoản đã xác minh">
                  <Check size={10} strokeWidth={3.2} aria-hidden="true" />
                </span>
              )}
            </div>

            <p className={`caption-text ${!expanded && shouldClamp ? 'clamped' : ''}`}>
              {tokens.map((tok, idx) => {
                if (tok.type === 'hashtag') {
                  return (
                    <span key={`${tok.value}-${idx}`} className="token-hashtag">
                      {tok.value}
                    </span>
                  );
                }
                if (tok.type === 'mention') {
                  return (
                    <span key={`${tok.value}-${idx}`} className="token-mention">
                      {tok.value}
                    </span>
                  );
                }
                return <span key={idx}>{tok.value}</span>;
              })}
            </p>

            {shouldClamp && (
              <button
                type="button"
                className="more-btn"
                onClick={() => setExpanded((prev) => !prev)}
              >
                {expanded ? 'Thu gọn' : 'Xem thêm'}
              </button>
            )}

            <div className="music-row">
              <Music2 size={14} aria-hidden="true" />
              <span>
                {video.music.title} • {video.music.artist}
              </span>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
