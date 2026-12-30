import type { ReactNode } from 'react';
import Net from '@/components/Net';
import Vector from '@/components/Vector';

// Drawings for a post. Put [[name]] on a line of its own.
export const FIGURES: Record<string, ReactNode> = {
  'moat vector': <Vector y="moat" />,
  'moat net': <Net y="Moat" />,
  'emotion vector': <Vector y="emotion" />,
  'emotion net': <Net y="Emotion" back />,
};
