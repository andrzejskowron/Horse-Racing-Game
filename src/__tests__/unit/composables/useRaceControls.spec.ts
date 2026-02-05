import { describe, it, expect, beforeEach, vi } from 'vitest';
import { ref, type Ref } from 'vue';
import * as Vuex from 'vuex';
import { useRaceControls } from '@/composables/useRaceControls';
import { createMockStore, createMockRace } from '../helpers/mockStore';
import type { Store } from 'vuex';
import type { RootState } from '@/store/types';
import type { Race } from '@/types/Race';
import type { GameState } from '@/types/GameState';

describe('useRaceControls', () => {
  let mockStore: Store<RootState>;
  let isRacing: Ref<boolean>;
  let currentRace: Ref<Race | null>;
  let allRacesCompleted: Ref<boolean>;
  let gameStatus: Ref<GameState['status']>;
  let startAnimation: ReturnType<typeof vi.fn>;
  let stopAnimation: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    mockStore = createMockStore();
    isRacing = ref(false);
    currentRace = ref(createMockRace({ round: 1, status: 'pending' }));
    allRacesCompleted = ref(false);
    gameStatus = ref('ready');
    startAnimation = vi.fn();
    stopAnimation = vi.fn();

    // Spy on useStore to return our mockStore
    vi.spyOn(Vuex, 'useStore').mockReturnValue(mockStore);
  });

  describe('buttonText', () => {
    it('should return "PAUSE" when race is running', () => {
      isRacing.value = true;
      const { buttonText } = useRaceControls(
        isRacing,
        currentRace,
        allRacesCompleted,
        gameStatus,
        startAnimation,
        stopAnimation
      );

      expect(buttonText.value).toBe('PAUSE');
    });

    it('should return "RESUME" when game is paused', () => {
      isRacing.value = false;
      gameStatus.value = 'paused';
      const { buttonText } = useRaceControls(
        isRacing,
        currentRace,
        allRacesCompleted,
        gameStatus,
        startAnimation,
        stopAnimation
      );

      expect(buttonText.value).toBe('RESUME');
    });

    it('should return "NEXT ROUND" when current race is completed', () => {
      isRacing.value = false;
      currentRace.value = createMockRace({ round: 1, status: 'completed' });
      const { buttonText } = useRaceControls(
        isRacing,
        currentRace,
        allRacesCompleted,
        gameStatus,
        startAnimation,
        stopAnimation
      );

      expect(buttonText.value).toBe('NEXT ROUND');
    });

    it('should return "START RACE" when race has not started', () => {
      isRacing.value = false;
      gameStatus.value = 'ready';
      currentRace.value = createMockRace({ round: 1, status: 'pending' });
      const { buttonText } = useRaceControls(
        isRacing,
        currentRace,
        allRacesCompleted,
        gameStatus,
        startAnimation,
        stopAnimation
      );

      expect(buttonText.value).toBe('START RACE');
    });
  });

  describe('handleGenerateProgram', () => {
    it('should dispatch all necessary actions to reset and initialize', () => {
      const { handleGenerateProgram } = useRaceControls(
        isRacing,
        currentRace,
        allRacesCompleted,
        gameStatus,
        startAnimation,
        stopAnimation
      );

      handleGenerateProgram();

      expect(mockStore.dispatch).toHaveBeenCalledWith('horses/resetAll');
      expect(mockStore.dispatch).toHaveBeenCalledWith('races/resetAll');
      expect(mockStore.dispatch).toHaveBeenCalledWith('game/resetGame');
      expect(mockStore.dispatch).toHaveBeenCalledWith('game/clearPauseState');
      expect(mockStore.dispatch).toHaveBeenCalledWith('horses/initializeHorses');
      expect(mockStore.dispatch).toHaveBeenCalledWith('races/generateSchedule');
      expect(mockStore.dispatch).toHaveBeenCalledWith('game/setStatus', 'ready');
      expect(mockStore.dispatch).toHaveBeenCalledWith('races/setCurrentRound', 1);
      expect(mockStore.dispatch).toHaveBeenCalledWith('horses/selectRacingHorses');
    });
  });

  describe('handleStartPause', () => {
    it('should pause race when currently racing', () => {
      isRacing.value = true;
      const { handleStartPause } = useRaceControls(
        isRacing,
        currentRace,
        allRacesCompleted,
        gameStatus,
        startAnimation,
        stopAnimation
      );

      handleStartPause();

      expect(isRacing.value).toBe(false);
      expect(mockStore.dispatch).toHaveBeenCalledWith('game/setStatus', 'paused');
      expect(stopAnimation).toHaveBeenCalled();
    });

    it('should start race when not racing and race is pending', () => {
      isRacing.value = false;
      currentRace.value = createMockRace({ round: 1, status: 'pending' });
      const { handleStartPause } = useRaceControls(
        isRacing,
        currentRace,
        allRacesCompleted,
        gameStatus,
        startAnimation,
        stopAnimation
      );

      handleStartPause();

      expect(isRacing.value).toBe(true);
      expect(mockStore.dispatch).toHaveBeenCalledWith('game/setStatus', 'racing');
      expect(startAnimation).toHaveBeenCalled();
    });

    it('should move to next round when race is completed', () => {
      isRacing.value = false;
      currentRace.value = createMockRace({ round: 1, status: 'completed' });
      allRacesCompleted.value = false;
      const { handleStartPause } = useRaceControls(
        isRacing,
        currentRace,
        allRacesCompleted,
        gameStatus,
        startAnimation,
        stopAnimation
      );

      handleStartPause();

      expect(mockStore.dispatch).toHaveBeenCalledWith('races/setCurrentRound', 2);
      expect(mockStore.dispatch).toHaveBeenCalledWith('horses/selectRacingHorses');
      expect(mockStore.dispatch).toHaveBeenCalledWith('game/setStatus', 'ready');
      expect(isRacing.value).toBe(true);
      expect(startAnimation).toHaveBeenCalled();
    });
  });
});
