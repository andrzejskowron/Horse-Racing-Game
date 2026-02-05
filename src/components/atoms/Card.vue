<template>
  <div :class="['card', `card-${variant}`]">
    <slot />
  </div>
</template>

<script setup lang="ts">
defineProps({
  variant: {
    type: String as () => 'default' | 'primary' | 'success' | 'warning',
    default: 'default',
  },
});
</script>

<style scoped>
.card {
  background-color: var(--color-white);
  border-radius: var(--radius-lg);
  padding: var(--spacing-4);
  box-shadow: var(--shadow-sm);
}

.card-primary {
  background-color: var(--color-yellow-100);
  border: 2px solid var(--color-yellow-400);
}

.card-success {
  background-color: var(--color-green-100);
  border: 2px solid var(--color-green-400);
}

.card-warning {
  background-color: var(--color-orange-100);
  border: 2px solid var(--color-orange-400);
}
</style>
