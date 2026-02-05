<template>
  <div
    class="race-panel"
    :style="{ backgroundColor: backgroundColor }"
  >
    <h3
      class="panel-title"
      :style="{ color: titleColor }"
    >
      {{ title }}
    </h3>
    <div class="race-container">
      <RoundCard
        v-for="race in races"
        :key="race.id"
        :race="race"
        :is-result="isResult"
        :data-testid="isResult ? 'race-results' : undefined"
      />
      <RoundCard
        v-if="isResult && isLoading && currentRace"
        :race="currentRace"
        :is-result="true"
        :is-loading="true"
        :data-testid="'race-results-loading'"
      />
      <div
        v-if="races.length === 0 && !isLoading"
        class="empty-state"
      >
        <p>{{ emptyMessage }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Race } from '@/types/Race';
import RoundCard from '@/components/molecules/RoundCard.vue';

defineProps({
  title: {
    type: String,
    required: true,
  },
  backgroundColor: {
    type: String,
    required: true,
  },
  titleColor: {
    type: String,
    required: true,
  },
  races: {
    type: Array as () => Race[],
    required: true,
  },
  isResult: {
    type: Boolean,
    required: true,
  },
  emptyMessage: {
    type: String,
    required: true,
  },
  isLoading: {
    type: Boolean,
    default: false,
  },
  currentRace: {
    type: Object as () => Race | null,
    default: null,
  },
});
</script>

<style scoped>
.race-panel {
  border-radius: var(--radius-lg);
  padding: var(--spacing-4);
}

.panel-title {
  margin: 0 0 var(--spacing-4) 0;
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
  text-align: center;
}

.race-container {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
}

.empty-state {
  text-align: center;
  padding: var(--spacing-6) var(--spacing-4);
  color: var(--color-text-muted);
}

.empty-state p {
  margin: var(--spacing-2) 0;
}
</style>
