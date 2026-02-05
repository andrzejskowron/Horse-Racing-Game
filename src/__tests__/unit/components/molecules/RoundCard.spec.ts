import { describe, it, expect, beforeEach } from 'vitest';
import { mount } from '@vue/test-utils';
import RoundCard from '@/components/molecules/RoundCard.vue';
import Loader from '@/components/atoms/Loader.vue';
import { createMockStore, createMockRace, createMockHorse } from '../../helpers/mockStore';
import type { Store } from 'vuex';
import type { RootState } from '@/store/types';

describe('RoundCard.vue', () => {
  let mockStore: Store<RootState>;

  beforeEach(() => {
    const horses = [
      createMockHorse({ id: 'h1', name: 'Horse 1' }),
      createMockHorse({ id: 'h2', name: 'Horse 2' }),
    ];
    mockStore = createMockStore({
      horses: { allHorses: horses },
    });
  });

  describe('rendering', () => {
    it('should render lap label with round and distance', () => {
      const race = createMockRace({ round: 1, distance: 1200 });
      const wrapper = mount(RoundCard, {
        props: { race },
        global: {
          plugins: [mockStore],
          components: { Loader },
        },
      });

      expect(wrapper.text()).toContain('1st Lap');
      expect(wrapper.text()).toContain('1200m');
    });

    it('should render table when not loading', () => {
      const race = createMockRace({ participants: ['h1', 'h2'] });
      const wrapper = mount(RoundCard, {
        props: { race, isLoading: false },
        global: {
          plugins: [mockStore],
          components: { Loader },
        },
      });

      expect(wrapper.find('.round-table').exists()).toBe(true);
      expect(wrapper.findComponent(Loader).exists()).toBe(false);
    });

    it('should render loader when loading', () => {
      const race = createMockRace();
      const wrapper = mount(RoundCard, {
        props: { race, isLoading: true },
        global: {
          plugins: [mockStore],
          components: { Loader },
        },
      });

      expect(wrapper.findComponent(Loader).exists()).toBe(true);
      expect(wrapper.find('.round-table').exists()).toBe(false);
    });

    it('should have round-card class', () => {
      const race = createMockRace();
      const wrapper = mount(RoundCard, {
        props: { race },
        global: {
          plugins: [mockStore],
          components: { Loader },
        },
      });

      expect(wrapper.classes()).toContain('round-card');
    });

    it('should have is-result class when isResult is true', () => {
      const race = createMockRace();
      const wrapper = mount(RoundCard, {
        props: { race, isResult: true },
        global: {
          plugins: [mockStore],
          components: { Loader },
        },
      });

      expect(wrapper.classes()).toContain('is-result');
    });
  });

  describe('program mode (isResult=false)', () => {
    it('should display participant names', () => {
      const race = createMockRace({ participants: ['h1', 'h2'] });
      const wrapper = mount(RoundCard, {
        props: { race, isResult: false },
        global: {
          plugins: [mockStore],
          components: { Loader },
        },
      });

      expect(wrapper.text()).toContain('Horse 1');
      expect(wrapper.text()).toContain('Horse 2');
    });

    it('should display # header for position column', () => {
      const race = createMockRace({ participants: ['h1'] });
      const wrapper = mount(RoundCard, {
        props: { race, isResult: false },
        global: {
          plugins: [mockStore],
          components: { Loader },
        },
      });

      const headers = wrapper.findAll('th');
      expect(headers[0].text()).toBe('#');
    });

    it('should not display Time column', () => {
      const race = createMockRace({ participants: ['h1'] });
      const wrapper = mount(RoundCard, {
        props: { race, isResult: false },
        global: {
          plugins: [mockStore],
          components: { Loader },
        },
      });

      expect(wrapper.text()).not.toContain('Time');
    });

    it('should display sequential numbers for participants', () => {
      const race = createMockRace({ participants: ['h1', 'h2'] });
      const wrapper = mount(RoundCard, {
        props: { race, isResult: false },
        global: {
          plugins: [mockStore],
          components: { Loader },
        },
      });

      const rows = wrapper.findAll('.round-row');
      expect(rows[0].find('.round-position').text()).toBe('1');
      expect(rows[1].find('.round-position').text()).toBe('2');
    });
  });

  describe('result mode (isResult=true)', () => {
    it('should display Position header', () => {
      const race = createMockRace({
        results: [
          { horseId: 'h1', horseName: 'Horse 1', position: 1, time: 5000 },
        ],
      });
      const wrapper = mount(RoundCard, {
        props: { race, isResult: true },
        global: {
          plugins: [mockStore],
          components: { Loader },
        },
      });

      const headers = wrapper.findAll('th');
      expect(headers[0].text()).toBe('Position');
    });

    it('should display Time column', () => {
      const race = createMockRace({
        results: [
          { horseId: 'h1', horseName: 'Horse 1', position: 1, time: 5000 },
        ],
      });
      const wrapper = mount(RoundCard, {
        props: { race, isResult: true },
        global: {
          plugins: [mockStore],
          components: { Loader },
        },
      });

      expect(wrapper.text()).toContain('Time');
    });

    it('should display result positions', () => {
      const race = createMockRace({
        results: [
          { horseId: 'h1', horseName: 'Horse 1', position: 1, time: 5000 },
          { horseId: 'h2', horseName: 'Horse 2', position: 2, time: 5500 },
        ],
      });
      const wrapper = mount(RoundCard, {
        props: { race, isResult: true },
        global: {
          plugins: [mockStore],
          components: { Loader },
        },
      });

      const rows = wrapper.findAll('.round-row');
      expect(rows[0].find('.round-position').text()).toBe('1');
      expect(rows[1].find('.round-position').text()).toBe('2');
    });
  });
});
