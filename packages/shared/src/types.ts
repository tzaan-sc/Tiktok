export type FeedTab = 'for-you' | 'following';

export interface UserSummary {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string;
  avatarInitials: string;
  avatarColor: string;
  verified: boolean;
  isFollowed?: boolean;
}

export interface MusicInfo {
  id: string;
  title: string;
  artist: string;
  coverUrl?: string;
}

export interface VideoStats {
  likes: number;
  comments: number;
  shares: number;
  views: number;
}

export interface VideoItem {
  id: string;
  url: string;
  thumbnailUrl: string;
  posterGradient: [string, string];
  durationSec: number;
  user: UserSummary;
  description: string;
  hashtags: string[];
  mentions: string[];
  music: MusicInfo;
  stats: VideoStats;
  likedByMe: boolean;
  savedByMe: boolean;
  createdAt: string;
}

export interface CommentItem {
  id: string;
  videoId: string;
  user: UserSummary;
  text: string;
  likes: number;
  likedByMe: boolean;
  createdAt: string;
}

export interface MockApiOptions {
  simulateDelayMs?: number;
  simulateError?: boolean;
}
