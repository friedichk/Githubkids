
import type React from 'react';

export type GameType = 'clicker' | 'quiz' | 'switch';

export interface GameConfig {
  type: GameType;
  instruction: string;
  target?: number; // For clicker
  options?: string[]; // For quiz
  correctAnswer?: number; // For quiz index
  buttonLabel?: string;
}

export interface Step {
  stepNumber: number;
  title: string;
  description: string;
  image: string;
  bgColor: string;
  icon: React.ComponentType<{ className?: string }>;
  gameConfig: GameConfig;
}
