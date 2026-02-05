/**
 * Composable for managing toast notifications
 * Provides a reusable way to show temporary messages to users
 */
import { ref, readonly } from 'vue';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface Toast {
  id: string;
  message: string;
  type: ToastType;
  duration: number;
}

const toasts = ref<Toast[]>([]);
let toastIdCounter = 0;

export function useToast() {
  const show = (
    message: string,
    type: ToastType = 'info',
    duration: number = 5000
  ) => {
    const id = `toast-${++toastIdCounter}`;
    
    const toast: Toast = {
      id,
      message,
      type,
      duration,
    };

    toasts.value.push(toast);

    // Auto-dismiss after duration
    if (duration > 0) {
      setTimeout(() => {
        dismiss(id);
      }, duration);
    }

    return id;
  };

  const dismiss = (id: string) => {
    const index = toasts.value.findIndex(t => t.id === id);
    if (index !== -1) {
      toasts.value.splice(index, 1);
    }
  };

  const dismissAll = () => {
    toasts.value = [];
  };

  const success = (message: string, duration?: number) => {
    return show(message, 'success', duration);
  };

  const error = (message: string, duration?: number) => {
    return show(message, 'error', duration);
  };

  const warning = (message: string, duration?: number) => {
    return show(message, 'warning', duration);
  };

  const info = (message: string, duration?: number) => {
    return show(message, 'info', duration);
  };

  return {
    toasts: readonly(toasts),
    show,
    dismiss,
    dismissAll,
    success,
    error,
    warning,
    info,
  };
}

