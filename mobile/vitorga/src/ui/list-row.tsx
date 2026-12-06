import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/ui/app-text';
import { colors, pressedOpacity, sizes, spacing } from '@/ui/tokens';

type ListRowProps = {
  title: string;
  subtitle?: string;
  caption?: string;
  value?: string;
  leading?: ReactNode;
  trailing?: ReactNode;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  onPress?: () => void;
};

export function ListRow({
  title,
  subtitle,
  caption,
  value,
  leading,
  trailing,
  accessibilityLabel,
  accessibilityHint,
  onPress,
}: ListRowProps) {
  const content = (
    <>
      {leading}
      <View style={styles.texts}>
        <AppText variant="bodyStrong">{title}</AppText>
        {subtitle ? <AppText color="textMuted">{subtitle}</AppText> : null}
        {caption ? <AppText color="textMuted">{caption}</AppText> : null}
      </View>
      {value ? <AppText color="textMuted">{value}</AppText> : null}
      {trailing}
      {onPress ? <View style={styles.chevron} /> : null}
    </>
  );

  if (!onPress) {
    return (
      <View style={styles.row} accessible={!!accessibilityLabel} accessibilityLabel={accessibilityLabel}>
        {content}
      </View>
    );
  }

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityHint={accessibilityHint}
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: sizes.touchTarget,
    paddingVertical: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  texts: {
    flex: 1,
    gap: spacing.xxs,
  },
  chevron: {
    width: 9,
    height: 9,
    marginRight: spacing.xs,
    borderTopWidth: 2,
    borderRightWidth: 2,
    borderColor: colors.textMuted,
    transform: [{ rotate: '45deg' }],
  },
  pressed: {
    opacity: pressedOpacity,
  },
});
