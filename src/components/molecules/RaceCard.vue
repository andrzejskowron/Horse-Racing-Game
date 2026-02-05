<template>
  <div :class="['race-card', `race-card-${race.status}`]">
    <div class="race-header">
      <span class="race-round">Round {{ race.round }}</span>
      <span class="race-distance">{{ race.distance }}m</span>
    </div>
    <div class="race-status">
      <Badge :color="statusColor">
        {{ statusText }}
      </Badge>
    </div>
    <div
      v-if="participantHorses.length > 0"
      class="race-participants"
    >
      <div class="participants-title">
        Horses:
      </div>
      <ul class="participants-list">
        <li
          v-for="horse in participantHorses"
          :key="horse.id"
          class="participant-item"
        >
          {{ horse.name }}
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, defineProps } from 'vue';
import { useStore } from 'vuex';
import type { Race } from '@/types/Race';
import type { Horse } from '@/types/Horse';
import Badge from '@/components/atoms/Badge.vue';

interface Props {
  race: Race;
}

const props = defineProps<Props>();
const store = useStore();

const statusColor = computed(() => {
  switch (props.race.status) {
    case 'pending':
      return 'var(--color-secondary)';
    case 'running':
      return 'var(--color-warning)';
    case 'completed':
      return 'var(--color-success)';
    default:
      return 'var(--color-secondary)';
  }
});

const statusText = computed(() => {
  switch (props.race.status) {
    case 'pending':
      return 'Pending';
    case 'running':
      return 'Running';
    case 'completed':
      return 'Completed';
    default:
      return 'Unknown';
  }
});

const participantHorses = computed(() => {
  if (!props.race.participants || props.race.participants.length === 0) {
    return [];
  }

  // Get horse details from the store using the participant IDs
  const horses: Horse[] = [];
  for (const horseId of props.race.participants) {
    const horse = store.getters['horses/getHorseById'](horseId);
    if (horse) {
      horses.push(horse);
    }
  }
  return horses;
});
</script>

<style scoped>
.race-card {
  padding: var(--spacing-3);
  border-radius: var(--radius-md);
  background-color: var(--color-white);
  border: 2px solid var(--color-border);
  margin-bottom: 0;
  transition: all var(--transition-base);
  box-shadow: var(--shadow-sm);
  min-height: 280px;
  display: flex;
  flex-direction: column;
}

.race-card-running {
  border-color: var(--color-warning);
  background-color: var(--color-orange-200);
}

.race-card-completed {
  border-color: var(--color-success);
  background-color: var(--color-green-200);
}

.race-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-2);
  background-color: var(--color-primary);
  color: var(--color-white);
  padding: var(--spacing-2) var(--spacing-3);
  border-radius: var(--radius-sm);
  margin: calc(-1 * var(--spacing-3)) calc(-1 * var(--spacing-3)) var(--spacing-3) calc(-1 * var(--spacing-3));
}

.race-round {
  font-weight: var(--font-weight-bold);
  font-size: var(--font-size-md);
  color: var(--color-white);
}

.race-distance {
  font-weight: var(--font-weight-semibold);
  font-size: var(--font-size-base);
  color: var(--color-white);
}

.race-status {
  text-align: center;
  margin-bottom: var(--spacing-3);
}

.race-participants {
  margin-top: auto;
  padding-top: var(--spacing-3);
  border-top: 1px solid var(--color-border);
}

.participants-title {
  font-weight: var(--font-weight-semibold);
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
  margin-bottom: var(--spacing-2);
}

.participants-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-1);
}

.participant-item {
  font-size: var(--font-size-xs);
  color: var(--color-text-primary);
  padding: var(--spacing-1) var(--spacing-2);
  background-color: rgba(0, 0, 0, 0.03);
  border-radius: var(--radius-sm);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>
