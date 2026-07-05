export interface TerminalLog {
  timestamp: string;
  type: 'info' | 'success' | 'error' | 'warn';
  message: string;
}

export type SystemState = 'OFFLINE' | 'STANDBY' | 'ACTIVE';