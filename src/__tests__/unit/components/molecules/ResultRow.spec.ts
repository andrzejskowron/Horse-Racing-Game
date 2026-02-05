import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import ResultRow from '@/components/molecules/ResultRow.vue';
import type { RaceResult } from '@/types/Race';

describe('ResultRow.vue', () => {
  const createMockResult = (overrides: Partial<RaceResult> = {}): RaceResult => ({
    horseId: 'horse-1',
    horseName: 'Test Horse',
    position: 1,
    time: 5000,
    ...overrides,
  });

  describe('rendering', () => {
    it('should render horse position', () => {
      const result = createMockResult({ position: 3 });
      const wrapper = mount(ResultRow, {
        props: { result },
      });

      expect(wrapper.text()).toContain('3');
    });

    it('should render horse name', () => {
      const result = createMockResult({ horseName: 'Lightning Strike' });
      const wrapper = mount(ResultRow, {
        props: { result },
      });

      expect(wrapper.text()).toContain('Lightning Strike');
    });

    it('should be a table row element', () => {
      const result = createMockResult();
      const wrapper = mount(ResultRow, {
        props: { result },
      });

      expect(wrapper.element.tagName).toBe('TR');
    });

    it('should have result-row class', () => {
      const result = createMockResult();
      const wrapper = mount(ResultRow, {
        props: { result },
      });

      expect(wrapper.classes()).toContain('result-row');
    });
  });

  describe('table structure', () => {
    it('should have two table cells', () => {
      const result = createMockResult();
      const wrapper = mount(ResultRow, {
        props: { result },
      });

      const cells = wrapper.findAll('td');
      expect(cells).toHaveLength(2);
    });

    it('should have position cell with correct class', () => {
      const result = createMockResult();
      const wrapper = mount(ResultRow, {
        props: { result },
      });

      const positionCell = wrapper.find('.result-position');
      expect(positionCell.exists()).toBe(true);
    });

    it('should have name cell with correct class', () => {
      const result = createMockResult();
      const wrapper = mount(ResultRow, {
        props: { result },
      });

      const nameCell = wrapper.find('.result-name');
      expect(nameCell.exists()).toBe(true);
    });

    it('should render position in first cell', () => {
      const result = createMockResult({ position: 2 });
      const wrapper = mount(ResultRow, {
        props: { result },
      });

      const cells = wrapper.findAll('td');
      expect(cells[0].text()).toBe('2');
    });

    it('should render name in second cell', () => {
      const result = createMockResult({ horseName: 'Storm Chaser' });
      const wrapper = mount(ResultRow, {
        props: { result },
      });

      const cells = wrapper.findAll('td');
      expect(cells[1].text()).toBe('Storm Chaser');
    });
  });

  describe('props', () => {
    it('should accept result prop', () => {
      const result = createMockResult({
        horseId: 'h-123',
        horseName: 'Winner',
        position: 1,
        time: 4500,
      });
      const wrapper = mount(ResultRow, {
        props: { result },
      });

      // Using type assertion due to Vue Test Utils limitation with TypeScript type inference
      // See: https://github.com/vuejs/test-utils/issues/194
      expect((wrapper.props() as { result: typeof result }).result).toEqual(result);
    });

    it('should handle different positions', () => {
      const positions = [1, 2, 3, 4, 5, 10];

      positions.forEach((position) => {
        const result = createMockResult({ position });
        const wrapper = mount(ResultRow, {
          props: { result },
        });

        expect(wrapper.text()).toContain(position.toString());
      });
    });

    it('should handle different horse names', () => {
      const names = ['Thunder', 'Lightning', 'Storm', 'Wind'];

      names.forEach((name) => {
        const result = createMockResult({ horseName: name });
        const wrapper = mount(ResultRow, {
          props: { result },
        });

        expect(wrapper.text()).toContain(name);
      });
    });
  });

  describe('data display', () => {
    it('should display position as number', () => {
      const result = createMockResult({ position: 7 });
      const wrapper = mount(ResultRow, {
        props: { result },
      });

      const positionCell = wrapper.find('.result-position');
      expect(positionCell.text()).toBe('7');
    });

    it('should display horse name as text', () => {
      const result = createMockResult({ horseName: 'Midnight Runner' });
      const wrapper = mount(ResultRow, {
        props: { result },
      });

      const nameCell = wrapper.find('.result-name');
      expect(nameCell.text()).toBe('Midnight Runner');
    });
  });
});
