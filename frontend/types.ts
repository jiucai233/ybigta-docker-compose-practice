
export interface GuessRecord {
  id?: number;
  name: string;
  department: string;
  age: number;
  guess: number;
  result: 'TOO_HIGH' | 'TOO_LOW' | 'CORRECT';
  distance: number;
  createdAt?: string;
}

export interface UserStats {
  name: string;
  department: string;
  totalAttempts: number;
  correctAnswers: number;
  accuracyRate: number;
  lastActive: string;
}

export type PipelineStage = 'IDLE' | 'FRONTEND' | 'BACKEND' | 'PERSISTING' | 'COMPLETED';

export interface LogEntry {
  id: string;
  timestamp: string;
  message: string;
  type: 'info' | 'success' | 'error';
}

export interface PersistentEvent {
  id: string;
  target: 'POSTGRESQL' | 'REDIS';
  timestamp: string;
  data: string;
  status: 'SUCCESS' | 'ERROR';
}

export enum ViewMode {
  DASHBOARD = 'DASHBOARD',
  ARCHITECTURE = 'ARCHITECTURE',
  SETUP_GUIDE = 'SETUP_GUIDE'
}
