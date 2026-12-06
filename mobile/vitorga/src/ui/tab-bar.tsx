import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import type { TabTriggerSlotProps } from 'expo-router/ui';
import { Pressable, StyleSheet, View, type ViewProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/ui/app-text';
import { colors, radius, shadows, sizes, spacing } from '@/ui/tokens';

export function TabBar({ style, ...props }: ViewProps) {
  const insets = useSafeAreaInsets();
  return (
    <View
      accessibilityRole="tablist"
      {...props}
      style={[
        styles.bar,
        {
          bottom: spacing.md + insets.bottom,
          left: spacing.md + insets.left,
          right: spacing.md + insets.right,
        },
        style,
      ]}
    />
  );
}

// Hauteur à laisser libre en bas d'un écran défilant pour que son contenu ne finisse pas
// sous la barre flottante.
export function useTabBarInset() {
  const insets = useSafeAreaInsets();
  return sizes.tabBar + spacing.md * 2 + insets.bottom;
}

// Le `ref` de TabTriggerSlotProps est typé sur le composant View, incompatible avec celui
// de Pressable en React Native 0.88 ; il reste transmis à l'exécution par la décomposition.
type TabBarButtonProps = Omit<TabTriggerSlotProps, 'ref'> & {
  label: string;
  icon: SymbolViewProps['name'];
};

export function TabBarButton({ label, icon, isFocused = false, ...pressableProps }: TabBarButtonProps) {
  return (
    <Pressable
      {...pressableProps}
      accessibilityRole="tab"
      accessibilityLabel={label}
      accessibilityState={{ selected: isFocused }}
      style={styles.button}
    >
      <View style={[styles.pill, isFocused && styles.pillActive]}>
        <SymbolView
          name={icon}
          size={sizes.icon}
          tintColor={isFocused ? colors.primary : colors.textMuted}
        />
      </View>
      <AppText
        variant={isFocused ? 'tabLabelActive' : 'tabLabel'}
        color={isFocused ? 'primary' : 'textMuted'}
        numberOfLines={1}
      >
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: 'absolute',
    height: sizes.tabBar,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    borderRadius: radius.tabBar,
    backgroundColor: colors.surface,
    boxShadow: shadows.floating,
  },
  button: {
    flex: 1,
    minHeight: sizes.touchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  pill: {
    width: sizes.tabIndicatorWidth,
    height: sizes.tabIndicatorHeight,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillActive: {
    backgroundColor: colors.primarySoft,
  },
});
