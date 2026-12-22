export function formatCount(value: number): string {
  const safe = Math.max(0, Number.isFinite(value) ? value : 0);
  if (safe >= 1_000_000) {
    const num = safe / 1_000_000;
    return `${num % 1 === 0 ? num.toFixed(0) : num.toFixed(1).replace(/\.0$/, '')}M`;
  }
  if (safe >= 1_000) {
    const num = safe / 1_000;
    return `${num % 1 === 0 ? num.toFixed(0) : num.toFixed(1).replace(/\.0$/, '')}K`;
  }
  return String(Math.floor(safe));
}

export function formatDuration(seconds: number): string {
  const safe = Math.max(0, Number.isFinite(seconds) ? Math.floor(seconds) : 0);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export interface DescriptionToken {
  type: 'text' | 'hashtag' | 'mention';
  value: string;
}

/**
 * Splits a video description into plain text, #hashtag, and @mention tokens
 * so Web and Mobile render highlights consistently without HTML injection.
 */
export function tokenizeDescription(text: string): DescriptionToken[] {
  const regex = /(#[\p{L}\p{N}_]+|@[\p{L}\p{N}_.]+)/gu;
  const tokens: DescriptionToken[] = [];
  let lastIndex = 0;

  for (const match of text.matchAll(regex)) {
    const start = match.index ?? 0;
    if (start > lastIndex) {
      tokens.push({ type: 'text', value: text.slice(lastIndex, start) });
    }
    const raw = match[0];
    tokens.push({
      type: raw.startsWith('#') ? 'hashtag' : 'mention',
      value: raw,
    });
    lastIndex = start + raw.length;
  }

  if (lastIndex < text.length) {
    tokens.push({ type: 'text', value: text.slice(lastIndex) });
  }
  return tokens;
}
