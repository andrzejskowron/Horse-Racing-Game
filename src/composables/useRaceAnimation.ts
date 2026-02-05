/**
 * Composable for managing race animation logic
 */
import { ref, onUnmounted, type Ref } from 'vue';
import { useStore } from 'vuex';
import {
  generateHorseRaceStates,
  generateRaceResults,
  calculateHorsePosition,
  type HorseRaceState
} from '@/services/raceSimulator';
import type { Horse } from '@/types/Horse';
import type { Race } from '@/types/Race';

export function useRaceAnimation(
  racingHorses: Ref<Horse[]>,
  currentRace: Ref<Race | null>,
  isRacing: Ref<boolean>
) {
  const store = useStore();

  const animationFrameId = ref<number | null>(null);
  const raceStartTime = ref<number>(0);
  const horseRaceStates = ref<HorseRaceState[]>([]);

  const animateRace = () => {
    if (!isRacing.value || !currentRace.value) return;

    const currentTime = performance.now();
    const elapsedTime = currentTime - raceStartTime.value;
    const raceDistance = currentRace.value.distance;

    // Update each horse's position based on their individual speed
    racingHorses.value.forEach((horse) => {
      // Find this horse's race state
      const raceState = horseRaceStates.value.find(state => state.horseId === horse.id);
      if (!raceState) return;

      // Skip if horse has already finished
      if (raceState.finished) return;

      // Calculate position based on horse's speed and race distance
      const position = calculateHorsePosition(raceState.speed, elapsedTime, raceDistance);

      // Update position in store
      store.dispatch('horses/updateHorsePosition', {
        horseId: horse.id,
        position,
      });

      // Check if horse has crossed the finish line
      if (position >= 100 && !raceState.finished) {
        raceState.finished = true;
        raceState.finishTime = elapsedTime;
      }
    });

    // Check if all horses have finished
    const allFinished = horseRaceStates.value.every(state => state.finished);

    if (allFinished) {
      // All horses have crossed the finish line - end the race
      finishRace();
      return;
    }

    // Continue animation
    animationFrameId.value = requestAnimationFrame(animateRace);
  };

  const finishRace = () => {
    if (!currentRace.value) return;

    isRacing.value = false;

    // Clear any pause state
    store.dispatch('game/clearPauseState');

    // Generate final results from actual finish times
    const results = generateRaceResults(horseRaceStates.value, racingHorses.value);

    // Complete the race
    store.dispatch('races/completeRace', {
      raceId: currentRace.value.id,
      results,
    });

    // Increment completed rounds
    store.dispatch('game/incrementRound');

    // Set game status to 'ready' so the loading card doesn't show
    store.dispatch('game/setStatus', 'ready');

    // Don't automatically move to next round - let user click "NEXT ROUND" button
    // The button will handle moving to the next round or showing completion
  };

  const startAnimation = () => {
    // Check if we're resuming from a pause
    const pausedElapsedTime = store.getters['game/pausedElapsedTime'];
    const savedPositions = store.getters['game/savedHorsePositions'];
    const savedRaceStates = store.getters['game/savedHorseRaceStates'];

    if (pausedElapsedTime !== null && Object.keys(savedPositions).length > 0 && savedRaceStates) {
      // Resuming from pause - adjust start time to account for elapsed time
      raceStartTime.value = performance.now() - pausedElapsedTime;

      // Restore horse positions
      racingHorses.value.forEach((horse) => {
        const savedPosition = savedPositions[horse.id];
        if (savedPosition !== undefined) {
          store.dispatch('horses/updateHorsePosition', {
            horseId: horse.id,
            position: savedPosition,
          });
        }
      });

      // Restore race states (speeds and finish flags)
      horseRaceStates.value = savedRaceStates;

      // Clear pause state after restoring
      store.dispatch('game/clearPauseState');
    } else {
      // Starting fresh race - reset all horse positions to 0
      store.dispatch('horses/resetRacePositions');

      // Generate race states with speeds for each horse
      if (currentRace.value) {
        horseRaceStates.value = generateHorseRaceStates(
          racingHorses.value,
          currentRace.value.distance
        );

        const participants = racingHorses.value.map(horse => horse.id);
        store.dispatch('races/startRace', {
          raceId: currentRace.value.id,
          participants,
        });
      }

      raceStartTime.value = performance.now();
    }

    animateRace();
  };

  const stopAnimation = () => {
    if (animationFrameId.value !== null) {
      cancelAnimationFrame(animationFrameId.value);
      animationFrameId.value = null;
    }

    // Calculate and save elapsed time
    const currentTime = performance.now();
    const elapsedTime = currentTime - raceStartTime.value;

    // Save current horse positions
    const horsePositions: Record<string, number> = {};
    racingHorses.value.forEach((horse) => {
      horsePositions[horse.id] = horse.currentPosition;
    });

    // Store pause state in Vuex (including race states with speeds)
    store.dispatch('game/savePauseState', {
      elapsedTime,
      horsePositions,
      horseRaceStates: horseRaceStates.value,
    });
  };

  // Cleanup: Ensure animation frame is cancelled when component unmounts
  onUnmounted(() => {
    stopAnimation();
  });

  return {
    animationFrameId,
    raceStartTime,
    horseRaceStates,
    startAnimation,
    stopAnimation,
    finishRace,
  };
}
