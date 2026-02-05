import type { HorsesState } from '@/types/Horse';
import type { RacesState } from '@/types/Race';
import type { GameState } from '@/types/GameState';

export interface RootState {
  horses: HorsesState;
  races: RacesState;
  game: GameState;
}

