import { describe, it, expect, vi, beforeEach } from 'vitest';
import { mount } from '@vue/test-utils';
import { defineComponent, h } from 'vue';
import ErrorBoundary from '@/components/ErrorBoundary.vue';

// Component that works normally
const NormalComponent = defineComponent({
  name: 'NormalComponent',
  setup() {
    return () => h('div', { class: 'normal-content' }, 'Normal content');
  },
});

describe('ErrorBoundary.vue', () => {
  beforeEach(() => {
    // Clear console.error mock before each test
    vi.clearAllMocks();
  });

  describe('rendering', () => {
    it('should render children normally when no error occurs', () => {
      const wrapper = mount(ErrorBoundary, {
        slots: {
          default: () => h(NormalComponent),
        },
      });

      // Should not display error UI
      expect(wrapper.find('.error-boundary').exists()).toBe(false);

      // Should render normal content
      expect(wrapper.find('.normal-content').exists()).toBe(true);
      expect(wrapper.find('.normal-content').text()).toBe('Normal content');
    });

    it('should render slot content', () => {
      const wrapper = mount(ErrorBoundary, {
        slots: {
          default: '<div class="test-content">Test Content</div>',
        },
      });

      expect(wrapper.find('.test-content').exists()).toBe(true);
      expect(wrapper.find('.test-content').text()).toBe('Test Content');
    });
  });

  describe('error state management', () => {
    it('should have error state initially null', () => {
      const wrapper = mount(ErrorBoundary, {
        slots: {
          default: () => h(NormalComponent),
        },
      });

      // Access component's internal state
      expect(wrapper.vm.error).toBeNull();
    });

    it('should reset error state when reset is called', async () => {
      const wrapper = mount(ErrorBoundary, {
        slots: {
          default: () => h(NormalComponent),
        },
      });

      // Manually set error to simulate error state
      wrapper.vm.error = new Error('Test error');
      await wrapper.vm.$nextTick();

      // Verify error is displayed
      expect(wrapper.find('.error-boundary').exists()).toBe(true);
      expect(wrapper.find('.error-message').text()).toBe('Test error');

      // Click Try Again button
      const tryAgainButton = wrapper.find('.error-button');
      await tryAgainButton.trigger('click');

      // Error should be cleared
      expect(wrapper.vm.error).toBeNull();
    });
  });

  describe('error display', () => {
    it('should display error UI when error is set', async () => {
      const wrapper = mount(ErrorBoundary, {
        slots: {
          default: () => h(NormalComponent),
        },
      });

      // Manually set error
      wrapper.vm.error = new Error('Test error message');
      await wrapper.vm.$nextTick();

      // Should display error UI
      expect(wrapper.find('.error-boundary').exists()).toBe(true);
      expect(wrapper.find('.error-title').text()).toContain('Something went wrong');
      expect(wrapper.find('.error-message').text()).toBe('Test error message');
    });

    it('should display error icon', async () => {
      const wrapper = mount(ErrorBoundary, {
        slots: {
          default: () => h(NormalComponent),
        },
      });

      wrapper.vm.error = new Error('Test error');
      await wrapper.vm.$nextTick();

      const errorTitle = wrapper.find('.error-title');
      expect(errorTitle.text()).toContain('⚠️');
    });

    it('should have proper styling classes', async () => {
      const wrapper = mount(ErrorBoundary, {
        slots: {
          default: () => h(NormalComponent),
        },
      });

      wrapper.vm.error = new Error('Test error');
      await wrapper.vm.$nextTick();

      expect(wrapper.find('.error-boundary').exists()).toBe(true);
      expect(wrapper.find('.error-content').exists()).toBe(true);
      expect(wrapper.find('.error-title').exists()).toBe(true);
      expect(wrapper.find('.error-message').exists()).toBe(true);
      expect(wrapper.find('.error-actions').exists()).toBe(true);
      expect(wrapper.find('.error-button').exists()).toBe(true);
    });

    it('should have Try Again button', async () => {
      const wrapper = mount(ErrorBoundary, {
        slots: {
          default: () => h(NormalComponent),
        },
      });

      wrapper.vm.error = new Error('Test error');
      await wrapper.vm.$nextTick();

      const button = wrapper.find('.error-button');
      expect(button.exists()).toBe(true);
      expect(button.text()).toBe('Try Again');
    });
  });

  describe('reset functionality', () => {
    it('should hide error UI after reset', async () => {
      const wrapper = mount(ErrorBoundary, {
        slots: {
          default: () => h(NormalComponent),
        },
      });

      // Set error
      wrapper.vm.error = new Error('Test error');
      await wrapper.vm.$nextTick();
      expect(wrapper.find('.error-boundary').exists()).toBe(true);

      // Reset
      await wrapper.find('.error-button').trigger('click');
      await wrapper.vm.$nextTick();

      // Error UI should be hidden
      expect(wrapper.find('.error-boundary').exists()).toBe(false);
      // Normal content should be visible again
      expect(wrapper.find('.normal-content').exists()).toBe(true);
    });
  });
});
