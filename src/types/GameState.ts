import type { HorseRaceState } from '@/services/raceSimulator';

export interface GameState {
  status: 'idle' | 'ready' | 'racing' | 'paused' | 'completed';
  totalRounds: number;
  completedRounds: number;
  pausedElapsedTime: number | null; // Stores elapsed time when race is paused
  savedHorsePositions: Record<string, number>; // Stores horse positions when paused
  savedHorseRaceStates: HorseRaceState[] | null; // Stores horse speeds and finish states when paused
}
