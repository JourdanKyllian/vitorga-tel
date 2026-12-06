import { useState } from 'react';

import { ParcelsScreen, type ParcelSummary } from '@/screens/parcels-screen';

// Voir `(tabs)/index.tsx` : le module de démonstration n'entre pas dans le bundle de production.
const parcels: ParcelSummary[] = __DEV__
  ? (require('@/dev/demo-data') as typeof import('@/dev/demo-data')).demoParcelSummaries
  : [];

export default function ParcelsRoute() {
  const [query, setQuery] = useState('');
  // Filtrage en mémoire pendant l'étape A ; il passera dans la requête SQLite (S5-04).
  const needle = query.trim().toLowerCase();
  const visible = needle
    ? parcels.filter((parcel) =>
        [parcel.name, parcel.grapeVariety, String(parcel.number)].some((value) =>
          value.toLowerCase().includes(needle),
        ),
      )
    : parcels;
  return <ParcelsScreen parcels={visible} query={query} onQueryChange={setQuery} />;
}
