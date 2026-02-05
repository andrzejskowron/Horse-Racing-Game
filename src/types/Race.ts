export interface Race {
  id: string;
  round: number;           // 1-6
  distance: number;        // meters
  status: 'pending' | 'running' | 'completed';
  startTime: number;
  endTime?: number;
  results: RaceResult[];
  participants: string[];  // Array of horse IDs participating in this race
}

export interface RaceResult {
  horseId: string;
  horseName: string;
  position: number;        // 1st, 2nd, 3rd place
  time: number;           // simulation time
}

export interface RacesState {
  schedule: Race[];
  currentRound: number;
  allRounds: Race[];
}
