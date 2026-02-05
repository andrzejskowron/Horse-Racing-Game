import type { Module, ActionContext } from 'vuex';
import type { Race, RacesState, RaceResult } from '@/types/Race';
import { RACE_DISTANCES } from '@/constants/raceConfig';
import type { RootState } from '../types';

const state: RacesState = {
  schedule: [],
  currentRound: 0,
  allRounds: [],
};

const mutations = {
  GENERATE_SCHEDULE(state: RacesState) {
    state.schedule = RACE_DISTANCES.map((distance, index) => ({
      id: `race-${index + 1}`,
      round: index + 1,
      distance,
      status: 'pending' as const,
      startTime: 0,
      results: [],
      participants: [],
    }));
    state.allRounds = [...state.schedule];
    state.currentRound = 0;
  },

  START_RACE(state: RacesState, { raceId, participants }: { raceId: string; participants: string[] }) {
    const race = state.schedule.find(r => r.id === raceId);
    if (race) {
      race.status = 'running';
      race.startTime = Date.now();
      race.participants = participants;
    }
  },

  COMPLETE_RACE(state: RacesState, { raceId, results }: { raceId: string; results: RaceResult[] }) {
    const race = state.schedule.find(r => r.id === raceId);
    if (race) {
      race.status = 'completed';
      race.endTime = Date.now();
      race.results = results;
    }
  },

  SET_CURRENT_ROUND(state: RacesState, round: number) {
    state.currentRound = round;
  },

  RESET_ALL(state: RacesState) {
    state.schedule = [];
    state.currentRound = 0;
    state.allRounds = [];
  },

  CLEAR_RESULTS(state: RacesState) {
    // Clear all race results while keeping the schedule intact
    state.schedule.forEach(race => {
      race.results = [];
      race.status = 'pending';
      race.startTime = 0;
      race.endTime = undefined;
      race.participants = [];
    });
  },
};

const actions = {
  generateSchedule({ commit }: ActionContext<RacesState, RootState>) {
    commit('GENERATE_SCHEDULE');
  },

  startRace({ commit }: ActionContext<RacesState, RootState>, payload: { raceId: string; participants: string[] }) {
    commit('START_RACE', payload);
  },

  completeRace({ commit }: ActionContext<RacesState, RootState>, payload: { raceId: string; results: RaceResult[] }) {
    commit('COMPLETE_RACE', payload);
  },

  setCurrentRound({ commit }: ActionContext<RacesState, RootState>, round: number) {
    commit('SET_CURRENT_ROUND', round);
  },

  resetAll({ commit }: ActionContext<RacesState, RootState>) {
    commit('RESET_ALL');
  },

  clearResults({ commit }: ActionContext<RacesState, RootState>) {
    commit('CLEAR_RESULTS');
  },
};

const getters = {
  currentRace(state: RacesState): Race | null {
    if (state.currentRound === 0 || state.currentRound > state.schedule.length) {
      return null;
    }
    return state.schedule[state.currentRound - 1] || null;
  },

  schedule(state: RacesState): Race[] {
    return state.schedule;
  },

  isRaceRunning(state: RacesState): boolean {
    const current = state.schedule[state.currentRound - 1];
    return current?.status === 'running';
  },

  allRacesCompleted(state: RacesState): boolean {
    return state.schedule.length > 0 && state.schedule.every(r => r.status === 'completed');
  },

  completedRaces(state: RacesState): Race[] {
    return state.schedule.filter(r => r.status === 'completed');
  },
};

const racesModule: Module<RacesState, RootState> = {
  namespaced: true,
  state,
  mutations,
  actions,
  getters,
};

export default racesModule;
