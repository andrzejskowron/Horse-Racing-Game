import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import Badge from '@/components/atoms/Badge.vue';

describe('Badge.vue', () => {
  describe('rendering', () => {
    it('should render slot content', () => {
      const wrapper = mount(Badge, {
        props: { color: '#FF0000' },
        slots: {
          default: 'Test Badge',
        },
      });

      expect(wrapper.text()).toBe('Test Badge');
    });

    it('should apply background color from props', () => {
      const color = '#FF5733';
      const wrapper = mount(Badge, {
        props: { color },
      });

      // Browser converts hex to RGB format
      expect(wrapper.attributes('style')).toContain('background-color: rgb(255, 87, 51)');
    });

    it('should have badge class', () => {
      const wrapper = mount(Badge, {
        props: { color: '#000000' },
      });

      expect(wrapper.classes()).toContain('badge');
    });

    it('should be a span element', () => {
      const wrapper = mount(Badge, {
        props: { color: '#000000' },
      });

      expect(wrapper.element.tagName).toBe('SPAN');
    });
  });

  describe('props', () => {
    it('should require color prop', () => {
      const wrapper = mount(Badge, {
        props: { color: '#123456' },
      });

      // Using type assertion due to Vue Test Utils limitation with TypeScript type inference
      // See: https://github.com/vuejs/test-utils/issues/194
      expect((wrapper.props() as { color: string }).color).toBe('#123456');
    });

    it('should accept hex color values', () => {
      const hexColors = [
        { hex: '#FF0000', rgb: 'rgb(255, 0, 0)' },
        { hex: '#00FF00', rgb: 'rgb(0, 255, 0)' },
        { hex: '#0000FF', rgb: 'rgb(0, 0, 255)' },
        { hex: '#FFFFFF', rgb: 'rgb(255, 255, 255)' },
        { hex: '#000000', rgb: 'rgb(0, 0, 0)' },
      ];

      hexColors.forEach(({ hex, rgb }) => {
        const wrapper = mount(Badge, {
          props: { color: hex },
        });

        // Browser converts hex to RGB format
        expect(wrapper.attributes('style')).toContain(`background-color: ${rgb}`);
      });
    });

    it('should accept CSS color names', () => {
      const wrapper = mount(Badge, {
        props: { color: 'red' },
      });

      expect(wrapper.attributes('style')).toContain('background-color: red');
    });

    it('should accept RGB color values', () => {
      const wrapper = mount(Badge, {
        props: { color: 'rgb(255, 0, 0)' },
      });

      expect(wrapper.attributes('style')).toContain('background-color: rgb(255, 0, 0)');
    });
  });

  describe('content', () => {
    it('should render text content', () => {
      const wrapper = mount(Badge, {
        props: { color: '#000000' },
        slots: {
          default: 'Pending',
        },
      });

      expect(wrapper.text()).toBe('Pending');
    });

    it('should render HTML content in slot', () => {
      const wrapper = mount(Badge, {
        props: { color: '#000000' },
        slots: {
          default: '<strong>Bold Text</strong>',
        },
      });

      expect(wrapper.html()).toContain('<strong>Bold Text</strong>');
    });

    it('should handle empty slot', () => {
      const wrapper = mount(Badge, {
        props: { color: '#000000' },
      });

      expect(wrapper.text()).toBe('');
    });
  });

  describe('styling', () => {
    it('should apply inline style for background color', () => {
      const color = '#ABCDEF';
      const wrapper = mount(Badge, {
        props: { color },
      });

      const style = wrapper.attributes('style');
      expect(style).toBeDefined();
      expect(style).toContain('background-color');
      // Browser converts hex to RGB format
      expect(style).toContain('rgb(171, 205, 239)');
    });
  });
});
