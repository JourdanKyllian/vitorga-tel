import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/ui/app-text';
import { colors, pressedOpacity, sizes, spacing } from '@/ui/tokens';

type ListRowProps = {
  title: string;
  subtitle?: string;
  value?: string;
  trailing?: ReactNode;
  onPress?: () => void;
};

export function ListRow({ title, subtitle, value, trailing, onPress }: ListRowProps) {
  const content = (
    <>
      <View style={styles.texts}>
        <AppText variant="bodyStrong">{title}</AppText>
        {subtitle ? <AppText color="textMuted">{subtitle}</AppText> : null}
      </View>
      {value ? <AppText color="textMuted">{value}</AppText> : null}
      {trailing}
      {onPress ? <View style={styles.chevron} /> : null}
    </>
  );

  if (!onPress) {
    return <View style={styles.row}>{content}</View>;
  }

  return (
    <Pressable
      accessibilityRole="button"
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
