import { vi } from 'vitest';
import { createStore, type Store } from 'vuex';
import type { Horse } from '@/types/Horse';
import type { Race } from '@/types/Race';
import type { GameState } from '@/types/GameState';
import type { RootState } from '@/store/types';

interface HorsesState {
  allHorses: Horse[];
  racingHorses: Horse[];
}

interface RacesState {
  schedule: Race[];
  currentRound: number;
  allRounds: Race[];
}

export interface MockStoreOptions {
  horses?: Partial<{
    allHorses: Horse[];
    racingHorses: Horse[];
    horseStartingPositions: Record<string, number>;
  }>;
  races?: Partial<{
    schedule: Race[];
    currentRound: number;
    allRounds: Race[];
  }>;
  game?: Partial<GameState>;
}

export function createMockStore(options: MockStoreOptions = {}): Store<RootState> {
  const defaultHorses: Horse[] = [];
  const defaultRaces: Race[] = [];

  const store = createStore<RootState>({
    modules: {
      horses: {
        namespaced: true,
        state: {
          allHorses: options.horses?.allHorses || defaultHorses,
          racingHorses: options.horses?.racingHorses || defaultHorses,
        },
        getters: {
          allHorses: (state: HorsesState) => state.allHorses,
          racingHorses: (state: HorsesState) => state.racingHorses,
          getHorseById: (state: HorsesState) => (id: string) => {
            return state.allHorses.find((h: Horse) => h.id === id);
          },
          horseStartingPositions: () => options.horses?.horseStartingPositions || {},
        },
        actions: {
          updateHorsePosition: vi.fn(),
          resetRacePositions: vi.fn(),
          initializeHorses: vi.fn(),
          selectRacingHorses: vi.fn(),
          resetAll: vi.fn(),
        },
      },
      races: {
        namespaced: true,
        state: {
          schedule: options.races?.schedule || defaultRaces,
          currentRound: options.races?.currentRound || 1,
          allRounds: options.races?.allRounds || defaultRaces,
        },
        getters: {
          currentRace: (state: RacesState) => {
            return state.schedule.find((r: Race) => r.round === state.currentRound) || null;
          },
          allRacesCompleted: (state: RacesState) => {
            return state.currentRound > 6;
          },
          schedule: (state: RacesState) => state.schedule,
          completedRaces: (state: RacesState) => {
            return state.schedule.filter((r: Race) => r.status === 'completed');
          },
        },
        actions: {
          generateSchedule: vi.fn(),
          setCurrentRound: vi.fn(),
          startRace: vi.fn(),
          completeRace: vi.fn(),
          clearResults: vi.fn(),
          resetAll: vi.fn(),
        },
      },
      game: {
        namespaced: true,
        state: {
          status: options.game?.status || 'idle',
          totalRounds: options.game?.totalRounds || 6,
          completedRounds: options.game?.completedRounds || 0,
          pausedElapsedTime: options.game?.pausedElapsedTime || null,
          savedHorsePositions: options.game?.savedHorsePositions || {},
          savedHorseRaceStates: options.game?.savedHorseRaceStates || null,
        },
        getters: {
          gameStatus: (state: GameState) => state.status,
          pausedElapsedTime: (state: GameState) => state.pausedElapsedTime,
          savedHorsePositions: (state: GameState) => state.savedHorsePositions,
          savedHorseRaceStates: (state: GameState) => state.savedHorseRaceStates,
        },
        actions: {
          setStatus: vi.fn(),
          incrementRound: vi.fn(),
          resetGame: vi.fn(),
          savePauseState: vi.fn(),
          clearPauseState: vi.fn(),
        },
      },
    },
  });

  // Add a mock dispatch function that can be tracked
  // Using type assertion through unknown due to Vitest mock type incompatibility with Vuex Dispatch
  const originalDispatch = store.dispatch;
  store.dispatch = vi.fn((...args: Parameters<typeof originalDispatch>) =>
    originalDispatch(...args)
  ) as unknown as typeof store.dispatch;

  return store;
}

export function createMockHorse(overrides: Partial<Horse> = {}): Horse {
  return {
    id: 'horse-1',
    name: 'Test Horse',
    color: '#FF0000',
    condition: 50,
    currentPosition: 0,
    raceHistory: [],
    ...overrides,
  };
}

export function createMockRace(overrides: Partial<Race> = {}): Race {
  return {
    id: 'race-1',
    round: 1,
    distance: 1200,
    status: 'pending',
    startTime: 0,
    results: [],
    participants: [],
    ...overrides,
  };
}
