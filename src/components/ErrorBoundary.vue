<template>
  <div
    v-if="error"
    class="error-boundary"
  >
    <div class="error-content">
      <h2 class="error-title">
        ⚠️ Something went wrong
      </h2>
      <p class="error-message">
        {{ error.message }}
      </p>
      <div class="error-actions">
        <button
          class="error-button"
          @click="reset"
        >
          Try Again
        </button>
      </div>
    </div>
  </div>
  <slot v-else />
</template>

<script setup lang="ts">
import { ref, onErrorCaptured } from 'vue';

const error = ref<Error | null>(null);

onErrorCaptured((err) => {
  error.value = err instanceof Error ? err : new Error(String(err));

  // Log error to console for debugging
  console.error('Error caught by ErrorBoundary:', err);

  // Prevent error from propagating further
  return false;
});

const reset = () => {
  error.value = null;
};
</script>

<style scoped>
.error-boundary {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--color-background);
  padding: var(--spacing-6);
}

.error-content {
  max-width: 600px;
  background-color: var(--color-white);
  border-radius: var(--radius-lg);
  padding: var(--spacing-8);
  box-shadow: var(--shadow-lg);
  text-align: center;
}

.error-title {
  margin: 0 0 var(--spacing-4) 0;
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-danger);
}

.error-message {
  margin: 0 0 var(--spacing-6) 0;
  font-size: var(--font-size-lg);
  color: var(--color-text-secondary);
  line-height: 1.6;
}

.error-actions {
  display: flex;
  justify-content: center;
  gap: var(--spacing-4);
}

.error-button {
  padding: var(--spacing-3) var(--spacing-6);
  border: none;
  border-radius: var(--radius-sm);
  font-size: var(--font-size-md);
  font-weight: var(--font-weight-semibold);
  cursor: pointer;
  transition: all var(--transition-base);
  text-transform: uppercase;
  letter-spacing: var(--letter-spacing-wide);
  background-color: var(--color-primary);
  color: var(--color-white);
}

.error-button:hover {
  background-color: var(--color-primary-dark);
  transform: translateY(-1px);
  box-shadow: var(--shadow-md);
}

.error-button:active {
  transform: translateY(0);
}
</style>
