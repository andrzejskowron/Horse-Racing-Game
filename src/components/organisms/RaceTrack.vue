<template>
  <div
    class="race-track"
    data-testid="race-track"
  >
    <div class="track-header">
      <h3 v-if="currentRace">
        {{ trackTitle }}
      </h3>
      <h3 v-else>
        Race Track
      </h3>
    </div>
    <div class="track-container">
      <div class="lanes">
        <div
          v-for="(horse, index) in racingHorses"
          :key="horse.id"
          class="lane"
          data-testid="horse"
        >
          <div class="lane-number">
            {{ index + 1 }}
          </div>
          <div class="lane-track">
            <div
              class="horse-icon"
              :class="{ 'no-transition': horse.currentPosition === 0 && !isRacing }"
              :style="{
                left: `${horse.currentPosition}%`,
                backgroundColor: horse.color,
              }"
            >
              🐴
            </div>
          </div>
        </div>
      </div>
      <div class="track-markers">
        <div class="finish-line-vertical" />
        <div class="shared-start-label">
          START
        </div>
        <div class="shared-finish-label">
          FINISH
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useStore } from 'vuex';
import type { Horse } from '@/types/Horse';
import type { Race } from '@/types/Race';
import { formatOrdinal } from '@/utils/formatters';

const store = useStore();

const racingHorses = computed<Horse[]>(() => store.getters['horses/racingHorses']);
const currentRace = computed<Race | null>(() => store.getters['races/currentRace']);
const isRacing = computed<boolean>(() => store.getters['game/status'] === 'racing');

const trackTitle = computed(() => {
  if (!currentRace.value) return '';
  return `${formatOrdinal(currentRace.value.round)} Lap ${currentRace.value.distance}m`;
});
</script>

<style scoped lang="scss">
@use '@/styles/breakpoints' as *;

.race-track {
  background-color: var(--color-track);
  border-radius: var(--radius-lg);
  padding: var(--spacing-4);
  min-height: 500px;
}

.track-header {
  text-align: center;
  margin-bottom: var(--spacing-4);
}

.track-header h3 {
  margin: 0;
  color: var(--color-white);
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-bold);
  text-shadow: var(--shadow-text);
}

.track-container {
  background-color: rgba(255, 255, 255, 0.1);
  border-radius: var(--radius-lg);
  padding: var(--spacing-4);
  position: relative;
  overflow: hidden;
}

.lanes {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2);
}

.lane {
  display: flex;
  align-items: center;
  background-color: rgba(255, 255, 255, 0.9);
  border-radius: var(--radius-sm);
  padding: var(--spacing-2);
  min-height: var(--height-lane-min);
}

.lane-number {
  width: var(--width-lane-number);
  height: var(--height-lane);
  background-color: var(--color-success);
  color: var(--color-white);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: var(--font-weight-bold);
  font-size: var(--font-size-lg);
  flex-shrink: 0;
  margin-right: var(--spacing-3);
}

.lane-track {
  flex: 1;
  position: relative;
  height: var(--height-lane);
  background: repeating-linear-gradient(
    90deg,
    var(--color-border) 0px,
    var(--color-border) 20px,
    var(--color-background) 20px,
    var(--color-background) 40px
  );
  border-radius: var(--radius-sm);
  border: 2px dashed var(--color-secondary);
}

.horse-icon {
  position: absolute;
  top: 50%;
  transform: translate(-50%, -50%);
  width: var(--height-icon);
  height: var(--height-icon);
  border-radius: var(--radius-circle);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--font-size-2xl);
  transition: left var(--transition-fast);
  z-index: 2;
  box-shadow: var(--shadow-text);
}

.horse-icon.no-transition {
  transition: none;
}

.track-markers {
  position: relative;
  height: 30px;
  margin-top: var(--spacing-2);
  margin-left: 52px; /* Align with lane tracks (lane-number width + margin) */
}

.finish-line-vertical {
  position: absolute;
  right: 0;
  bottom: 30px;
  width: 4px;
  height: 100vh;
  background-color: var(--color-red-600);
  z-index: 1;
  top: auto;
}

.shared-start-label {
  position: absolute;
  left: 0;
  bottom: 0;
  background-color: var(--color-green-600);
  color: var(--color-white);
  padding: var(--spacing-1) var(--spacing-3);
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-bold);
  border-radius: var(--radius-sm);
  z-index: 2;
}

.shared-finish-label {
  position: absolute;
  right: 0;
  bottom: 0;
  background-color: var(--color-red-600);
  color: var(--color-white);
  padding: var(--spacing-1) var(--spacing-3);
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-bold);
  border-radius: var(--radius-sm);
  z-index: 2;
}

/* Responsive adjustments for mobile */
@media (max-width: $breakpoint-sm) {
  .race-track {
    min-height: 300px; /* Reduce min-height on mobile */
    padding: var(--spacing-3);
  }

  .track-header h3 {
    font-size: var(--font-size-lg);
  }

  .track-container {
    padding: var(--spacing-2);
  }

  .lane {
    padding: var(--spacing-1);
    min-height: 40px;
  }

  .lane-number {
    width: 30px;
    height: 30px;
    font-size: var(--font-size-md);
    margin-right: var(--spacing-2);
  }

  .lane-track {
    height: 30px;
  }

  .horse-icon {
    width: 24px;
    height: 24px;
    font-size: var(--font-size-lg);
  }

  .track-markers {
    margin-left: 42px; /* Adjust for smaller lane-number */
  }

  .shared-start-label,
  .shared-finish-label {
    padding: 2px var(--spacing-2);
    font-size: 10px;
  }
}
</style>
