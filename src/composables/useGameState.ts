/**
 * Composable for managing game state and computed properties
 */
import { computed } from 'vue';
import { useStore } from 'vuex';
import type { Horse } from '@/types/Horse';
import type { Race } from '@/types/Race';

export function useGameState() {
  const store = useStore();

  // Computed properties from store
  const currentRace = computed<Race | null>(() => store.getters['races/currentRace']);
  const racingHorses = computed<Horse[]>(() => store.getters['horses/racingHorses']);
  const gameStatus = computed(() => store.getters['game/gameStatus']);
  const allRacesCompleted = computed(() => store.getters['races/allRacesCompleted']);
  const schedule = computed<Race[]>(() => store.getters['races/schedule']);
  const completedRaces = computed<Race[]>(() => store.getters['races/completedRaces']);

  // Derived computed properties
  const canStartOrPauseRace = computed(() => {
    // Can interact with race if there's a current race and not all races are completed
    return currentRace.value !== null && !allRacesCompleted.value;
  });

  const canReset = computed(() => {
    // Can reset if any race has started (current round > 0) or there are completed races
    return currentRace.value !== null && (currentRace.value.status !== 'pending' || completedRaces.value.length > 0);
  });

  return {
    currentRace,
    racingHorses,
    gameStatus,
    allRacesCompleted,
    schedule,
    completedRaces,
    canStartOrPauseRace,
    canReset,
  };
}

