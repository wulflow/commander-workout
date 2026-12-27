// Sheet changes the app sends to the script once (the script remembers each id).
// Add new ones at the end with a new id; never change or remove one that has run.
// ops: update (where, set, strip), append (rows, unless), addColumn (header), setting (label, value, note).
(function (root) {
  const altLegs = (ex, sets, target, load, range) => ({ Day: 'Legs (Alt)', Exercise: ex, Sets: sets, 'Rep target': target, 'Load factor': load,
    'Rep range': range, 'Reps (last)': '', 'Weight kg (last)': '', 'Duration s (last)': 0, 'Distance m (last)': 0, Superset: '' });
  root.MIGRATIONS = [
    { id: '2026-12-legs-alt', ops: [
      // The away leg sessions up to 27 Dec become the regular alternative day.
      { op: 'update', sheet: 'Log', where: [['Day', '=', 'Away · Legs'], ['Date', '<=', '2026-12-27']], set: { Day: 'Legs (Alt)' }, strip: { Note: 'Away' } },
      // The alternative day on the Routine tab, as done on 27 Dec.
      { op: 'append', sheet: 'Routine', unless: [['Day', '=', 'Legs (Alt)']], rows: [
        Object.assign(altLegs('Dumbbell Bulgarian Split Squat', 3, 12, 2, '8 to 12'), { Order: 1 }),
        Object.assign(altLegs('Standing Calf Raise', 3, 20, 1, '15 to 20'), { Order: 2 }),
        Object.assign(altLegs('Leg Extension', 3, 12, 1, '8 to 12'), { Order: 3 }),
        Object.assign(altLegs('Seated Leg Curl', 3, 12, 1, '8 to 12'), { Order: 4 }),
        Object.assign(altLegs('Cable Glute Kickback', 3, 15, 1, '12 to 15'), { Order: 5 }),
        Object.assign(altLegs('Pallof Press', 3, 15, 1, '12 to 15'), { Order: 6 }),
        Object.assign(altLegs('Leg Press', 3, 15, 1, '12 to 15'), { Order: 7 })
      ] }
    ] },
    { id: '2026-12-three-sets', ops: [
      // Rep ranges stay as in the TG Coaching plan; every exercise gets 3 sets instead of 2.
      { op: 'update', sheet: 'Routine', where: [['Exercise', '!=', ''], ['Sets', '=', '2']], set: { Sets: 3 } }
    ] }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
