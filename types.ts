export enum AppMode {
  HOME = 'HOME',
  PORTRAIT = 'PORTRAIT',
  TRAVEL = 'TRAVEL'
}

export enum GenerationStatus {
  IDLE = 'IDLE',
  GENERATING = 'GENERATING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

export interface Scenario {
  id: string;
  title: string;
  description: string;
  promptModifier: string; // The text to send to AI
  thumbnailUrl: string;
}

export interface GeneratedImage {
  id: string;
  imageUrl: string;
  timestamp: number;
  scenarioTitle: string;
}