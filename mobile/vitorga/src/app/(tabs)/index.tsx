import { fr } from '@/i18n/fr';
import { AppText } from '@/ui/app-text';
import { Screen } from '@/ui/screen';

export default function HomeScreen() {
  return (
    <Screen>
      <AppText variant="title" accessibilityRole="header">
        {fr.home.title}
      </AppText>
    </Screen>
  );
}
