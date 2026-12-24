// name, Steam app id, category numbers, balance bonus (keeps the odds even)
const GAMES = [
  ["The Last of Us", 1888930, "1 2 3 6 10"],
  ["Hollow Knight: Silksong", 1030300, "1 2 3 5 6 7 8 15"],
  ["Slay the Spire 2", 2868840, "6 7 9 11"],
  ["Elden Ring", 1245620, "1 2 5 6 8 10 12 15 16"],
  ["Outer Wilds", 753640, "1 5 6 7 9 17"],
  ["The Witcher 3", 292030, "1 2 5 6 10 12 16"],
  ["BioShock", 409710, "1 3 5 6 17"],
  ["Cairn", 1588550, "7 13 18"],
  ["Queen’s Domain", 1799840, "7 8"],
  ["Sovereign Tower", 4113940, "4 7 12 13 19"],
  ["Corsair Cove", 1368140, "9 11 13 19"],
  ["God of War", 1593500, "1 2 4 6 10 14g"],
  ["Dredge", 1562430, "3 7 13 18"],
  ["Final Fantasy VII Remake Intergrade", 1462040, "1 2 4 6 10 14f"],
].map(([title, id, tags]) => ({ title, id, tags: tags.split(" ") }));

const BONUS = [0.4405, 0.0886, -0.0516, -0.1529, -0.1391, 0.1054, 0.124, 0.0029, 0.2999, -0.2454, -0.6862, 0.1401, -0.0054, 0.0792];

// Rare categories say more about a game than common ones.
const WEIGHT = {};
GAMES.forEach(g => g.tags.forEach(t => (WEIGHT[t] = (WEIGHT[t] || 0) + 1)));
for (const t in WEIGHT) WEIGHT[t] = 1 / Math.sqrt(WEIGHT[t]);

// How well each game matches the answers, adjusted for its number of categories.
function matchScores(answers) {
  const picked = answers.flatMap((a, i) => QUESTIONS[i].answers[a].tags);
  return GAMES.map(g =>
    picked.reduce((sum, t) => sum + (g.tags.includes(t) ? WEIGHT[t] : 0), 0) / Math.sqrt(g.tags.length));
}

// Always returns exactly one game, and the same one for the same answers.
function pickGame(answers, scores, bonus) {
  const totals = scores.map((s, i) => s + (bonus[i] || 0));
  const best = Math.max(...totals);
  const tied = totals.flatMap((s, i) => (best - s < 1e-9 ? [i] : []));
  const seed = answers.reduce((h, a) => (h * 31 + a + 1) % 100003, 7);
  return tied[seed % tied.length];
}

function getResult(answers) {
  return GAMES[pickGame(answers, matchScores(answers), BONUS)];
}
