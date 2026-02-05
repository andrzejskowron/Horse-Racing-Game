/**
 * Composable for managing race control actions (start, pause, reset, etc.)
 */
import { computed, type Ref } from 'vue';
import { useStore } from 'vuex';
import type { Race } from '@/types/Race';
import { useToast } from './useToast';

export function useRaceControls(
  isRacing: Ref<boolean>,
  currentRace: Ref<Race | null>,
  allRacesCompleted: Ref<boolean>,
  gameStatus: Ref<string>,
  startAnimation: () => void,
  stopAnimation: () => void
) {
  const store = useStore();
  const { error: showErrorToast } = useToast();

  const buttonText = computed(() => {
    if (isRacing.value) {
      return 'PAUSE';
    }

    if (gameStatus.value === 'paused') {
      return 'RESUME';
    }

    // Check if current race is completed
    if (currentRace.value && currentRace.value.status === 'completed') {
      return 'NEXT ROUND';
    }

    // Race hasn't started yet
    return 'START RACE';
  });

  const handleGenerateProgram = () => {
    try {
      // Reset everything
      store.dispatch('horses/resetAll');
      store.dispatch('races/resetAll');
      store.dispatch('game/resetGame');

      // Clear any pause state
      store.dispatch('game/clearPauseState');

      // Initialize horses
      store.dispatch('horses/initializeHorses');

      // Generate race schedule
      store.dispatch('races/generateSchedule');

      // Set game status to ready
      store.dispatch('game/setStatus', 'ready');

      // Set current round to 1
      store.dispatch('races/setCurrentRound', 1);

      // Select first batch of racing horses
      store.dispatch('horses/selectRacingHorses');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to generate program';
      console.error('Error generating program:', err);
      showErrorToast(errorMessage);

      // Re-throw to be caught by error boundary
      throw err instanceof Error ? err : new Error(errorMessage);
    }
  };

  const startRace = () => {
    try {
      if (!currentRace.value) {
        throw new Error('No current race available to start');
      }

      isRacing.value = true;
      store.dispatch('game/setStatus', 'racing');

      startAnimation();
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to start race';
      console.error('Error starting race:', err);
      showErrorToast(errorMessage);
      throw err instanceof Error ? err : new Error(errorMessage);
    }
  };

  const pauseRace = () => {
    try {
      isRacing.value = false;
      store.dispatch('game/setStatus', 'paused');

      stopAnimation();
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to pause race';
      console.error('Error pausing race:', err);
      showErrorToast(errorMessage);
      throw err instanceof Error ? err : new Error(errorMessage);
    }
  };

  const moveToNextRound = () => {
    try {
      if (!currentRace.value) {
        throw new Error('No current race available');
      }

      // Check if all races are completed
      if (allRacesCompleted.value) {
        store.dispatch('game/setStatus', 'completed');
        return;
      }

      // Move to next round
      const nextRound = currentRace.value.round + 1;
      store.dispatch('races/setCurrentRound', nextRound);
      store.dispatch('horses/selectRacingHorses');
      store.dispatch('game/setStatus', 'ready');

      // Automatically start the next race
      startRace();
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to move to next round';
      console.error('Error moving to next round:', err);
      showErrorToast(errorMessage);
      throw err instanceof Error ? err : new Error(errorMessage);
    }
  };

  const handleStartPause = () => {
    if (isRacing.value) {
      pauseRace();
    } else if (currentRace.value && currentRace.value.status === 'completed') {
      // Move to next round
      moveToNextRound();
    } else {
      startRace();
    }
  };

  const handleReset = () => {
    try {
      // Stop any running race
      if (isRacing.value) {
        isRacing.value = false;
        stopAnimation();
      }

      // Clear all race results
      store.dispatch('races/clearResults');

      // Reset game state
      store.dispatch('game/resetGame');
      store.dispatch('game/clearPauseState');

      // Reset horse positions
      store.dispatch('horses/resetRacePositions');

      // Set current round back to 1
      store.dispatch('races/setCurrentRound', 1);

      // Set game status to ready
      store.dispatch('game/setStatus', 'ready');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to reset game';
      console.error('Error resetting game:', err);
      showErrorToast(errorMessage);
      throw err instanceof Error ? err : new Error(errorMessage);
    }
  };

  return {
    buttonText,
    handleGenerateProgram,
    handleStartPause,
    handleReset,
  };
}
