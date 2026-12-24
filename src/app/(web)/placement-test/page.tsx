import { Bounded } from '@/components/shared/Bounded';
import type React from 'react';
import Hero from './_section/Hero';

const PlacementTest = async (): Promise<React.JSX.Element> => {
  return (
    <Bounded as={'main'} size="md" isCentered>
      <Hero />
    </Bounded>
  );
};

export default PlacementTest;
