import { router } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { fr } from '@/i18n/fr';
import { AppText } from '@/ui/app-text';
import { Badge } from '@/ui/badge';
import { Button } from '@/ui/button';
import { ListGroup } from '@/ui/list-group';
import { useTabBarInset } from '@/ui/tab-bar';
import { colors, radius, sizes, spacing } from '@/ui/tokens';

// Types d'affichage provisoires, à aligner sur les schémas partagés à leur arrivée.
export type VineStage = 'budburst' | 'flowering' | 'veraison' | 'harvest' | 'pruning';

export type EntryKind = 'intervention' | 'note' | 'problem';

export type HomeTask = {
  id: string;
  title: string;
  parcelNumber: number;
  assignee: string;
  done: boolean;
};

export type HomeEntry = {
  id: string;
  kind: EntryKind;
  title: string;
  parcelNumber: number;
  author: string;
  recordedAt: Date;
};

export type HomeData = {
  vineStage: VineStage | null;
  interventionCount: number;
  parcelCount: number;
  morningLowCelsius: number | null;
  tasks: HomeTask[];
  recentEntries: HomeEntry[];
};

const t = fr.home;

const vineStages: VineStage[] = ['budburst', 'flowering', 'veraison', 'harvest', 'pruning'];

const badgeTone = {
  intervention: 'primary',
  note: 'neutral',
  problem: 'alert',
} as const satisfies Record<EntryKind, 'primary' | 'neutral' | 'alert'>;

const dateFormat = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'short' });

function formatTime(date: Date) {
  return `${date.getHours()}h${String(date.getMinutes()).padStart(2, '0')}`;
}

function formatEntryDate(date: Date, now: Date) {
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  if (date.toDateString() === now.toDateString()) {
    return formatTime(date);
  }
  if (date.toDateString() === yesterday.toDateString()) {
    return t.yesterday(formatTime(date));
  }
  return dateFormat.format(date);
}

export function HomeScreen({ data }: { data: HomeData }) {
  const bottomInset = useTabBarInset();
  const doneCount = data.tasks.filter((task) => task.done).length;

  return (
    <SafeAreaView edges={['top']} style={styles.screen}>
      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: bottomInset }]}>
        <AppText variant="title" accessibilityRole="header" style={styles.heading}>
          {t.title}
        </AppText>

        {data.vineStage ? <VineCycle stage={data.vineStage} /> : null}

        <View style={styles.stats}>
          <Stat value={String(data.interventionCount)} label={t.interventions(data.interventionCount)} />
          <Stat value={String(data.parcelCount)} label={t.parcels(data.parcelCount)} />
          {data.morningLowCelsius !== null ? (
            <Stat
              value={t.temperature(data.morningLowCelsius)}
              label={data.morningLowCelsius <= 0 ? t.frostThisMorning : t.thisMorning}
            />
          ) : null}
        </View>

        <View style={styles.sectionHeader}>
          <AppText variant="section" accessibilityRole="header">
            {t.todo}
          </AppText>
          {data.tasks.length > 0 ? (
            <AppText color="textMuted">{t.todoProgress(doneCount, data.tasks.length)}</AppText>
          ) : null}
        </View>
        {data.tasks.length > 0 ? (
          <ListGroup>
            {data.tasks.map((task) => (
              <TaskRow key={task.id} task={task} />
            ))}
          </ListGroup>
        ) : (
          <EmptyCard message={t.todoEmpty} />
        )}

        <View style={styles.sectionHeader}>
          <AppText variant="section" accessibilityRole="header">
            {t.recent}
          </AppText>
          <Button
            variant="link"
            label={t.seeAll}
            accessibilityHint={t.seeAllHint}
            onPress={() => router.navigate('/journal')}
          />
        </View>
        {data.recentEntries.length > 0 ? (
          <ListGroup>
            {data.recentEntries.map((entry) => (
              <EntryRow key={entry.id} entry={entry} />
            ))}
          </ListGroup>
        ) : (
          <EmptyCard message={t.recentEmpty} />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function VineCycle({ stage }: { stage: VineStage }) {
  const accessibilityLabel = `${t.vineCycle} : ${vineStages.map((s) => t.stages[s]).join(', ')}. ${t.currentStage[stage]}.`;
  return (
    <View style={styles.card} accessible accessibilityLabel={accessibilityLabel}>
      <View style={styles.cycleHeader}>
        <AppText variant="headline">{t.vineCycle}</AppText>
        <AppText variant="bodyEmphasis" color="alertText">
          {t.currentStage[stage]}
        </AppText>
      </View>
      <View style={styles.cycleBars}>
        {vineStages.map((s) => (
          <View key={s} style={[styles.cycleBar, s === stage && styles.cycleBarCurrent]} />
        ))}
      </View>
    </View>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <View style={[styles.card, styles.stat]} accessible accessibilityLabel={`${value} ${label}`}>
      <AppText variant="stat">{value}</AppText>
      <AppText color="textMuted">{label}</AppText>
    </View>
  );
}

function TaskRow({ task }: { task: HomeTask }) {
  const details = `${fr.common.parcel(task.parcelNumber)} · ${task.assignee}`;
  const status = task.done ? t.taskDone : t.taskPending;
  return (
    <View style={styles.row} accessible accessibilityLabel={`${task.title}, ${details}, ${status}`}>
      <View style={[styles.status, task.done && styles.statusDone]}>
        {task.done ? (
          <SymbolView
            name={{ ios: 'checkmark', android: 'check', web: 'check' }}
            size={sizes.iconSmall}
            tintColor={colors.onPrimary}
          />
        ) : null}
      </View>
      <View style={styles.rowText}>
        <AppText
          variant="bodyEmphasis"
          color={task.done ? 'textMuted' : 'text'}
          style={task.done && styles.strikethrough}
        >
          {task.title}
        </AppText>
        <AppText color="textMuted">{details}</AppText>
      </View>
    </View>
  );
}

function EntryRow({ entry }: { entry: HomeEntry }) {
  const details = `${formatEntryDate(entry.recordedAt, new Date())} · ${fr.common.parcel(entry.parcelNumber)} · ${entry.author}`;
  const kind = fr.common.entryKinds[entry.kind];
  return (
    <View style={styles.row} accessible accessibilityLabel={`${kind}, ${entry.title}, ${details}`}>
      <View style={styles.rowText}>
        <AppText variant="bodyEmphasis">{entry.title}</AppText>
        <AppText color="textMuted">{details}</AppText>
      </View>
      <Badge label={kind} tone={badgeTone[entry.kind]} />
    </View>
  );
}

function EmptyCard({ message }: { message: string }) {
  return (
    <View style={styles.card}>
      <AppText color="textMuted">{message}</AppText>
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
    gap: spacing.md,
  },
  heading: {
    paddingHorizontal: spacing.xs,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
  },
  cycleHeader: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    columnGap: spacing.md,
  },
  cycleBars: {
    flexDirection: 'row',
    gap: spacing.xs,
    marginTop: spacing.md,
  },
  cycleBar: {
    flex: 1,
    height: sizes.progressBar,
    borderRadius: radius.pill,
    backgroundColor: colors.primarySoft,
  },
  cycleBarCurrent: {
    backgroundColor: colors.alert,
  },
  stats: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  stat: {
    flexGrow: 1,
    paddingVertical: spacing.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    columnGap: spacing.md,
    marginTop: spacing.lg,
    paddingHorizontal: spacing.xs,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    minHeight: sizes.touchTarget,
    paddingVertical: spacing.md,
  },
  rowText: {
    flex: 1,
    gap: spacing.xxs,
  },
  status: {
    width: sizes.statusIndicator,
    height: sizes.statusIndicator,
    borderRadius: radius.pill,
    borderWidth: 2,
    borderColor: colors.separator,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusDone: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  strikethrough: {
    textDecorationLine: 'line-through',
  },
});
