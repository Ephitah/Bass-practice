// Seed data — gives the dashboard something real to look at on first load.
export const seedSongs = [
  { id: "s1", title: "Portrait of Tracy", artist: "Jaco Pastorius", status: "mastered", bpm: 96, key: "harmonics" },
  { id: "s2", title: "Come Together", artist: "The Beatles", status: "mastered", bpm: 82, key: "D" },
  { id: "s3", title: "Schism", artist: "Tool", status: "practicing", bpm: 100, key: "C#" },
  { id: "s4", title: "Teen Town", artist: "Weather Report", status: "practicing", bpm: 190, key: "Eb" },
  { id: "s5", title: "Higher Ground", artist: "Red Hot Chili Peppers", status: "practicing", bpm: 110, key: "F#" },
  { id: "s6", title: "Donna Lee", artist: "Charlie Parker (bass study)", status: "learning", bpm: 160, key: "Ab" },
  { id: "s7", title: "Bags Groove", artist: "Miles Davis", status: "learning", bpm: 120, key: "F" },
  { id: "s8", title: "The Chicken", artist: "Jaco Pastorius / Pee Wee Ellis", status: "learning", bpm: 108, key: "F" },
];

// Generates practice sessions across the last ~10 weeks so the heatmap
// and charts have a realistic, slightly-uneven shape on first load.
export function generateSeedSessions() {
  const sessions = [];
  const today = new Date();
  const focusAreas = ["Technique", "Repertoire", "Improvisation", "Sight-reading", "Groove & timing"];
  let id = 0;
  for (let d = 69; d >= 0; d--) {
    const date = new Date(today);
    date.setDate(date.getDate() - d);
    const roll = Math.random();
    // Skip some days entirely (realistic practice gaps)
    if (roll < 0.32) continue;
    const sessionsToday = roll > 0.85 ? 2 : 1;
    for (let n = 0; n < sessionsToday; n++) {
      id += 1;
      sessions.push({
        id: `seed-${id}`,
        date: date.toISOString().slice(0, 10),
        durationMinutes: [15, 20, 30, 30, 45, 60][Math.floor(Math.random() * 6)],
        focus: focusAreas[Math.floor(Math.random() * focusAreas.length)],
        songId: seedSongs[Math.floor(Math.random() * seedSongs.length)].id,
        tempo: 80 + Math.floor(Math.random() * 100),
      });
    }
  }
  return sessions;
}
