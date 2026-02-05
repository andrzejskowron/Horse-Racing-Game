<template>
  <tr class="horse-row">
    <td class="horse-name">
      {{ horse.name }}
      <span
        v-if="startingPosition"
        class="starting-position"
      >({{ startingPosition }})</span>
    </td>
    <td class="horse-condition">
      {{ horse.condition }}
    </td>
    <td class="horse-color">
      <Badge :color="horse.color">
        {{ horse.color }}
      </Badge>
    </td>
  </tr>
</template>

<script setup lang="ts">
import type { Horse } from '@/types/Horse';
import Badge from '@/components/atoms/Badge.vue';

defineProps({
  horse: {
    type: Object as () => Horse,
    required: true,
  },
  startingPosition: {
    type: Number,
    required: false,
  },
});
</script>

<style scoped>
.horse-row {
  border-bottom: 1px solid var(--color-border);
}

.horse-row:hover {
  background-color: var(--color-background);
}

.horse-row td {
  padding: var(--spacing-3) var(--spacing-2);
  text-align: left;
}

.horse-name {
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-primary);
}

.starting-position {
  margin-left: var(--spacing-1);
  color: var(--color-success);
  font-weight: var(--font-weight-bold);
}

.horse-condition {
  text-align: center;
  font-weight: var(--font-weight-medium);
}

.horse-color {
  text-align: center;
}
</style>
