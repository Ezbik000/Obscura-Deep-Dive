export interface DiscoveredSite {
  id: string;
  url: string;
  title: string;
  description: string;
  category: string;
  timestamp: number;
}

export enum AppState {
  IDLE = 'IDLE',
  SEARCHING = 'SEARCHING',
  FOUND = 'FOUND',
  ERROR = 'ERROR',
}

export interface SearchCategory {
  id: string;
  label: string;
  prompt: string;
}
