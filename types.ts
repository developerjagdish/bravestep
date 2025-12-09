export enum Difficulty {
  EASY = 'Easy',
  MEDIUM = 'Medium',
  HARD = 'Hard',
  HEROIC = 'Heroic'
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  difficulty: Difficulty;
  xp: number;
  completed: boolean;
  category: 'interaction' | 'observation' | 'performance';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface UserStats {
  level: number;
  currentXP: number;
  nextLevelXP: number;
  streak: number;
  totalQuestsCompleted: number;
  heartRateAvg: number[]; // Simulated history
}