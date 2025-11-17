import type React from 'react';

export interface Step {
  stepNumber: number;
  title: string;
  description: string;
  image: string;
  bgColor: string;
  icon: React.ComponentType<{ className?: string }>;
}