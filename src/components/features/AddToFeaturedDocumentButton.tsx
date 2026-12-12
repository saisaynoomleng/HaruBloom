import type React from 'react';
import { Button } from '../ui/button';
import { FaHeart, FaRegHeart } from 'react-icons/fa6';
import type { ActionResponse } from '@/lib/types';

type FeatureMarkerProps = {
  addAction: () => Promise<ActionResponse>;
  removeAction: () => Promise<ActionResponse>;
  isFav: boolean;
};

export const FeatureMarker = ({
  isFav,
  addAction,
  removeAction,
}: FeatureMarkerProps): React.JSX.Element => {
  return isFav ? (
    <Button onClick={removeAction} variant={'destructive'}>
      <span className="sr-only">remove from featured</span>
      <span>
        <FaHeart aria-hidden className="text-accent size-6" />
      </span>
    </Button>
  ) : (
    <Button onClick={addAction} variant={'destructive'}>
      <span className="sr-only">add to featured</span>
      <FaRegHeart aria-hidden className="text-accent size-6" />
    </Button>
  );
};
