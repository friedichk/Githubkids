
import type React from 'react';

export type GameType = 'clicker' | 'quiz' | 'switch' | 'typing' | 'memory';

export interface MemoryItem {
  id: string;
  content: string; // Text or emoji to display
  matchId: string; // The ID of the matching card (e.g. '1' matches '1')
}

export interface GameConfig {
  type: GameType;
  instruction: string;
  target?: number; // For clicker
  options?: string[]; // For quiz
  correctAnswer?: number; // For quiz index
  buttonLabel?: string;
  typingTarget?: string; // For typing game: the exact string to type
  memoryItems?: MemoryItem[]; // For memory game: pairs of items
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
