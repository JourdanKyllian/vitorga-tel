import { TabList, TabSlot, TabTrigger, Tabs } from 'expo-router/ui';

import { fr } from '@/i18n/fr';
import { TabBar, TabBarButton } from '@/ui/tab-bar';

export default function TabsLayout() {
  return (
    <Tabs>
      <TabSlot />
      <TabList asChild>
        <TabBar>
          <TabTrigger name="home" href="/" asChild>
            <TabBarButton
              label={fr.tabs.home}
              icon={{ ios: 'house', android: 'home', web: 'home' }}
            />
          </TabTrigger>
          <TabTrigger name="parcels" href="/parcelles" asChild>
            <TabBarButton
              label={fr.tabs.parcels}
              icon={{ ios: 'map', android: 'map', web: 'map' }}
            />
          </TabTrigger>
          <TabTrigger name="journal" href="/journal" asChild>
            <TabBarButton
              label={fr.tabs.journal}
              icon={{ ios: 'doc.text', android: 'description', web: 'description' }}
            />
          </TabTrigger>
          <TabTrigger name="profile" href="/profil" asChild>
            <TabBarButton
              label={fr.tabs.profile}
              icon={{ ios: 'person', android: 'person', web: 'person' }}
            />
          </TabTrigger>
        </TabBar>
      </TabList>
    </Tabs>
  );
}
