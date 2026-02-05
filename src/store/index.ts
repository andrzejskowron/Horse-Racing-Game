import { createStore } from 'vuex';
import type { RootState } from './types';
import horsesModule from './modules/horses';
import racesModule from './modules/races';
import gameModule from './modules/game';

const store = createStore<RootState>({
  modules: {
    horses: horsesModule,
    races: racesModule,
    game: gameModule,
  },
});

export default store;

