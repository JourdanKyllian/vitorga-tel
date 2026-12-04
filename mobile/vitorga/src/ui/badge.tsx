import { StyleSheet, View } from 'react-native';

import { AppText } from '@/ui/app-text';
import { colors, radius, spacing, type ColorToken } from '@/ui/tokens';

type BadgeTone = 'primary' | 'neutral' | 'alert';

type BadgeProps = {
  label: string;
  tone?: BadgeTone;
};

const toneColors: Record<BadgeTone, { background: ColorToken; text: ColorToken }> = {
  primary: { background: 'primarySoft', text: 'primary' },
  neutral: { background: 'separator', text: 'textMuted' },
  alert: { background: 'alertSoft', text: 'alertText' },
};

export function Badge({ label, tone = 'primary' }: BadgeProps) {
  return (
    <View style={[styles.badge, { backgroundColor: colors[toneColors[tone].background] }]}>
      <AppText variant="caption" color={toneColors[tone].text} numberOfLines={1}>
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
  },
});
