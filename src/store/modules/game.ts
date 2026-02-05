import type { Module, ActionContext } from 'vuex';
import type { GameState } from '@/types/GameState';
import type { RootState } from '../types';
import type { HorseRaceState } from '@/services/raceSimulator';
import { TOTAL_ROUNDS } from '@/constants/gameConfig';

interface PauseStatePayload {
  elapsedTime: number;
  horsePositions: Record<string, number>;
  horseRaceStates: HorseRaceState[] | null;
}

const state: GameState = {
  status: 'idle',
  totalRounds: TOTAL_ROUNDS,
  completedRounds: 0,
  pausedElapsedTime: null,
  savedHorsePositions: {},
  savedHorseRaceStates: null,
};

const mutations = {
  SET_STATUS(state: GameState, status: GameState['status']) {
    state.status = status;
  },

  INCREMENT_COMPLETED_ROUNDS(state: GameState) {
    state.completedRounds = Math.min(state.completedRounds + 1, state.totalRounds);
  },

  RESET_GAME(state: GameState) {
    state.status = 'idle';
    state.completedRounds = 0;
    state.pausedElapsedTime = null;
    state.savedHorsePositions = {};
    state.savedHorseRaceStates = null;
  },

  SAVE_PAUSE_STATE(state: GameState, payload: PauseStatePayload) {
    state.pausedElapsedTime = payload.elapsedTime;
    state.savedHorsePositions = payload.horsePositions;
    state.savedHorseRaceStates = payload.horseRaceStates || null;
  },

  CLEAR_PAUSE_STATE(state: GameState) {
    state.pausedElapsedTime = null;
    state.savedHorsePositions = {};
    state.savedHorseRaceStates = null;
  },
};

const actions = {
  setStatus({ commit }: ActionContext<GameState, RootState>, status: GameState['status']) {
    commit('SET_STATUS', status);
  },

  incrementRound({ commit }: ActionContext<GameState, RootState>) {
    commit('INCREMENT_COMPLETED_ROUNDS');
  },

  resetGame({ commit }: ActionContext<GameState, RootState>) {
    commit('RESET_GAME');
  },

  savePauseState({ commit }: ActionContext<GameState, RootState>, payload: PauseStatePayload) {
    commit('SAVE_PAUSE_STATE', payload);
  },

  clearPauseState({ commit }: ActionContext<GameState, RootState>) {
    commit('CLEAR_PAUSE_STATE');
  },
};

const getters = {
  gameStatus(state: GameState): GameState['status'] {
    return state.status;
  },

  progress(state: GameState) {
    return {
      completed: state.completedRounds,
      total: state.totalRounds,
      percentage: (state.completedRounds / state.totalRounds) * 100,
    };
  },

  isGameRunning(state: GameState): boolean {
    return state.status === 'racing';
  },

  isGamePaused(state: GameState): boolean {
    return state.status === 'paused';
  },

  isGameCompleted(state: GameState): boolean {
    return state.status === 'completed';
  },

  pausedElapsedTime(state: GameState): number | null {
    return state.pausedElapsedTime;
  },

  savedHorsePositions(state: GameState): Record<string, number> {
    return state.savedHorsePositions;
  },

  savedHorseRaceStates(state: GameState) {
    return state.savedHorseRaceStates;
  },
};

const gameModule: Module<GameState, RootState> = {
  namespaced: true,
  state,
  mutations,
  actions,
  getters,
};

export default gameModule;
