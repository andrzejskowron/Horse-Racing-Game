import type { Horse } from '@/types/Horse';
import { HORSE_COLORS, MIN_CONDITION, MAX_CONDITION } from '@/constants/horseConfig';

function generateId(): string {
  return `horse-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

function generateHorseName(): string {
  const firstNames = [
    'Blizbor', 'Petit', 'Senlis', 'Clyde', 'Noir',
    'Streak', 'Nel', 'Perlios', 'Colonius', 'Sophist',
    'Limlight', 'Dacinni', 'Skarbie', 'Algoritm', 'Quibou',
    'Lex', 'Zika', 'Donnia', 'Inferia', 'Tarpan'
  ];
  const lastNames = [
    'Anator', 'Gryphon', 'Donkasters', 'Kaboom', 'Stellarmasterpiece',
    'Intuitive', 'Nightmax', 'Powerdjoker', 'Goldlily', 'Savagestorm',
    'Espresso', 'Dominique', 'Goodgift', 'Weddingring', 'Ivagrey',
    'Nottimagiche', 'Orinocoflow', 'Szachrajka', 'Timemaster', 'Dařbuján'
  ];

  const first = firstNames[Math.floor(Math.random() * firstNames.length)];
  const last = lastNames[Math.floor(Math.random() * lastNames.length)];

  return `${first} ${last}`;
}

function getRandomCondition(): number {
  return Math.floor(Math.random() * (MAX_CONDITION - MIN_CONDITION + 1)) + MIN_CONDITION;
}

export function generateHorses(count: number): Horse[] {
  // Input validation
  if (!Number.isInteger(count)) {
    throw new Error(`Invalid horse count: ${count}. Must be an integer.`);
  }

  if (count < 1 || count > 100) {
    throw new Error(`Invalid horse count: ${count}. Must be between 1 and 100.`);
  }

  const horses: Horse[] = [];
  const usedNames = new Set<string>();

  for (let i = 0; i < count; i++) {
    let name = generateHorseName();

    // Ensure unique names
    while (usedNames.has(name)) {
      name = generateHorseName();
    }
    usedNames.add(name);

    horses.push({
      id: generateId(),
      name,
      color: HORSE_COLORS[i % HORSE_COLORS.length],
      condition: getRandomCondition(),
      currentPosition: 0,
      raceHistory: [],
    });
  }

  return horses;
}

export function selectRandomHorses(horses: Horse[], count: number): Horse[] {
  // Input validation
  if (!Array.isArray(horses)) {
    throw new Error('Invalid horses parameter: must be an array.');
  }

  if (!Number.isInteger(count)) {
    throw new Error(`Invalid count: ${count}. Must be an integer.`);
  }

  if (count < 1) {
    throw new Error(`Invalid count: ${count}. Must be at least 1.`);
  }

  if (count > horses.length) {
    throw new Error(`Invalid count: ${count}. Cannot select more horses (${count}) than available (${horses.length}).`);
  }

  const shuffled = [...horses].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count).map(horse => ({
    ...horse,
    currentPosition: 0,
  }));
}
