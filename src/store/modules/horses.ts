import type { Module, ActionContext } from 'vuex';
import type { Horse, HorsesState } from '@/types/Horse';
import { generateHorses, selectRandomHorses } from '@/utils/horseGenerator';
import type { RootState } from '../types';
import { TOTAL_HORSES, HORSES_PER_RACE } from '@/constants/horseConfig';

const state: HorsesState = {
  allHorses: [],
  racingHorses: [],
};

const mutations = {
  INITIALIZE_HORSES(state: HorsesState) {
    state.allHorses = generateHorses(TOTAL_HORSES);
  },

  SELECT_RACING_HORSES(state: HorsesState) {
    state.racingHorses = selectRandomHorses(state.allHorses, HORSES_PER_RACE);
  },

  UPDATE_HORSE_POSITION(state: HorsesState, { horseId, position }: { horseId: string; position: number }) {
    const horse = state.racingHorses.find(h => h.id === horseId);
    if (horse) {
      horse.currentPosition = position;
    }
  },

  RESET_POSITIONS(state: HorsesState) {
    state.racingHorses.forEach(horse => {
      horse.currentPosition = 0;
    });
  },

  UPDATE_HORSE_CONDITION(state: HorsesState, { horseId, condition }: { horseId: string; condition: number }) {
    const horse = state.allHorses.find(h => h.id === horseId);
    if (horse) {
      horse.condition = Math.max(1, Math.min(100, condition));
    }
  },

  RESET_ALL(state: HorsesState) {
    state.allHorses = [];
    state.racingHorses = [];
  },
};

const actions = {
  initializeHorses({ commit }: ActionContext<HorsesState, RootState>) {
    commit('INITIALIZE_HORSES');
  },

  selectRacingHorses({ commit }: ActionContext<HorsesState, RootState>) {
    commit('SELECT_RACING_HORSES');
  },

  updateHorsePosition({ commit }: ActionContext<HorsesState, RootState>, payload: { horseId: string; position: number }) {
    commit('UPDATE_HORSE_POSITION', payload);
  },

  updateHorseCondition({ commit }: ActionContext<HorsesState, RootState>, payload: { horseId: string; condition: number }) {
    commit('UPDATE_HORSE_CONDITION', payload);
  },

  resetRacePositions({ commit }: ActionContext<HorsesState, RootState>) {
    commit('RESET_POSITIONS');
  },

  resetAll({ commit }: ActionContext<HorsesState, RootState>) {
    commit('RESET_ALL');
  },
};

const getters = {
  allHorses(state: HorsesState): Horse[] {
    return state.allHorses;
  },

  racingHorses(state: HorsesState): Horse[] {
    return state.racingHorses;
  },

  getHorseById: (state: HorsesState) => (id: string): Horse | undefined => {
    return state.allHorses.find(h => h.id === id);
  },

  horseCount(state: HorsesState): number {
    return state.allHorses.length;
  },

  // Map of horse IDs to their starting positions (1-based)
  horseStartingPositions(state: HorsesState): Record<string, number> {
    const positionMap: Record<string, number> = {};
    state.racingHorses.forEach((horse, index) => {
      positionMap[horse.id] = index + 1;
    });
    return positionMap;
  },
};

const horsesModule: Module<HorsesState, RootState> = {
  namespaced: true,
  state,
  mutations,
  actions,
  getters,
};

export default horsesModule;
