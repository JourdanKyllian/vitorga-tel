import { HomeScreen, type HomeData } from '@/screens/home-screen';

const emptyHome: HomeData = {
  vineStage: null,
  interventionCount: 0,
  parcelCount: 0,
  morningLowCelsius: null,
  tasks: [],
  recentEntries: [],
};

// `require` sous `__DEV__` plutôt qu'un import : en production, la branche est retirée
// et le module de démonstration n'entre pas dans le bundle.
const data: HomeData = __DEV__
  ? (require('@/dev/demo-data') as typeof import('@/dev/demo-data')).demoHome
  : emptyHome;

export default function HomeRoute() {
  return <HomeScreen data={data} />;
}
