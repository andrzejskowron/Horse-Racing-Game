import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import HorseRow from '@/components/molecules/HorseRow.vue';
import Badge from '@/components/atoms/Badge.vue';
import { createMockHorse } from '../../helpers/mockStore';

describe('HorseRow.vue', () => {
  describe('rendering', () => {
    it('should render horse name', () => {
      const horse = createMockHorse({ name: 'Thunder Bolt' });
      const wrapper = mount(HorseRow, {
        props: { horse },
        global: {
          components: { Badge },
        },
      });

      expect(wrapper.text()).toContain('Thunder Bolt');
    });

    it('should render horse condition', () => {
      const horse = createMockHorse({ condition: 85 });
      const wrapper = mount(HorseRow, {
        props: { horse },
        global: {
          components: { Badge },
        },
      });

      expect(wrapper.text()).toContain('85');
    });

    it('should render Badge component with horse color', () => {
      const horse = createMockHorse({ color: '#FF5733' });
      const wrapper = mount(HorseRow, {
        props: { horse },
        global: {
          components: { Badge },
        },
      });

      const badge = wrapper.findComponent(Badge);
      expect(badge.exists()).toBe(true);
      expect(badge.props('color')).toBe('#FF5733');
    });

    it('should render horse color text in badge', () => {
      const horse = createMockHorse({ color: '#FF5733' });
      const wrapper = mount(HorseRow, {
        props: { horse },
        global: {
          components: { Badge },
        },
      });

      const badge = wrapper.findComponent(Badge);
      expect(badge.text()).toBe('#FF5733');
    });

    it('should be a table row element', () => {
      const horse = createMockHorse();
      const wrapper = mount(HorseRow, {
        props: { horse },
        global: {
          components: { Badge },
        },
      });

      expect(wrapper.element.tagName).toBe('TR');
    });
  });

  describe('starting position', () => {
    it('should display starting position when provided', () => {
      const horse = createMockHorse({ name: 'Fast Runner' });
      const wrapper = mount(HorseRow, {
        props: {
          horse,
          startingPosition: 5,
        },
        global: {
          components: { Badge },
        },
      });

      expect(wrapper.text()).toContain('(5)');
    });

    it('should not display starting position when not provided', () => {
      const horse = createMockHorse({ name: 'Fast Runner' });
      const wrapper = mount(HorseRow, {
        props: { horse },
        global: {
          components: { Badge },
        },
      });

      expect(wrapper.text()).not.toContain('(');
      expect(wrapper.text()).not.toContain(')');
    });

    it('should display starting position next to horse name', () => {
      const horse = createMockHorse({ name: 'Speedy' });
      const wrapper = mount(HorseRow, {
        props: {
          horse,
          startingPosition: 3,
        },
        global: {
          components: { Badge },
        },
      });

      const nameCell = wrapper.find('.horse-name');
      expect(nameCell.text()).toContain('Speedy');
      expect(nameCell.text()).toContain('(3)');
    });
  });

  describe('table structure', () => {
    it('should have three table cells', () => {
      const horse = createMockHorse();
      const wrapper = mount(HorseRow, {
        props: { horse },
        global: {
          components: { Badge },
        },
      });

      const cells = wrapper.findAll('td');
      expect(cells).toHaveLength(3);
    });

    it('should have correct cell classes', () => {
      const horse = createMockHorse();
      const wrapper = mount(HorseRow, {
        props: { horse },
        global: {
          components: { Badge },
        },
      });

      expect(wrapper.find('.horse-name').exists()).toBe(true);
      expect(wrapper.find('.horse-condition').exists()).toBe(true);
      expect(wrapper.find('.horse-color').exists()).toBe(true);
    });

    it('should have horse-row class', () => {
      const horse = createMockHorse();
      const wrapper = mount(HorseRow, {
        props: { horse },
        global: {
          components: { Badge },
        },
      });

      expect(wrapper.classes()).toContain('horse-row');
    });
  });

  describe('props', () => {
    it('should accept horse prop', () => {
      const horse = createMockHorse({ id: 'test-123' });
      const wrapper = mount(HorseRow, {
        props: { horse },
        global: {
          components: { Badge },
        },
      });

      // Using type assertion due to Vue Test Utils limitation with TypeScript type inference
      // See: https://github.com/vuejs/test-utils/issues/194
      expect((wrapper.props() as { horse: typeof horse }).horse).toEqual(horse);
    });

    it('should accept optional startingPosition prop', () => {
      const horse = createMockHorse();
      const wrapper = mount(HorseRow, {
        props: {
          horse,
          startingPosition: 7,
        },
        global: {
          components: { Badge },
        },
      });

      // Using type assertion due to Vue Test Utils limitation with TypeScript type inference
      expect((wrapper.props() as { startingPosition: number }).startingPosition).toBe(7);
    });
  });
});
