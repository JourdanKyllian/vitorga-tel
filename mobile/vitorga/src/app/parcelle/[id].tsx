import { useLocalSearchParams } from 'expo-router';

import { ParcelScreen } from '@/screens/parcel-screen';

// Voir `(tabs)/index.tsx` : le module de démonstration n'entre pas dans le bundle de production.
const demo = __DEV__ ? (require('@/dev/demo-data') as typeof import('@/dev/demo-data')) : null;

export default function ParcelRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <ParcelScreen parcel={demo?.findDemoParcel(id) ?? null} />;
}
