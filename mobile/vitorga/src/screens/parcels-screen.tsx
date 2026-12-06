import { router } from 'expo-router';
import { FlatList, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { formatDay, formatHectares } from '@/i18n/dates';
import { fr } from '@/i18n/fr';
import { AppText } from '@/ui/app-text';
import { EmptyCard } from '@/ui/empty-card';
import { ListRow } from '@/ui/list-row';
import { useTabBarInset } from '@/ui/tab-bar';
import { TextField } from '@/ui/text-field';
import { colors, radius, sizes, spacing } from '@/ui/tokens';

// Type d'affichage provisoire, à aligner sur le schéma partagé des parcelles.
export type ParcelSummary = {
  id: string;
  number: number;
  name: string;
  grapeVariety: string;
  areaHectares: number;
  lastIntervention: { title: string; date: Date } | null;
};

type ParcelsScreenProps = {
  parcels: ParcelSummary[];
  query: string;
  onQueryChange: (query: string) => void;
};

const t = fr.parcels;

export function ParcelsScreen({ parcels, query, onQueryChange }: ParcelsScreenProps) {
  const bottomInset = useTabBarInset();
  const now = new Date();
  const trimmedQuery = query.trim();

  return (
    <SafeAreaView edges={['top']} style={styles.screen}>
      <FlatList
        data={parcels}
        keyExtractor={(parcel) => parcel.id}
        renderItem={({ item, index }) => (
          <View
            style={[
              styles.rowCard,
              index === 0 && styles.rowCardFirst,
              index === parcels.length - 1 && styles.rowCardLast,
            ]}
          >
            <ParcelRow parcel={item} now={now} />
          </View>
        )}
        ItemSeparatorComponent={Separator}
        ListHeaderComponent={
          <View style={styles.header}>
            <AppText variant="title" accessibilityRole="header" style={styles.heading}>
              {t.title}
            </AppText>
            <TextField
              label={t.search}
              placeholder={t.searchPlaceholder}
              value={query}
              onChangeText={onQueryChange}
              autoCorrect={false}
              returnKeyType="search"
            />
          </View>
        }
        ListEmptyComponent={
          <EmptyCard message={trimmedQuery ? t.noMatch(trimmedQuery) : t.empty} />
        }
        contentContainerStyle={[styles.content, { paddingBottom: bottomInset }]}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
      />
    </SafeAreaView>
  );
}

function ParcelRow({ parcel, now }: { parcel: ParcelSummary; now: Date }) {
  const last = parcel.lastIntervention;
  const lastDay = last ? formatDay(last.date, now) : null;
  return (
    <ListRow
      leading={
        <View style={styles.numberTag}>
          <AppText variant="headline" color="primary">
            {String(parcel.number)}
          </AppText>
        </View>
      }
      title={parcel.name}
      subtitle={`${parcel.grapeVariety} · ${formatHectares(parcel.areaHectares)}`}
      caption={last && lastDay ? t.lastIntervention(last.title, lastDay) : t.noIntervention}
      accessibilityLabel={[
        fr.common.parcel(parcel.number),
        parcel.name,
        parcel.grapeVariety,
        formatHectares(parcel.areaHectares),
        last && lastDay ? t.lastInterventionA11y(last.title, lastDay) : t.noIntervention,
      ].join(', ')}
      accessibilityHint={t.openHint}
      onPress={() => router.push({ pathname: '/parcelle/[id]', params: { id: parcel.id } })}
    />
  );
}

function Separator() {
  return (
    <View style={styles.separatorTrack}>
      <View style={styles.separator} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
  },
  header: {
    gap: spacing.lg,
    marginBottom: spacing.lg,
  },
  heading: {
    paddingHorizontal: spacing.xs,
  },
  rowCard: {
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.lg,
  },
  rowCardFirst: {
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
  },
  rowCardLast: {
    borderBottomLeftRadius: radius.lg,
    borderBottomRightRadius: radius.lg,
  },
  separatorTrack: {
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.lg,
  },
  separator: {
    height: 1,
    backgroundColor: colors.separator,
  },
  numberTag: {
    minWidth: sizes.touchTarget,
    height: sizes.touchTarget,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.sm,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
