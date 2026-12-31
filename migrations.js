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
    ] },
    { id: '2026-12-28-weighted-dip', ops: [
      // Dips on 28 Dec were body weight dips with added weight, logged as Tricep Dip Machine at 86 kg in total.
      { op: 'append', sheet: 'Exercises', unless: [['Exercise', '=', 'Weighted Dip']], rows: [{ Exercise: 'Weighted Dip', Type: 'Weighted', 'Load factor': 1, Equipment: 'Plates (total)', 'Increment (kg)': 2.5, Settings: '', 'Rest (s)': '' }] },
      { op: 'update', sheet: 'Log', where: [['Exercise', '=', 'Tricep Dip Machine'], ['Date', '=', '2026-12-28']], set: { Exercise: 'Weighted Dip', 'Weight (kg)': 9.3 } }
    ] }
    ,
    { id: '2026-12-31-longer-rests', ops: ['Chest Press Machine', 'Narrow Grip Lat Pulldown', 'Chest Supported Wide Grip Row Machine', 'Shoulder Press Machine']
      // 2 minutes rest on the heavy compound moves, so sets 2 and 3 keep up with set 1.
      .map(ex => ({ op: 'update', sheet: 'Exercises', where: [['Exercise', '=', ex]], set: { 'Rest (s)': 120 } })) },
    { id: '2026-12-31-preacher-rest', ops: [{ op: 'update', sheet: 'Exercises', where: [['Exercise', '=', 'Preacher Curl Machine']], set: { 'Rest (s)': 90 } }] }
  ];
  // Logged sets to take out of the Log tab once, by Set ID (sent like a set you delete in the app).
  root.SET_REMOVALS = [
    // 30 Dec: Cable Straight Arm Pulldown was ticked twice; the three quick ticks at 08:38 go, the sets from 08:41 to 08:45 stay.
    { id: '2026-12-30-straight-arm-twice', exercise: 'Cable Straight Arm Pulldown', date: '2026-12-30', day: 'Back / Rear Delts',
      sets: ['2a11c30a-bf0f-41db-a097-471e276410de', '8303872b-b3e1-41af-8819-090b5749ecb9', '4ebc51eb-3a10-493e-a57f-729113345e54'] }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
