import type { ReactNode } from 'react';
import { AgentAndCompany, Voice } from '@/components/Decide';
import { Dimensions, Life } from '@/components/Dimensions';
import Net from '@/components/Net';
import Vector from '@/components/Vector';
import Views from '@/components/Views';

// Drawings for a post. Put [[name]] on a line of its own.
export const FIGURES: Record<string, ReactNode> = {
  'moat vector': <Vector y="moat" />,
  'moat net': <Net y="Moat" />,
  'emotion vector': <Vector y="emotion" />,
  'emotion net': <Net y="Emotion" back />,
  dimensions: <Dimensions />,
  life: <Life />,
  views: <Views />,
  love: <Life love />,
  'agent and company': <AgentAndCompany />,
  voice: <Voice />,
};
