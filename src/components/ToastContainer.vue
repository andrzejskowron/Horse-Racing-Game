<template>
  <div
    class="toast-container"
    aria-live="polite"
    aria-atomic="false"
  >
    <TransitionGroup name="toast">
      <div
        v-for="toast in toasts"
        :key="toast.id"
        :class="['toast', `toast-${toast.type}`]"
        role="alert"
        :aria-label="`${toast.type} notification: ${toast.message}`"
      >
        <span class="toast-icon">{{ getIcon(toast.type) }}</span>
        <span class="toast-message">{{ toast.message }}</span>
        <button
          class="toast-dismiss"
          :aria-label="`Dismiss ${toast.type} notification`"
          @click="dismiss(toast.id)"
        >
          ✕
        </button>
      </div>
    </TransitionGroup>
  </div>
</template>

<script setup lang="ts">
import { useToast, type ToastType } from '@/composables/useToast';

const { toasts, dismiss } = useToast();

const getIcon = (type: ToastType): string => {
  const icons: Record<ToastType, string> = {
    success: '✓',
    error: '⚠️',
    warning: '⚡',
    info: 'ℹ️',
  };
  return icons[type];
};
</script>

<style scoped lang="scss">
@use '@/styles/breakpoints' as *;

.toast-container {
  position: fixed;
  top: var(--spacing-6);
  right: var(--spacing-6);
  z-index: 9999;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-3);
  max-width: 400px;
  pointer-events: none;
}

.toast {
  display: flex;
  align-items: center;
  gap: var(--spacing-3);
  padding: var(--spacing-4) var(--spacing-5);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-lg);
  font-size: var(--font-size-md);
  font-weight: var(--font-weight-semibold);
  pointer-events: auto;
  min-width: 300px;
}

.toast-icon {
  font-size: var(--font-size-xl);
  flex-shrink: 0;
}

.toast-message {
  flex: 1;
  word-break: break-word;
}

.toast-dismiss {
  background: transparent;
  border: none;
  color: inherit;
  font-size: var(--font-size-lg);
  cursor: pointer;
  padding: var(--spacing-1);
  opacity: 0.7;
  transition: opacity var(--transition-base);
  flex-shrink: 0;
}

.toast-dismiss:hover {
  opacity: 1;
}

.toast-success {
  background-color: var(--color-success);
  color: var(--color-white);
}

.toast-error {
  background-color: var(--color-danger);
  color: var(--color-white);
}

.toast-warning {
  background-color: var(--color-warning, #f59e0b);
  color: var(--color-white);
}

.toast-info {
  background-color: var(--color-primary);
  color: var(--color-white);
}

/* Toast animations */
.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}

.toast-enter-from {
  opacity: 0;
  transform: translateX(100%);
}

.toast-leave-to {
  opacity: 0;
  transform: translateX(100%) scale(0.8);
}

.toast-move {
  transition: transform 0.3s ease;
}

@media (max-width: $breakpoint-md) {
  .toast-container {
    top: var(--spacing-4);
    right: var(--spacing-4);
    left: var(--spacing-4);
    max-width: none;
  }

  .toast {
    min-width: auto;
  }
}
</style>
