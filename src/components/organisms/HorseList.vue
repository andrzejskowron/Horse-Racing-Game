<template>
  <Card variant="primary">
    <div class="horse-list">
      <h3 class="horse-list-title">
        Horse List (1 - {{ horses.length }})
      </h3>
      <div class="table-container">
        <table class="horse-table">
          <thead>
            <tr>
              <th>Name (starting position)</th>
              <th>Condition</th>
              <th>Color</th>
            </tr>
          </thead>
          <tbody>
            <HorseRow
              v-for="horse in horses"
              :key="horse.id"
              :horse="horse"
              :starting-position="horsePositions[horse.id]"
            />
          </tbody>
        </table>
      </div>
    </div>
  </Card>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useStore } from 'vuex';
import type { Horse } from '@/types/Horse';
import Card from '@/components/atoms/Card.vue';
import HorseRow from '@/components/molecules/HorseRow.vue';

const store = useStore();

const horses = computed<Horse[]>(() => store.getters['horses/allHorses']);
const horsePositions = computed<Record<string, number>>(() => store.getters['horses/horseStartingPositions']);
</script>

<style scoped lang="scss">
@use '@/styles/breakpoints' as *;

.horse-list {
  width: 100%;
}

.horse-list-title {
  margin: 0 0 var(--spacing-4) 0;
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-text-primary);
  text-align: center;
}

.table-container {
  max-height: 100%;
  overflow-y: auto;
}

.horse-table {
  width: 100%;
  border-collapse: collapse;
}

.horse-table thead {
  position: sticky;
  top: 0;
  background-color: var(--color-yellow-400);
  z-index: 10;
}

.horse-table th {
  padding: var(--spacing-3) var(--spacing-2);
  text-align: left;
  font-weight: var(--font-weight-bold);
  color: var(--color-text-primary);
  border-bottom: 2px solid var(--color-yellow-500);
}

.horse-table th:nth-child(2),
.horse-table th:nth-child(3) {
  text-align: center;
}

@media (max-width: $breakpoint-lg) {
  .table-container {
    max-height: none; /* Remove height constraint on mobile */
    overflow-y: visible; /* Remove scrolling on mobile - use page scroll instead */
  }

  .horse-table thead {
    position: static; /* Disable sticky header on mobile for better compatibility */
  }
}
</style>
