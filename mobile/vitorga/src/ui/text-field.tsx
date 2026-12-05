import type { Ref } from 'react';
import {
  StyleSheet,
  TextInput,
  View,
  type TextInputInstance,
  type TextInputProps,
} from 'react-native';

import { AppText } from '@/ui/app-text';
import { colors, radius, sizes, spacing, typography } from '@/ui/tokens';

type TextFieldProps = Omit<TextInputProps, 'style'> & {
  label: string;
  error?: string;
  ref?: Ref<TextInputInstance>;
};

export function TextField({ label, error, ref, ...inputProps }: TextFieldProps) {
  return (
    <View style={styles.container}>
      <AppText variant="bodyEmphasis">{label}</AppText>
      <TextInput
        ref={ref}
        accessibilityLabel={label}
        placeholderTextColor={colors.textMuted}
        {...inputProps}
        style={[styles.input, error ? styles.inputError : null]}
      />
      {error ? (
        <AppText color="alertText" accessibilityLiveRegion="polite">
          {error}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.sm,
  },
  input: {
    ...typography.bodyLarge,
    minHeight: sizes.input,
    paddingHorizontal: spacing.lg,
    borderWidth: 1.5,
    borderColor: colors.separator,
    borderRadius: radius.sm,
    backgroundColor: colors.surface,
    color: colors.text,
  },
  inputError: {
    borderColor: colors.alertText,
  },
});
