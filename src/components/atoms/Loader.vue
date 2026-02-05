<template>
  <div class="loader-container">
    <div class="spinner" />
    <p
      v-if="message"
      class="loader-message"
    >
      {{ message }}
    </p>
  </div>
</template>

<script setup lang="ts">
defineProps({
  size: {
    type: String as () => 'small' | 'medium' | 'large',
    default: 'medium',
  },
  message: {
    type: String,
    default: '',
  },
});
</script>

<style scoped>
.loader-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-6);
  gap: var(--spacing-3);
}

.spinner {
  border: 4px solid var(--color-border);
  border-top: 4px solid var(--color-primary);
  border-radius: 50%;
  width: 48px;
  height: 48px;
  animation: spin 1s linear infinite;
}

.loader-message {
  margin: 0;
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
  text-align: center;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
</style>
