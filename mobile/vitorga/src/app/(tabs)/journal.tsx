import { fr } from '@/i18n/fr';
import { AppText } from '@/ui/app-text';
import { Screen } from '@/ui/screen';

export default function JournalScreen() {
  return (
    <Screen>
      <AppText variant="title" accessibilityRole="header">
        {fr.journal.title}
      </AppText>
    </Screen>
  );
}
