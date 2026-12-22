import { mockComments, mockUsers, mockVideos } from './mock-data';
import type { CommentItem, FeedTab, MockApiOptions, UserSummary, VideoItem } from './types';

declare function setTimeout(handler: () => void, timeout?: number): unknown;

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

function cloneVideo(video: VideoItem): VideoItem {
  return {
    ...video,
    user: { ...video.user },
    music: { ...video.music },
    stats: { ...video.stats },
    hashtags: [...video.hashtags],
    mentions: [...video.mentions],
    posterGradient: [video.posterGradient[0], video.posterGradient[1]],
  };
}

export async function getVideos(
  tab: FeedTab = 'for-you',
  options: MockApiOptions = {}
): Promise<VideoItem[]> {
  const { simulateDelayMs = 300, simulateError = false } = options;
  if (simulateDelayMs > 0) {
    await delay(simulateDelayMs);
  }
  if (simulateError) {
    throw new Error('Không thể tải danh sách video. Vui lòng thử lại.');
  }

  const list =
    tab === 'following'
      ? mockVideos.filter((video) => Boolean(video.user.isFollowed))
      : mockVideos;

  return list.map(cloneVideo);
}

export async function getVideoById(
  id: string,
  options: MockApiOptions = {}
): Promise<VideoItem | null> {
  const { simulateDelayMs = 150, simulateError = false } = options;
  if (simulateDelayMs > 0) {
    await delay(simulateDelayMs);
  }
  if (simulateError) {
    throw new Error('Không thể tải thông tin video.');
  }
  const found = mockVideos.find((video) => video.id === id);
  return found ? cloneVideo(found) : null;
}

export async function getUserVideos(
  userId: string,
  options: MockApiOptions = {}
): Promise<VideoItem[]> {
  const { simulateDelayMs = 200, simulateError = false } = options;
  if (simulateDelayMs > 0) {
    await delay(simulateDelayMs);
  }
  if (simulateError) {
    throw new Error('Không thể tải video của người dùng.');
  }
  return mockVideos.filter((video) => video.user.id === userId).map(cloneVideo);
}

export async function getVideoComments(
  videoId: string,
  options: MockApiOptions = {}
): Promise<CommentItem[]> {
  const { simulateDelayMs = 150, simulateError = false } = options;
  if (simulateDelayMs > 0) {
    await delay(simulateDelayMs);
  }
  if (simulateError) {
    throw new Error('Không thể tải bình luận.');
  }
  return mockComments
    .filter((comment) => comment.videoId === videoId)
    .map((comment) => ({ ...comment, user: { ...comment.user } }));
}

export function getMockUsers(): UserSummary[] {
  return mockUsers.map((user) => ({ ...user }));
}
