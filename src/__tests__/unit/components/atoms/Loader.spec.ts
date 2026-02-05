import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import Loader from '@/components/atoms/Loader.vue';

describe('Loader.vue', () => {
  describe('rendering', () => {
    it('should render spinner element', () => {
      const wrapper = mount(Loader);

      expect(wrapper.find('.spinner').exists()).toBe(true);
    });

    it('should render loader container', () => {
      const wrapper = mount(Loader);

      expect(wrapper.find('.loader-container').exists()).toBe(true);
    });

    it('should not render message when not provided', () => {
      const wrapper = mount(Loader);

      expect(wrapper.find('.loader-message').exists()).toBe(false);
    });

    it('should render message when provided', () => {
      const wrapper = mount(Loader, {
        props: { message: 'Loading...' },
      });

      expect(wrapper.find('.loader-message').exists()).toBe(true);
      expect(wrapper.find('.loader-message').text()).toBe('Loading...');
    });
  });

  describe('props', () => {
    it('should accept size prop', () => {
      const wrapper = mount(Loader, {
        props: { size: 'large' },
      });

      // Using type assertion due to Vue Test Utils limitation with TypeScript type inference
      // See: https://github.com/vuejs/test-utils/issues/194
      expect((wrapper.props() as { size: string }).size).toBe('large');
    });

    it('should default size to medium', () => {
      const wrapper = mount(Loader);

      // Using type assertion due to Vue Test Utils limitation with TypeScript type inference
      expect((wrapper.props() as { size: string }).size).toBe('medium');
    });

    it('should accept message prop', () => {
      const wrapper = mount(Loader, {
        props: { message: 'Please wait...' },
      });

      // Using type assertion due to Vue Test Utils limitation with TypeScript type inference
      expect((wrapper.props() as { message: string }).message).toBe('Please wait...');
    });

    it('should default message to empty string', () => {
      const wrapper = mount(Loader);

      // Using type assertion due to Vue Test Utils limitation with TypeScript type inference
      expect((wrapper.props() as { message: string }).message).toBe('');
    });

    it('should accept all valid size values', () => {
      const sizes = ['small', 'medium', 'large'] as const;

      sizes.forEach((size) => {
        const wrapper = mount(Loader, {
          props: { size },
        });

        // Using type assertion due to Vue Test Utils limitation with TypeScript type inference
        expect((wrapper.props() as { size: string }).size).toBe(size);
      });
    });
  });

  describe('message display', () => {
    it('should display custom message text', () => {
      const message = 'Calculating race results...';
      const wrapper = mount(Loader, {
        props: { message },
      });

      expect(wrapper.text()).toContain(message);
    });

    it('should handle empty message string', () => {
      const wrapper = mount(Loader, {
        props: { message: '' },
      });

      expect(wrapper.find('.loader-message').exists()).toBe(false);
    });

    it('should handle long message text', () => {
      const longMessage = 'This is a very long loading message that should still be displayed correctly';
      const wrapper = mount(Loader, {
        props: { message: longMessage },
      });

      expect(wrapper.find('.loader-message').text()).toBe(longMessage);
    });

    it('should conditionally render message paragraph', () => {
      const wrapperWithMessage = mount(Loader, {
        props: { message: 'Loading' },
      });
      const wrapperWithoutMessage = mount(Loader);

      expect(wrapperWithMessage.find('p').exists()).toBe(true);
      expect(wrapperWithoutMessage.find('p').exists()).toBe(false);
    });
  });

  describe('structure', () => {
    it('should have correct DOM structure', () => {
      const wrapper = mount(Loader, {
        props: { message: 'Loading...' },
      });

      const container = wrapper.find('.loader-container');
      expect(container.exists()).toBe(true);
      expect(container.find('.spinner').exists()).toBe(true);
      expect(container.find('.loader-message').exists()).toBe(true);
    });

    it('should render spinner before message', () => {
      const wrapper = mount(Loader, {
        props: { message: 'Loading...' },
      });

      const container = wrapper.find('.loader-container');
      const children = container.element.children;

      expect(children[0].classList.contains('spinner')).toBe(true);
      expect(children[1].classList.contains('loader-message')).toBe(true);
    });
  });

  describe('accessibility', () => {
    it('should have semantic structure', () => {
      const wrapper = mount(Loader, {
        props: { message: 'Loading data...' },
      });

      expect(wrapper.find('p').exists()).toBe(true);
    });

    it('should display message text for screen readers', () => {
      const wrapper = mount(Loader, {
        props: { message: 'Loading content' },
      });

      const message = wrapper.find('.loader-message');
      expect(message.text()).toBe('Loading content');
    });
  });
});
