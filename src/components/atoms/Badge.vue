<template>
  <span
    class="badge"
    :style="{ backgroundColor: color }"
  >
    <slot />
  </span>
</template>

<script setup lang="ts">
defineProps({
  color: {
    type: String,
    required: true,
  },
});
</script>

<style scoped>
.badge {
  display: inline-block;
  padding: var(--spacing-1) var(--spacing-3);
  border-radius: var(--radius-pill);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-semibold);
  color: var(--color-white);
  text-shadow: var(--shadow-text-sm);
}
</style>
