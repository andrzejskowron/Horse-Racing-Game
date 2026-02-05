import { describe, it, expect, beforeEach } from 'vitest';
import { mount } from '@vue/test-utils';
import HorseList from '@/components/organisms/HorseList.vue';
import Card from '@/components/atoms/Card.vue';
import HorseRow from '@/components/molecules/HorseRow.vue';
import { createMockStore, createMockHorse } from '../../helpers/mockStore';
import type { Store } from 'vuex';
import type { RootState } from '@/store/types';

describe('HorseList.vue', () => {
  let mockStore: Store<RootState>;

  beforeEach(() => {
    const horses = [
      createMockHorse({ id: 'h1', name: 'Thunder', condition: 85, color: '#FF0000' }),
      createMockHorse({ id: 'h2', name: 'Lightning', condition: 90, color: '#00FF00' }),
      createMockHorse({ id: 'h3', name: 'Storm', condition: 75, color: '#0000FF' }),
    ];
    mockStore = createMockStore({
      horses: { allHorses: horses },
    });
  });

  describe('rendering', () => {
    it('should render Card component', () => {
      const wrapper = mount(HorseList, {
        global: {
          plugins: [mockStore],
          components: { Card, HorseRow },
        },
      });

      expect(wrapper.findComponent(Card).exists()).toBe(true);
    });

    it('should render title with horse count', () => {
      const wrapper = mount(HorseList, {
        global: {
          plugins: [mockStore],
          components: { Card, HorseRow },
        },
      });

      expect(wrapper.text()).toContain('Horse List (1 - 3)');
    });

    it('should render table element', () => {
      const wrapper = mount(HorseList, {
        global: {
          plugins: [mockStore],
          components: { Card, HorseRow },
        },
      });

      expect(wrapper.find('.horse-table').exists()).toBe(true);
    });

    it('should render table headers', () => {
      const wrapper = mount(HorseList, {
        global: {
          plugins: [mockStore],
          components: { Card, HorseRow },
        },
      });

      const headers = wrapper.findAll('th');
      expect(headers).toHaveLength(3);
      expect(headers[0].text()).toContain('Name');
      expect(headers[1].text()).toContain('Condition');
      expect(headers[2].text()).toContain('Color');
    });

    it('should have horse-list class', () => {
      const wrapper = mount(HorseList, {
        global: {
          plugins: [mockStore],
          components: { Card, HorseRow },
        },
      });

      expect(wrapper.find('.horse-list').exists()).toBe(true);
    });
  });

  describe('horse rows', () => {
    it('should render HorseRow for each horse', () => {
      const wrapper = mount(HorseList, {
        global: {
          plugins: [mockStore],
          components: { Card, HorseRow },
        },
      });

      const horseRows = wrapper.findAllComponents(HorseRow);
      expect(horseRows).toHaveLength(3);
    });

    it('should pass horse data to HorseRow components', () => {
      const wrapper = mount(HorseList, {
        global: {
          plugins: [mockStore],
          components: { Card, HorseRow },
        },
      });

      const horseRows = wrapper.findAllComponents(HorseRow);
      expect(horseRows[0].props('horse').name).toBe('Thunder');
      expect(horseRows[1].props('horse').name).toBe('Lightning');
      expect(horseRows[2].props('horse').name).toBe('Storm');
    });

    it('should pass starting positions to HorseRow components', () => {
      mockStore = createMockStore({
        horses: {
          allHorses: [createMockHorse({ id: 'h1' })],
          horseStartingPositions: { h1: 5 },
        },
      });

      const wrapper = mount(HorseList, {
        global: {
          plugins: [mockStore],
          components: { Card, HorseRow },
        },
      });

      const horseRow = wrapper.findComponent(HorseRow);
      expect(horseRow.props('startingPosition')).toBe(5);
    });
  });

  describe('store integration', () => {
    it('should get horses from store', () => {
      const wrapper = mount(HorseList, {
        global: {
          plugins: [mockStore],
          components: { Card, HorseRow },
        },
      });

      const horseRows = wrapper.findAllComponents(HorseRow);
      expect(horseRows).toHaveLength(3);
    });

    it('should handle empty horse list', () => {
      mockStore = createMockStore({
        horses: { allHorses: [] },
      });

      const wrapper = mount(HorseList, {
        global: {
          plugins: [mockStore],
          components: { Card, HorseRow },
        },
      });

      expect(wrapper.text()).toContain('Horse List (1 - 0)');
      const horseRows = wrapper.findAllComponents(HorseRow);
      expect(horseRows).toHaveLength(0);
    });

    it('should update when horses change', async () => {
      const wrapper = mount(HorseList, {
        global: {
          plugins: [mockStore],
          components: { Card, HorseRow },
        },
      });

      expect(wrapper.findAllComponents(HorseRow)).toHaveLength(3);

      // Update store state
      mockStore.state.horses.allHorses = [createMockHorse({ id: 'h1' })];
      await wrapper.vm.$nextTick();

      expect(wrapper.findAllComponents(HorseRow)).toHaveLength(1);
    });
  });

  describe('table structure', () => {
    it('should have thead and tbody', () => {
      const wrapper = mount(HorseList, {
        global: {
          plugins: [mockStore],
          components: { Card, HorseRow },
        },
      });

      expect(wrapper.find('thead').exists()).toBe(true);
      expect(wrapper.find('tbody').exists()).toBe(true);
    });

    it('should have table-container for scrolling', () => {
      const wrapper = mount(HorseList, {
        global: {
          plugins: [mockStore],
          components: { Card, HorseRow },
        },
      });

      expect(wrapper.find('.table-container').exists()).toBe(true);
    });
  });
});
