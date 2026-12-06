// Données de démonstration de l'étape A (décision D-13), chargées uniquement en
// développement. Elles disparaissent quand les écrans lisent SQLite (étape B).
import type { HomeData } from '@/screens/home-screen';
import type { ParcelDetail } from '@/screens/parcel-screen';
import type { ParcelSummary } from '@/screens/parcels-screen';

function daysAgoAt(days: number, hours: number, minutes: number) {
  const date = new Date();
  date.setDate(date.getDate() - days);
  date.setHours(hours, minutes, 0, 0);
  return date;
}

export const demoHome: HomeData = {
  vineStage: 'pruning',
  interventionCount: 42,
  parcelCount: 15,
  morningLowCelsius: -2,
  tasks: [
    { id: 'demo-task-1', title: 'Taille d’hiver', parcelNumber: 93, assignee: 'Équipe A', done: false },
    { id: 'demo-task-2', title: 'Réparer le palissage', parcelNumber: 137, assignee: 'Karim', done: false },
    { id: 'demo-task-3', title: 'Relevé de gel', parcelNumber: 88, assignee: 'Jean', done: true },
  ],
  recentEntries: [
    {
      id: 'demo-entry-1',
      kind: 'intervention',
      title: 'Traitement au cuivre',
      parcelNumber: 91,
      author: 'Jean',
      recordedAt: daysAgoAt(0, 10, 30),
    },
    {
      id: 'demo-entry-2',
      kind: 'note',
      title: 'Gelée blanche en bas de parcelle',
      parcelNumber: 88,
      author: 'Marie',
      recordedAt: daysAgoAt(0, 9, 15),
    },
    {
      id: 'demo-entry-3',
      kind: 'problem',
      title: 'Fil de palissage cassé',
      parcelNumber: 137,
      author: 'Karim',
      recordedAt: daysAgoAt(1, 16, 40),
    },
  ],
};

// Historiques triés du plus récent au plus ancien, comme les renverra la requête SQLite.
const demoParcels: ParcelDetail[] = [
  {
    id: 'demo-parcel-88',
    number: 88,
    name: 'Clos Saint-Martin',
    grapeVariety: 'Grolleau gris',
    areaHectares: 4.2,
    history: [
      { id: 'demo-h-88-1', title: 'Relevé de gel', author: 'Jean', date: daysAgoAt(0, 8, 0) },
      { id: 'demo-h-88-2', title: 'Vérification de l’attachage', author: 'Jean', date: new Date(2026, 5, 18) },
      { id: 'demo-h-88-3', title: 'Contrôle de l’irrigation', author: 'Marie', date: new Date(2026, 4, 26) },
    ],
  },
  {
    id: 'demo-parcel-91',
    number: 91,
    name: 'Les Graves',
    grapeVariety: 'Chenin blanc',
    areaHectares: 2.8,
    history: [
      { id: 'demo-h-91-1', title: 'Traitement au cuivre', author: 'Jean', date: daysAgoAt(0, 10, 30) },
    ],
  },
  {
    id: 'demo-parcel-93',
    number: 93,
    name: 'Coteau des Roches',
    grapeVariety: 'Cabernet franc',
    areaHectares: 3.1,
    history: [
      { id: 'demo-h-93-1', title: 'Taille d’hiver, rangs 1 à 40', author: 'Équipe A', date: daysAgoAt(1, 8, 0) },
    ],
  },
  {
    id: 'demo-parcel-135',
    number: 135,
    name: 'Les Noues',
    grapeVariety: 'Chardonnay',
    areaHectares: 2.2,
    history: [
      { id: 'demo-h-135-1', title: 'Broyage des sarments', author: 'Karim', date: new Date(2026, 10, 30) },
      { id: 'demo-h-135-2', title: 'Vendanges', author: 'Équipe A', date: new Date(2026, 9, 2) },
    ],
  },
  {
    id: 'demo-parcel-137',
    number: 137,
    name: 'La Butte',
    grapeVariety: 'Sauvignon',
    areaHectares: 1.6,
    history: [],
  },
  {
    id: 'demo-parcel-140',
    number: 140,
    name: 'Les Perrières',
    grapeVariety: 'Pineau d’Aunis',
    areaHectares: 2.4,
    history: [
      { id: 'demo-h-140-1', title: 'Rognage', author: 'Jean', date: new Date(2026, 6, 12) },
    ],
  },
];

export const demoParcelSummaries: ParcelSummary[] = demoParcels.map(({ history, ...parcel }) => ({
  ...parcel,
  lastIntervention: history[0] ? { title: history[0].title, date: history[0].date } : null,
}));

export function findDemoParcel(id: string) {
  return demoParcels.find((parcel) => parcel.id === id) ?? null;
}
