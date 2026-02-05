import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import RacePanel from '@/components/organisms/RacePanel.vue';
import RoundCard from '@/components/molecules/RoundCard.vue';
import { createMockRace } from '../../helpers/mockStore';

describe('RacePanel.vue', () => {
  const defaultProps = {
    title: 'Test Panel',
    backgroundColor: '#FFFFFF',
    titleColor: '#000000',
    races: [],
    isResult: false,
    emptyMessage: 'No races available',
  };

  describe('rendering', () => {
    it('should render title with correct text', () => {
      const wrapper = mount(RacePanel, {
        props: { ...defaultProps, title: 'Race Schedule' },
        global: {
          components: { RoundCard },
        },
      });

      expect(wrapper.find('.panel-title').text()).toBe('Race Schedule');
    });

    it('should apply background color from props', () => {
      const wrapper = mount(RacePanel, {
        props: { ...defaultProps, backgroundColor: '#FF5733' },
        global: {
          components: { RoundCard },
        },
      });

      expect(wrapper.find('.race-panel').attributes('style')).toContain('background-color: rgb(255, 87, 51)');
    });

    it('should apply title color from props', () => {
      const wrapper = mount(RacePanel, {
        props: { ...defaultProps, titleColor: '#0000FF' },
        global: {
          components: { RoundCard },
        },
      });

      expect(wrapper.find('.panel-title').attributes('style')).toContain('color: rgb(0, 0, 255)');
    });

    it('should have race-panel class', () => {
      const wrapper = mount(RacePanel, {
        props: defaultProps,
        global: {
          components: { RoundCard },
        },
      });

      expect(wrapper.find('.race-panel').exists()).toBe(true);
    });

    it('should have race-container', () => {
      const wrapper = mount(RacePanel, {
        props: defaultProps,
        global: {
          components: { RoundCard },
        },
      });

      expect(wrapper.find('.race-container').exists()).toBe(true);
    });
  });

  describe('RoundCard rendering', () => {
    it('should render RoundCard for each race', () => {
      const races = [
        createMockRace({ id: 'r1', round: 1 }),
        createMockRace({ id: 'r2', round: 2 }),
        createMockRace({ id: 'r3', round: 3 }),
      ];

      const wrapper = mount(RacePanel, {
        props: { ...defaultProps, races },
        global: {
          components: { RoundCard },
        },
      });

      const roundCards = wrapper.findAllComponents(RoundCard);
      expect(roundCards).toHaveLength(3);
    });

    it('should pass race prop to RoundCard', () => {
      const race = createMockRace({ id: 'test-race', round: 1 });
      const wrapper = mount(RacePanel, {
        props: { ...defaultProps, races: [race] },
        global: {
          components: { RoundCard },
        },
      });

      const roundCard = wrapper.findComponent(RoundCard);
      expect(roundCard.props('race')).toEqual(race);
    });

    it('should pass isResult prop to RoundCard', () => {
      const race = createMockRace();
      const wrapper = mount(RacePanel, {
        props: { ...defaultProps, races: [race], isResult: true },
        global: {
          components: { RoundCard },
        },
      });

      const roundCard = wrapper.findComponent(RoundCard);
      expect(roundCard.props('isResult')).toBe(true);
    });

    it('should set unique key for each RoundCard', () => {
      const races = [
        createMockRace({ id: 'r1' }),
        createMockRace({ id: 'r2' }),
      ];

      const wrapper = mount(RacePanel, {
        props: { ...defaultProps, races },
        global: {
          components: { RoundCard },
        },
      });

      const roundCards = wrapper.findAllComponents(RoundCard);
      expect(roundCards[0].props('race').id).toBe('r1');
      expect(roundCards[1].props('race').id).toBe('r2');
    });
  });

  describe('loading state', () => {
    it('should render loading RoundCard when isLoading and currentRace provided', () => {
      const currentRace = createMockRace({ round: 1 });
      const wrapper = mount(RacePanel, {
        props: {
          ...defaultProps,
          isResult: true,
          isLoading: true,
          currentRace,
        },
        global: {
          components: { RoundCard },
        },
      });

      const roundCards = wrapper.findAllComponents(RoundCard);
      const loadingCard = roundCards.find(card => card.props('isLoading') === true);
      expect(loadingCard).toBeTruthy();
    });

    it('should not render loading RoundCard when isLoading is false', () => {
      const currentRace = createMockRace();
      const wrapper = mount(RacePanel, {
        props: {
          ...defaultProps,
          isResult: true,
          isLoading: false,
          currentRace,
        },
        global: {
          components: { RoundCard },
        },
      });

      const roundCards = wrapper.findAllComponents(RoundCard);
      const loadingCard = roundCards.find(card => card.props('isLoading') === true);
      expect(loadingCard).toBeFalsy();
    });

    it('should not render loading RoundCard when isResult is false', () => {
      const currentRace = createMockRace();
      const wrapper = mount(RacePanel, {
        props: {
          ...defaultProps,
          isResult: false,
          isLoading: true,
          currentRace,
        },
        global: {
          components: { RoundCard },
        },
      });

      const roundCards = wrapper.findAllComponents(RoundCard);
      const loadingCard = roundCards.find(card => card.props('isLoading') === true);
      expect(loadingCard).toBeFalsy();
    });
  });

  describe('empty state', () => {
    it('should display empty message when no races and not loading', () => {
      const wrapper = mount(RacePanel, {
        props: { ...defaultProps, races: [], isLoading: false },
        global: {
          components: { RoundCard },
        },
      });

      expect(wrapper.find('.empty-state').exists()).toBe(true);
      expect(wrapper.find('.empty-state p').text()).toBe('No races available');
    });

    it('should not display empty state when races exist', () => {
      const races = [createMockRace()];
      const wrapper = mount(RacePanel, {
        props: { ...defaultProps, races },
        global: {
          components: { RoundCard },
        },
      });

      expect(wrapper.find('.empty-state').exists()).toBe(false);
    });

    it('should not display empty state when loading', () => {
      const wrapper = mount(RacePanel, {
        props: { ...defaultProps, races: [], isLoading: true },
        global: {
          components: { RoundCard },
        },
      });

      expect(wrapper.find('.empty-state').exists()).toBe(false);
    });

    it('should display custom empty message', () => {
      const wrapper = mount(RacePanel, {
        props: {
          ...defaultProps,
          races: [],
          isLoading: false,
          emptyMessage: 'Custom empty message',
        },
        global: {
          components: { RoundCard },
        },
      });

      expect(wrapper.find('.empty-state p').text()).toBe('Custom empty message');
    });
  });

  describe('props', () => {
    it('should accept all required props', () => {
      const races = [createMockRace()];
      const wrapper = mount(RacePanel, {
        props: {
          title: 'My Title',
          backgroundColor: '#123456',
          titleColor: '#ABCDEF',
          races,
          isResult: true,
          emptyMessage: 'Empty',
        },
        global: {
          components: { RoundCard },
        },
      });

      // Using type assertion due to Vue Test Utils limitation with TypeScript type inference
      // See: https://github.com/vuejs/test-utils/issues/194
      const props = wrapper.props() as {
        title: string;
        backgroundColor: string;
        titleColor: string;
        races: typeof races;
        isResult: boolean;
        emptyMessage: string;
      };
      expect(props.title).toBe('My Title');
      expect(props.backgroundColor).toBe('#123456');
      expect(props.titleColor).toBe('#ABCDEF');
      expect(props.races).toEqual(races);
      expect(props.isResult).toBe(true);
      expect(props.emptyMessage).toBe('Empty');
    });

    it('should accept optional isLoading prop', () => {
      const wrapper = mount(RacePanel, {
        props: { ...defaultProps, isLoading: true },
        global: {
          components: { RoundCard },
        },
      });

      // Using type assertion due to Vue Test Utils limitation with TypeScript type inference
      expect((wrapper.props() as { isLoading: boolean }).isLoading).toBe(true);
    });

    it('should accept optional currentRace prop', () => {
      const currentRace = createMockRace();
      const wrapper = mount(RacePanel, {
        props: { ...defaultProps, currentRace },
        global: {
          components: { RoundCard },
        },
      });

      // Using type assertion due to Vue Test Utils limitation with TypeScript type inference
      expect((wrapper.props() as { currentRace: typeof currentRace }).currentRace).toEqual(currentRace);
    });
  });
});
