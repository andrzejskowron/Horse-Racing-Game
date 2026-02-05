import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import Button from '@/components/atoms/Button.vue';

describe('Button.vue', () => {
  describe('rendering', () => {
    it('should render slot content', () => {
      const wrapper = mount(Button, {
        slots: {
          default: 'Click Me',
        },
      });

      expect(wrapper.text()).toBe('Click Me');
    });

    it('should apply primary variant class by default', () => {
      const wrapper = mount(Button);

      expect(wrapper.classes()).toContain('btn-primary');
    });

    it('should apply correct variant class when specified', () => {
      const variants = ['primary', 'secondary', 'success', 'danger'] as const;

      variants.forEach((variant) => {
        const wrapper = mount(Button, {
          props: { variant },
        });

        expect(wrapper.classes()).toContain(`btn-${variant}`);
      });
    });

    it('should apply disabled class when disabled', () => {
      const wrapper = mount(Button, {
        props: { disabled: true },
      });

      expect(wrapper.classes()).toContain('btn-disabled');
    });

    it('should have disabled attribute when disabled prop is true', () => {
      const wrapper = mount(Button, {
        props: { disabled: true },
      });

      expect(wrapper.attributes('disabled')).toBeDefined();
    });

    it('should not have disabled attribute when disabled prop is false', () => {
      const wrapper = mount(Button, {
        props: { disabled: false },
      });

      expect(wrapper.attributes('disabled')).toBeUndefined();
    });
  });

  describe('events', () => {
    it('should emit click event when clicked and not disabled', async () => {
      const wrapper = mount(Button, {
        props: { disabled: false },
      });

      await wrapper.trigger('click');

      expect(wrapper.emitted('click')).toBeTruthy();
      expect(wrapper.emitted('click')).toHaveLength(1);
    });

    it('should not emit click event when disabled', async () => {
      const wrapper = mount(Button, {
        props: { disabled: true },
      });

      await wrapper.trigger('click');

      expect(wrapper.emitted('click')).toBeFalsy();
    });

    it('should pass MouseEvent to click handler', async () => {
      const wrapper = mount(Button);

      await wrapper.trigger('click');

      const emittedEvents = wrapper.emitted('click');
      expect(emittedEvents).toBeTruthy();
      expect(emittedEvents![0][0]).toBeInstanceOf(MouseEvent);
    });
  });

  describe('props', () => {
    it('should accept variant prop', () => {
      const wrapper = mount(Button, {
        props: { variant: 'success' },
      });

      // Using type assertion due to Vue Test Utils limitation with TypeScript type inference
      // See: https://github.com/vuejs/test-utils/issues/194
      expect((wrapper.props() as { variant: string }).variant).toBe('success');
    });

    it('should accept disabled prop', () => {
      const wrapper = mount(Button, {
        props: { disabled: true },
      });

      // Using type assertion due to Vue Test Utils limitation with TypeScript type inference
      expect((wrapper.props() as { disabled: boolean }).disabled).toBe(true);
    });

    it('should default disabled to false', () => {
      const wrapper = mount(Button);

      // Using type assertion due to Vue Test Utils limitation with TypeScript type inference
      expect((wrapper.props() as { disabled: boolean }).disabled).toBe(false);
    });

    it('should default variant to primary', () => {
      const wrapper = mount(Button);

      // Using type assertion due to Vue Test Utils limitation with TypeScript type inference
      expect((wrapper.props() as { variant: string }).variant).toBe('primary');
    });
  });

  describe('accessibility', () => {
    it('should be a button element', () => {
      const wrapper = mount(Button);

      expect(wrapper.element.tagName).toBe('BUTTON');
    });

    it('should be keyboard accessible when not disabled', () => {
      const wrapper = mount(Button, {
        props: { disabled: false },
      });

      expect(wrapper.attributes('disabled')).toBeUndefined();
    });

    it('should not be keyboard accessible when disabled', () => {
      const wrapper = mount(Button, {
        props: { disabled: true },
      });

      expect(wrapper.attributes('disabled')).toBeDefined();
    });
  });
});
