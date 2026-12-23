import { StyleSheet, View } from 'react-native';
import { colors, radius, spacing } from '@tiktok/shared';

interface FeedSkeletonProps {
  height: number;
}

export function FeedSkeleton({ height }: FeedSkeletonProps) {
  return (
    <View style={[styles.container, { height }]}>
      <View style={styles.sidebar}>
        <View style={[styles.block, styles.avatar]} />
        <View style={[styles.block, styles.icon]} />
        <View style={[styles.block, styles.icon]} />
        <View style={[styles.block, styles.icon]} />
        <View style={[styles.block, styles.icon]} />
      </View>

      <View style={styles.info}>
        <View style={[styles.block, { width: '44%', height: 18 }]} />
        <View style={[styles.block, { width: '88%', height: 14 }]} />
        <View style={[styles.block, { width: '64%', height: 14 }]} />
        <View style={[styles.block, { width: '52%', height: 14 }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: colors.background.secondary,
    position: 'relative',
  },
  block: {
    backgroundColor: colors.background.tertiary,
    borderRadius: radius.s,
  },
  sidebar: {
    position: 'absolute',
    right: spacing.m - 4,
    bottom: spacing.xl,
    alignItems: 'center',
    gap: spacing.m,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: radius.full,
  },
  icon: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
  },
  info: {
    position: 'absolute',
    left: spacing.m,
    right: 84,
    bottom: spacing.xl,
    gap: spacing.s + 2,
  },
});
