export enum Difficulty {
  EASY = "גור",
  MEDIUM = "צייד",
  HARD = "מומחה",
  EXPERT = "זואולוג בכיר"
}

export interface Animal {
  name: string;
  difficulty: Difficulty;
  description?: string; // For the bonus learning part
  found: boolean;
  hint?: string;
}

export interface Level {
  id: number;
  title: string;
  subtitle: string;
  content: string;
  animals: Animal[];
}

export interface GameState {
  score: number;
  foundAnimals: string[]; // List of names found
  timeElapsed: number;
  isTimerRunning: boolean;
  currentStage: 'intro' | 'game' | 'creative';
  selectedDifficultyFilter: Difficulty | 'ALL';
}

export const HEBREW_DIFFICULTY_LABELS = {
  [Difficulty.EASY]: "רמת גור (קל)",
  [Difficulty.MEDIUM]: "רמת צייד (בינוני)",
  [Difficulty.HARD]: "רמת מומחה (קשה)",
  [Difficulty.EXPERT]: "רמת זואולוג בכיר (מאתגר!)",
};