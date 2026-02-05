<template>
  <tr class="result-row">
    <td class="result-position">
      {{ result.position }}
    </td>
    <td class="result-name">
      {{ result.horseName }}
    </td>
  </tr>
</template>

<script setup lang="ts">
import type { RaceResult } from '@/types/Race';

defineProps({
  result: {
    type: Object as () => RaceResult,
    required: true,
  },
});
</script>

<style scoped>
.result-row {
  border-bottom: 1px solid var(--color-border);
}

.result-row td {
  padding: var(--spacing-2);
  text-align: left;
}

.result-position {
  font-weight: var(--font-weight-bold);
  color: var(--color-primary);
  text-align: center;
  width: var(--width-position);
}

.result-name {
  font-weight: var(--font-weight-medium);
  color: var(--color-text-primary);
}

.result-row:nth-child(1) .result-position {
  color: var(--color-gold);
  font-size: var(--font-size-lg);
}

.result-row:nth-child(2) .result-position {
  color: var(--color-silver);
}

.result-row:nth-child(3) .result-position {
  color: var(--color-bronze);
}
</style>
