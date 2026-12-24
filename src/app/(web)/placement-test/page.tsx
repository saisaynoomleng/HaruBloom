import { Bounded } from '@/components/shared/Bounded';
import type React from 'react';
import Hero from './_section/Hero';
import Detail from './_section/Detail';

const PlacementTest = async (): Promise<React.JSX.Element> => {
  return (
    <Bounded as={'main'} size="md" isCentered>
      <Hero />
      <Detail />
    </Bounded>
  );
};

export default PlacementTest;
