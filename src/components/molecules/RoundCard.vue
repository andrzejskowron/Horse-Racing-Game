<template>
  <div :class="['round-card', { 'is-result': isResult }]">
    <div class="round-header">
      <span class="round-label">{{ lapLabel }}</span>
    </div>
    <div
      v-if="isLoading"
      class="round-loading"
    >
      <Loader message="Calculating race results..." />
    </div>
    <table
      v-else
      class="round-table"
    >
      <thead>
        <tr>
          <th>{{ isResult ? 'Position' : '#' }}</th>
          <th>Name</th>
          <th v-if="isResult">
            Time
          </th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="(item, index) in displayItems"
          :key="item.id"
          class="round-row"
        >
          <td class="round-position">
            {{ isResult ? item.position : (index + 1) }}
          </td>
          <td class="round-name">
            {{ item.name }}
          </td>
          <td
            v-if="isResult"
            class="round-time"
          >
            {{ item.time }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useStore } from 'vuex';
import type { Race } from '@/types/Race';
import type { Horse } from '@/types/Horse';
import Loader from '@/components/atoms/Loader.vue';
import { formatOrdinal, formatTime } from '@/utils/formatters';

interface Props {
  race: Race;
  isResult?: boolean;
  isLoading?: boolean;
}

const props = defineProps<Props>();
const store = useStore();

const lapLabel = computed(() => {
  return `${formatOrdinal(props.race.round)} Lap - ${props.race.distance}m`;
});

type DisplayItem = {
  id: string;
  name: string;
  position?: number;
  time?: string;
};

const displayItems = computed<DisplayItem[]>(() => {
  if (props.isResult) {
    // For results, show the race results with time
    return props.race.results.map(result => ({
      id: result.horseId,
      position: result.position,
      name: result.horseName,
      time: formatTime(result.time),
    }));
  } else {
    // For program, show the participants
    if (!props.race.participants || props.race.participants.length === 0) {
      return [];
    }

    const horses: DisplayItem[] = [];
    for (const horseId of props.race.participants) {
      const horse = store.getters['horses/getHorseById'](horseId) as Horse | undefined;
      if (horse) {
        horses.push({
          id: horse.id,
          name: horse.name,
        });
      }
    }
    return horses;
  }
});
</script>

<style scoped lang="scss">
@use '@/styles/breakpoints' as *;

.round-card {
  background-color: var(--color-white);
  border-radius: var(--radius-md);
  padding: var(--spacing-3);
  box-shadow: var(--shadow-sm);
}

.round-header {
  background-color: var(--color-primary);
  color: var(--color-white);
  padding: var(--spacing-2) var(--spacing-3);
  border-radius: var(--radius-sm);
  margin: calc(-1 * var(--spacing-3)) calc(-1 * var(--spacing-3)) var(--spacing-3) calc(-1 * var(--spacing-3));
  text-align: center;
}

.round-label {
  font-weight: var(--font-weight-bold);
  font-size: var(--font-size-md);
}

.round-loading {
  padding: var(--spacing-4) 0;
  min-height: 150px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.round-table {
  width: 100%;
  border-collapse: collapse;
}

.round-table thead {
  background-color: var(--color-background);
}

.round-table th {
  padding: var(--spacing-2);
  text-align: left;
  font-weight: var(--font-weight-bold);
  color: var(--color-text-primary);
  border-bottom: 2px solid var(--color-border);
  height: 32px;
  line-height: 1.2;
  box-sizing: border-box;
}

.round-table th:first-child {
  text-align: center;
  width: var(--width-position-lg);
}

.round-row {
  border-bottom: 1px solid var(--color-border);
  height: 40px;
  min-height: 40px;
  max-height: 40px;
  box-sizing: border-box;
}

.round-row td {
  padding: var(--spacing-2);
  text-align: left;
  vertical-align: middle;
  height: 40px;
  line-height: 1.2;
  box-sizing: border-box;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.round-position {
  font-weight: var(--font-weight-bold);
  color: var(--color-text-muted);
  text-align: center;
  width: var(--width-position-lg);
  line-height: 1.2;
}

.round-name {
  font-weight: var(--font-weight-medium);
  color: var(--color-text-primary);
  line-height: 1.2;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.round-time {
  font-weight: var(--font-weight-medium);
  color: var(--color-text-muted);
  text-align: right;
  font-family: 'Courier New', monospace;
  font-size: var(--font-size-sm);
  line-height: 1.2;
  white-space: nowrap;
  width: 80px;
  min-width: 80px;
  max-width: 80px;
}

/* Colored positions ONLY for Results */
.is-result .round-row:nth-child(1) .round-position {
  color: var(--color-gold);
  font-size: var(--font-size-lg);
  line-height: 1.2;
}

.is-result .round-row:nth-child(2) .round-position {
  color: var(--color-silver);
  line-height: 1.2;
}

.is-result .round-row:nth-child(3) .round-position {
  color: var(--color-bronze);
  line-height: 1.2;
}

/* Responsive adjustments for narrow sidebars */
@media (min-width: $breakpoint-lg) and (max-width: $breakpoint-xxl - 1) {
  .round-card {
    padding: var(--spacing-2);
  }

  .round-header {
    margin: calc(-1 * var(--spacing-2)) calc(-1 * var(--spacing-2)) var(--spacing-2) calc(-1 * var(--spacing-2));
    padding: var(--spacing-2);
  }

  .round-label {
    font-size: var(--font-size-sm);
  }

  .round-table th,
  .round-row td {
    padding: var(--spacing-1) var(--spacing-1);
    font-size: var(--font-size-xs);
  }

  .round-position {
    width: 40px;
  }

  .round-time {
    width: 55px;
    min-width: 55px;
    max-width: 55px;
    font-size: var(--font-size-xs);
  }

  .round-name {
    max-width: 80px;
  }
}

/* Responsive adjustments for mobile */
@media (max-width: $breakpoint-sm) {
  .round-card {
    padding: var(--spacing-2);
  }

  .round-header {
    margin: calc(-1 * var(--spacing-2)) calc(-1 * var(--spacing-2)) var(--spacing-2) calc(-1 * var(--spacing-2));
    padding: var(--spacing-2);
  }

  .round-label {
    font-size: var(--font-size-sm);
  }

  .round-table th,
  .round-row td {
    padding: var(--spacing-1);
    font-size: var(--font-size-xs);
  }

  .round-position {
    width: 40px;
  }

  .round-time {
    width: 60px;
    min-width: 60px;
    max-width: 60px;
    font-size: var(--font-size-xs);
  }
}
</style>
