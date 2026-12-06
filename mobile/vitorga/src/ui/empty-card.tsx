import { StyleSheet, View } from 'react-native';

import { AppText } from '@/ui/app-text';
import { colors, radius, spacing } from '@/ui/tokens';

export function EmptyCard({ message }: { message: string }) {
  return (
    <View style={styles.card}>
      <AppText color="textMuted">{message}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
  },
});
