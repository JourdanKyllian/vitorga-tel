import { router } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { formatDay, formatHectares } from '@/i18n/dates';
import { fr } from '@/i18n/fr';
import { AppText } from '@/ui/app-text';
import { EmptyCard } from '@/ui/empty-card';
import { ListGroup } from '@/ui/list-group';
import { ListRow } from '@/ui/list-row';
import { colors, pressedOpacity, radius, sizes, spacing } from '@/ui/tokens';

// Types d'affichage provisoires, à aligner sur les schémas partagés.
export type ParcelHistoryEntry = {
  id: string;
  title: string;
  author: string;
  date: Date;
};

export type ParcelDetail = {
  id: string;
  number: number;
  name: string;
  grapeVariety: string;
  areaHectares: number;
  history: ParcelHistoryEntry[];
};

const t = fr.parcel;

export function ParcelScreen({ parcel }: { parcel: ParcelDetail | null }) {
  const now = new Date();

  return (
    <SafeAreaView edges={['top', 'bottom']} style={styles.screen}>
      <View style={styles.toolbar}>
        <BackButton />
      </View>
      {parcel ? (
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.titleBlock}>
            <AppText variant="title" accessibilityRole="header">
              {parcel.name}
            </AppText>
            <AppText color="textMuted">{fr.common.parcel(parcel.number)}</AppText>
          </View>

          <ListGroup>
            <InfoRow label={t.grapeVariety} value={parcel.grapeVariety} />
            <InfoRow label={t.area} value={formatHectares(parcel.areaHectares)} />
          </ListGroup>

          <AppText variant="section" accessibilityRole="header" style={styles.sectionTitle}>
            {t.history}
          </AppText>
          {parcel.history.length > 0 ? (
            <ListGroup>
              {parcel.history.map((entry) => (
                <ListRow
                  key={entry.id}
                  title={entry.title}
                  subtitle={`${formatDay(entry.date, now)} · ${entry.author}`}
                />
              ))}
            </ListGroup>
          ) : (
            <EmptyCard message={t.historyEmpty} />
          )}
        </ScrollView>
      ) : (
        <View style={styles.content}>
          <EmptyCard message={t.notFound} />
        </View>
      )}
    </SafeAreaView>
  );
}

function BackButton() {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={t.back}
      onPress={() => (router.canGoBack() ? router.back() : router.replace('/parcelles'))}
      style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
    >
      <SymbolView
        name={{ ios: 'chevron.left', android: 'chevron_left', web: 'chevron_left' }}
        size={sizes.icon}
        tintColor={colors.text}
      />
    </Pressable>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoRow} accessible accessibilityLabel={`${label} : ${value}`}>
      <AppText color="textMuted">{label}</AppText>
      <AppText variant="bodyEmphasis" style={styles.infoValue}>
        {value}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  toolbar: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
  },
  backButton: {
    width: sizes.touchTarget,
    height: sizes.touchTarget,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: pressedOpacity,
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xxxl,
    gap: spacing.md,
  },
  titleBlock: {
    paddingHorizontal: spacing.xs,
    gap: spacing.xxs,
    marginBottom: spacing.sm,
  },
  sectionTitle: {
    marginTop: spacing.lg,
    paddingHorizontal: spacing.xs,
  },
  infoRow: {
    minHeight: sizes.touchTarget,
    paddingVertical: spacing.md,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    columnGap: spacing.md,
  },
  infoValue: {
    textAlign: 'right',
  },
});
