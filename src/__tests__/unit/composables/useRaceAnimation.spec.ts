import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest';
import { ref, type Ref } from 'vue';
import * as Vuex from 'vuex';
import { useRaceAnimation } from '@/composables/useRaceAnimation';
import { createMockStore, createMockRace, createMockHorse } from '../helpers/mockStore';
import type { Store } from 'vuex';
import type { RootState } from '@/store/types';
import type { Horse } from '@/types/Horse';
import type { Race } from '@/types/Race';
import type { HorseRaceState } from '@/services/raceSimulator';

// Mock the raceSimulator module
vi.mock('@/services/raceSimulator', () => ({
  generateHorseRaceStates: vi.fn((horses: Horse[]) =>
    horses.map((h) => ({
      horseId: h.id,
      speed: 15,
      finished: false,
      finishTime: null,
    }))
  ),
  generateRaceResults: vi.fn((states: HorseRaceState[], horses: Horse[]) =>
    states.map((state, index: number) => ({
      horseId: state.horseId,
      horseName: horses.find((h) => h.id === state.horseId)?.name || 'Unknown',
      position: index + 1,
      time: state.finishTime || 5000,
    }))
  ),
  calculateHorsePosition: vi.fn((speed: number, elapsed: number, distance: number) => {
    const distanceCovered = (speed * elapsed) / 1000;
    return Math.min((distanceCovered / distance) * 100, 100);
  }),
}));

describe('useRaceAnimation', () => {
  let mockStore: Store<RootState>;
  let racingHorses: Ref<Horse[]>;
  let currentRace: Ref<Race>;
  let isRacing: Ref<boolean>;

  beforeEach(() => {
    vi.useFakeTimers();
    mockStore = createMockStore();
    racingHorses = ref([
      createMockHorse({ id: 'h1', name: 'Horse 1' }),
      createMockHorse({ id: 'h2', name: 'Horse 2' }),
    ]);
    currentRace = ref(createMockRace({ round: 1, distance: 1200 }));
    isRacing = ref(false);

    // Spy on useStore to return our mockStore
    vi.spyOn(Vuex, 'useStore').mockReturnValue(mockStore);

    // Mock performance.now
    let mockTime = 0;
    vi.spyOn(performance, 'now').mockImplementation(() => mockTime);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  describe('startAnimation', () => {
    it('should reset horse positions when starting fresh race', () => {
      const { startAnimation } = useRaceAnimation(racingHorses, currentRace, isRacing);

      startAnimation();

      expect(mockStore.dispatch).toHaveBeenCalledWith('horses/resetRacePositions');
    });

    it('should generate race states for all horses', () => {
      const { startAnimation, horseRaceStates } = useRaceAnimation(
        racingHorses,
        currentRace,
        isRacing
      );

      startAnimation();

      expect(horseRaceStates.value).toHaveLength(2);
      expect(horseRaceStates.value[0]).toHaveProperty('horseId');
      expect(horseRaceStates.value[0]).toHaveProperty('speed');
      expect(horseRaceStates.value[0]).toHaveProperty('finished');
    });

    it('should dispatch startRace action with participants', () => {
      const { startAnimation } = useRaceAnimation(racingHorses, currentRace, isRacing);

      startAnimation();

      expect(mockStore.dispatch).toHaveBeenCalledWith('races/startRace', {
        raceId: currentRace.value.id,
        participants: ['h1', 'h2'],
      });
    });

    it('should restore state when resuming from pause', () => {
      const pausedState = {
        pausedElapsedTime: 2000,
        savedHorsePositions: { h1: 25, h2: 20 },
        savedHorseRaceStates: [
          { horseId: 'h1', speed: 15, finished: false, finishTime: null },
          { horseId: 'h2', speed: 14, finished: false, finishTime: null },
        ],
      };

      mockStore = createMockStore({
        game: pausedState,
      });

      // Update the spy to return the new store with paused state
      vi.spyOn(Vuex, 'useStore').mockReturnValue(mockStore);

      const { startAnimation } = useRaceAnimation(racingHorses, currentRace, isRacing);

      startAnimation();

      expect(mockStore.dispatch).toHaveBeenCalledWith('horses/updateHorsePosition', {
        horseId: 'h1',
        position: 25,
      });
      expect(mockStore.dispatch).toHaveBeenCalledWith('horses/updateHorsePosition', {
        horseId: 'h2',
        position: 20,
      });
      expect(mockStore.dispatch).toHaveBeenCalledWith('game/clearPauseState');
    });
  });

  describe('stopAnimation', () => {
    it('should save pause state with elapsed time and positions', () => {
      racingHorses.value[0].currentPosition = 30;
      racingHorses.value[1].currentPosition = 25;

      const { startAnimation, stopAnimation } = useRaceAnimation(
        racingHorses,
        currentRace,
        isRacing
      );

      startAnimation();
      stopAnimation();

      expect(mockStore.dispatch).toHaveBeenCalledWith(
        'game/savePauseState',
        expect.objectContaining({
          elapsedTime: expect.any(Number),
          horsePositions: { h1: 30, h2: 25 },
          horseRaceStates: expect.any(Array),
        })
      );
    });

    it('should cancel animation frame', () => {
      const { startAnimation, stopAnimation, animationFrameId } = useRaceAnimation(
        racingHorses,
        currentRace,
        isRacing
      );

      startAnimation();
      stopAnimation();

      expect(animationFrameId.value).toBeNull();
    });
  });

  describe('finishRace', () => {
    it('should set isRacing to false', () => {
      isRacing.value = true;
      const { finishRace } = useRaceAnimation(racingHorses, currentRace, isRacing);

      finishRace();

      expect(isRacing.value).toBe(false);
    });
  });
});
