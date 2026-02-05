import { describe, it, expect, beforeEach, vi } from 'vitest';
import * as Vuex from 'vuex';
import { useGameState } from '@/composables/useGameState';
import { createMockStore, createMockRace, createMockHorse } from '../helpers/mockStore';
import type { Store } from 'vuex';
import type { RootState } from '@/store/types';

describe('useGameState', () => {
  let mockStore: Store<RootState>;

  beforeEach(() => {
    mockStore = createMockStore();
    // Spy on useStore to return our mockStore
    vi.spyOn(Vuex, 'useStore').mockReturnValue(mockStore);
  });

  describe('computed properties from store', () => {
    it('should return currentRace from store', () => {
      const race = createMockRace({ round: 1 });
      mockStore = createMockStore({
        races: {
          schedule: [race],
          currentRound: 1,
        },
      });

      // Update the spy to return the new store
      vi.spyOn(Vuex, 'useStore').mockReturnValue(mockStore);

      const { currentRace } = useGameState();
      expect(currentRace.value).toEqual(race);
    });

    it('should return null for currentRace when no race matches current round', () => {
      mockStore = createMockStore({
        races: {
          schedule: [],
          currentRound: 1,
        },
      });

      const { currentRace } = useGameState();
      expect(currentRace.value).toBeNull();
    });

    it('should return racingHorses from store', () => {
      const horses = [createMockHorse({ id: 'h1' }), createMockHorse({ id: 'h2' })];
      mockStore = createMockStore({
        horses: {
          racingHorses: horses,
        },
      });

      // Update the spy to return the new store
      vi.spyOn(Vuex, 'useStore').mockReturnValue(mockStore);

      const { racingHorses } = useGameState();
      expect(racingHorses.value).toEqual(horses);
    });

    it('should return schedule from store', () => {
      const schedule = [createMockRace({ round: 1 }), createMockRace({ round: 2 })];
      mockStore = createMockStore({
        races: {
          schedule,
        },
      });

      // Update the spy to return the new store
      vi.spyOn(Vuex, 'useStore').mockReturnValue(mockStore);

      const { schedule: scheduleRef } = useGameState();
      expect(scheduleRef.value).toEqual(schedule);
    });

    it('should return completedRaces from store', () => {
      const completedRace = createMockRace({ round: 1, status: 'completed' });
      const pendingRace = createMockRace({ round: 2, status: 'pending' });
      mockStore = createMockStore({
        races: {
          schedule: [completedRace, pendingRace],
        },
      });

      // Update the spy to return the new store
      vi.spyOn(Vuex, 'useStore').mockReturnValue(mockStore);

      const { completedRaces } = useGameState();
      expect(completedRaces.value).toEqual([completedRace]);
    });
  });

  describe('canStartOrPauseRace', () => {
    it('should return true when currentRace exists and not all races completed', () => {
      const race = createMockRace({ round: 1 });
      mockStore = createMockStore({
        races: {
          schedule: [race],
          currentRound: 1,
        },
      });

      // Update the spy to return the new store
      vi.spyOn(Vuex, 'useStore').mockReturnValue(mockStore);

      const { canStartOrPauseRace } = useGameState();
      expect(canStartOrPauseRace.value).toBe(true);
    });

    it('should return false when currentRace is null', () => {
      mockStore = createMockStore({
        races: {
          schedule: [],
          currentRound: 1,
        },
      });

      // Update the spy to return the new store
      vi.spyOn(Vuex, 'useStore').mockReturnValue(mockStore);

      const { canStartOrPauseRace } = useGameState();
      expect(canStartOrPauseRace.value).toBe(false);
    });

    it('should return false when all races are completed', () => {
      const race = createMockRace({ round: 1 });
      mockStore = createMockStore({
        races: {
          schedule: [race],
          currentRound: 7, // Beyond total rounds
        },
      });

      // Update the spy to return the new store
      vi.spyOn(Vuex, 'useStore').mockReturnValue(mockStore);

      const { canStartOrPauseRace } = useGameState();
      expect(canStartOrPauseRace.value).toBe(false);
    });
  });

  describe('canReset', () => {
    it('should return true when race has started (status not pending)', () => {
      const race = createMockRace({ round: 1, status: 'running' });
      mockStore = createMockStore({
        races: {
          schedule: [race],
          currentRound: 1,
        },
      });

      // Update the spy to return the new store
      vi.spyOn(Vuex, 'useStore').mockReturnValue(mockStore);

      const { canReset } = useGameState();
      expect(canReset.value).toBe(true);
    });

    it('should return true when there are completed races', () => {
      const completedRace = createMockRace({ round: 1, status: 'completed' });
      const currentRace = createMockRace({ round: 2, status: 'pending' });
      mockStore = createMockStore({
        races: {
          schedule: [completedRace, currentRace],
          currentRound: 2,
        },
      });

      // Update the spy to return the new store
      vi.spyOn(Vuex, 'useStore').mockReturnValue(mockStore);

      const { canReset } = useGameState();
      expect(canReset.value).toBe(true);
    });
  });
});
