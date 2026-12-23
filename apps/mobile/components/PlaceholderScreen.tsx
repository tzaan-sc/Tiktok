import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, radius, spacing, typography } from '@tiktok/shared';

interface PlaceholderScreenProps {
  title: string;
  phase: string;
  description: string;
}

export function PlaceholderScreen({ title, phase, description }: PlaceholderScreenProps) {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{phase}</Text>
        </View>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
        <Pressable
          onPress={() => router.navigate('/')}
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        >
          <Text style={styles.buttonText}>Về bảng tin video</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.l,
  },
  card: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: colors.background.secondary,
    borderColor: colors.border.light,
    borderWidth: 1,
    borderRadius: radius.l,
    padding: spacing.l,
    alignItems: 'center',
    gap: spacing.s + 4,
  },
  badge: {
    backgroundColor: 'rgba(255, 46, 67, 0.16)',
    borderRadius: radius.full,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  badgeText: {
    color: colors.brand.light,
    fontSize: typography.fontSize.bodySmall,
    fontWeight: '600',
  },
  title: {
    color: colors.text.primary,
    fontSize: typography.fontSize.h2,
    fontWeight: '700',
    textAlign: 'center',
  },
  description: {
    color: colors.text.secondary,
    fontSize: typography.fontSize.body,
    lineHeight: 21,
    textAlign: 'center',
  },
  button: {
    marginTop: spacing.s,
    backgroundColor: colors.brand.normal,
    borderRadius: radius.s,
    paddingHorizontal: 20,
    paddingVertical: 12,
    minHeight: 44,
    justifyContent: 'center',
  },
  buttonPressed: {
    opacity: 0.85,
  },
  buttonText: {
    color: colors.text.primary,
    fontSize: typography.fontSize.body,
    fontWeight: '600',
  },
});
