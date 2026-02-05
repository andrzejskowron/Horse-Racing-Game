export interface Horse {
  id: string;
  name: string;
  color: string;           // Unique color
  condition: number;       // 1-100
  currentPosition: number; // In race (0-100 percentage)
  raceHistory: number[];   // Win counts per round
}

export interface HorsesState {
  allHorses: Horse[];      // 20 horses total
  racingHorses: Horse[];   // 10 horses in current race
}

