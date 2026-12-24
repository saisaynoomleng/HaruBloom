import { PlacementAgent } from '@/ai/agents/placement.agent';
import { Bounded } from '@/components/shared/Bounded';
import type React from 'react';

const PlacementTest = async (): Promise<React.JSX.Element> => {
  return <Bounded as={'main'}></Bounded>;
};

export default PlacementTest;
