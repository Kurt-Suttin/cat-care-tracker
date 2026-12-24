export interface HistoryItem {
  type: 'vaccine' | 'test' | 'treatment' | 'weight' | 'note';
  name: string;
  date: string;
  status: string;
  nextDue?: string;
  details?: string;
}

export interface Cat {
  name: string;
  image: string;
  sex: string;
  dob: string;
  breed: string;
  coloring: string;
  history: HistoryItem[];
}

export const CATS: Cat[] = [
  {
    name: 'Athena',
    image: 'images/athena.png',
    sex: 'Female, spayed',
    dob: '2025-10-06',
    breed: 'Domestic Short Hair',
    coloring: 'Grey Tabby',
    history: [
      { type: 'note', name: 'Arrived at shelter', date: '2026-01-28', status: 'Recorded' },
      { type: 'weight', name: '4.44 lb', date: '2026-01-28', status: 'Recorded' },
      { type: 'vaccine', name: 'Rabies', date: '2026-01-28', status: 'Given', nextDue: '2027-01-28' },
      { type: 'vaccine', name: 'FVRCP', date: '2026-01-28', status: 'Given' },
      { type: 'vaccine', name: 'FVRCP', date: '2026-02-11', status: 'Booster given', nextDue: '2027-02-10' },
      { type: 'test', name: 'FIV', date: '2026-01-28', status: 'Negative' },
      { type: 'test', name: 'FeLV', date: '2026-01-28', status: 'Negative' },
      { type: 'test', name: 'Ringworm screening', date: '2026-01-28', status: 'Negative' },
      { type: 'treatment', name: 'B-12 injection', date: '2026-01-28', status: 'Completed' },
      { type: 'treatment', name: 'Strongid-T dewormer', date: '2026-01-28', status: 'Completed' },
      { type: 'treatment', name: 'Selarid', date: '2026-01-28', status: 'Completed' },
      { type: 'treatment', name: 'Strongid-T dewormer', date: '2026-02-11', status: 'Completed' },
      { type: 'treatment', name: 'Selarid', date: '2026-02-25', status: 'Active' },
    ],
  },
  {
    name: 'Zeus',
    image: 'images/zeus.png',
    sex: 'Male, neutered 2025-06-24',
    dob: '2025-03-26',
    breed: 'Domestic Short Hair',
    coloring: 'Black and White',
    history: [
      { type: 'note', name: 'Adopted', date: '2025-07-06', status: 'Recorded' },
      { type: 'weight', name: '11.01 lb', date: '2026-06-17', status: 'Recorded' },
      { type: 'vaccine', name: 'Rabies', date: '2025-06-18', status: 'Superseded' },
      { type: 'vaccine', name: 'FVRCP', date: '2025-06-18', status: 'Superseded' },
      { type: 'vaccine', name: 'FVRCP', date: '2025-07-02', status: 'Superseded' },
      { type: 'vaccine', name: 'Rabies', date: '2026-05-22', status: 'Given', nextDue: '2029-05-22' },
      { type: 'vaccine', name: 'FVRCP', date: '2026-05-22', status: 'Given', nextDue: '2029-05-22' },
      { type: 'test', name: 'FIV', date: '2025-06-04', status: 'Negative' },
      { type: 'test', name: 'FeLV', date: '2025-06-04', status: 'Negative' },
      { type: 'test', name: 'Ringworm screening', date: '2025-06-04', status: 'Negative' },
      { type: 'test', name: 'Coccidiosis', date: '2025-07-14', status: 'Positive' },
      { type: 'test', name: 'Giardia', date: '2025-07-20', status: 'Negative' },
      { type: 'treatment', name: 'Strongid-T', date: '2025-06-02', status: 'Given' },
      { type: 'treatment', name: 'Strongid-T', date: '2025-06-16', status: 'Given' },
      { type: 'treatment', name: 'B-12', date: '2025-06-04', status: 'Given' },
      { type: 'treatment', name: 'Capstar (flea)', date: '2025-06-04', status: 'Given' },
      { type: 'treatment', name: 'Cestex', date: '2025-06-04', status: 'Given' },
      { type: 'treatment', name: 'Ponazuril', date: '2025-06-04', status: 'Given' },
      { type: 'treatment', name: 'Selarid', date: '2025-06-04', status: 'Given' },
      { type: 'treatment', name: 'Spay', date: '2025-06-24', status: 'Recorded', details: 'Listed as spay in the supplied record; sex is recorded as male, neutered.' },
      { type: 'treatment', name: 'Selarid', date: '2025-07-02', status: 'Completed' },
      { type: 'treatment', name: 'Selarid', date: '2025-07-30', status: 'Active' },
      { type: 'treatment', name: 'Albon 50mg', date: '2025-07-14', status: 'Given', details: 'For coccidiosis; 10-day course.' },
      { type: 'treatment', name: 'Pro-Pectalin', date: '2025-07-20', status: 'Given', details: 'Anti-diarrhea; 3-day course.' },
      { type: 'note', name: 'Diarrhea with blood', date: '2025-07-27', status: 'Open', details: 'About three weeks of diarrhea with blood. The vet discussed a fecal retest, prescription GI food, probiotics, and metronidazole. No outcome is recorded.' },
    ],
  },
];
