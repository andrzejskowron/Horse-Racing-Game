<template>
  <button
    :class="['btn', `btn-${variant}`, { 'btn-disabled': disabled }]"
    :disabled="disabled"
    :aria-label="ariaLabel"
    :aria-pressed="ariaPressed"
    @click="handleClick"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
const props = defineProps({
  variant: {
    type: String as () => 'primary' | 'secondary' | 'success' | 'danger',
    default: 'primary',
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  ariaLabel: {
    type: String,
    default: undefined,
  },
  ariaPressed: {
    type: Boolean,
    default: undefined,
  },
});

const emit = defineEmits<{
  click: [event: MouseEvent];
}>();

const handleClick = (event: MouseEvent) => {
  if (!props.disabled) {
    emit('click', event);
  }
};
</script>

<style scoped lang="scss">
@use '@/styles/breakpoints' as *;

.btn {
  padding: var(--spacing-2) var(--spacing-5);
  border: none;
  border-radius: var(--radius-sm);
  font-size: var(--font-size-md);
  font-weight: var(--font-weight-semibold);
  cursor: pointer;
  transition: all var(--transition-base);
  text-transform: uppercase;
  letter-spacing: var(--letter-spacing-wide);
}

.btn-primary {
  background-color: var(--color-primary);
  color: var(--color-white);
}

.btn-primary:hover:not(.btn-disabled) {
  background-color: var(--color-primary-dark);
}

.btn-secondary {
  background-color: var(--color-secondary);
  color: var(--color-white);
}

.btn-secondary:hover:not(.btn-disabled) {
  background-color: var(--color-secondary-dark);
}

.btn-success {
  background-color: var(--color-success);
  color: var(--color-white);
}

.btn-success:hover:not(.btn-disabled) {
  background-color: var(--color-success-dark);
}

.btn-danger {
  background-color: var(--color-danger);
  color: var(--color-white);
}

.btn-danger:hover:not(.btn-disabled) {
  background-color: var(--color-danger-dark);
}

.btn-disabled {
  opacity: var(--opacity-disabled);
  cursor: not-allowed;
}

/* Responsive adjustments for mobile - ensure touch targets are at least 44px */
@media (max-width: $breakpoint-sm) {
  .btn {
    padding: var(--spacing-3) var(--spacing-4);
    font-size: var(--font-size-sm);
    min-height: 44px; /* Minimum touch target size for accessibility */
  }
}
</style>
