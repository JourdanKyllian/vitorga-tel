// Données de démonstration de l'étape A (décision D-13), chargées uniquement en
// développement. Elles disparaissent quand les écrans lisent SQLite (étape B).
import type { HomeData } from '@/screens/home-screen';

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
