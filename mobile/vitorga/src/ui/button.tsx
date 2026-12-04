import { Pressable, StyleSheet } from 'react-native';

import { AppText } from '@/ui/app-text';
import {
  colors,
  disabledOpacity,
  pressedOpacity,
  radius,
  sizes,
  spacing,
  type ColorToken,
  type TypographyVariant,
} from '@/ui/tokens';

type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'link';

type ButtonProps = {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  disabled?: boolean;
  accessibilityHint?: string;
};

const labelStyle: Record<ButtonVariant, { variant: TypographyVariant; color: ColorToken }> = {
  primary: { variant: 'button', color: 'onPrimary' },
  secondary: { variant: 'button', color: 'text' },
  danger: { variant: 'button', color: 'alertText' },
  link: { variant: 'bodyEmphasis', color: 'primary' },
};

export function Button({
  label,
  onPress,
  variant = 'primary',
  disabled = false,
  accessibilityHint,
}: ButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}
    >
      <AppText variant={labelStyle[variant].variant} color={labelStyle[variant].color}>
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: sizes.button,
    paddingHorizontal: spacing.xl,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primary: {
    backgroundColor: colors.primary,
  },
  secondary: {
    backgroundColor: colors.surface,
  },
  danger: {
    backgroundColor: colors.surface,
  },
  link: {
    minHeight: sizes.touchTarget,
    paddingHorizontal: spacing.xs,
    alignSelf: 'flex-start',
  },
  pressed: {
    opacity: pressedOpacity,
  },
  disabled: {
    opacity: disabledOpacity,
  },
});
