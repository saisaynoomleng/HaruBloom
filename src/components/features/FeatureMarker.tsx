import type React from 'react';
import { FaHeart, FaRegHeart } from 'react-icons/fa6';
import type { ActionResponse } from '@/lib/types';
import { Button } from '../ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip';

type FeatureMarkerProps = {
  addAction: () => Promise<ActionResponse>;
  removeAction: () => Promise<ActionResponse>;
  isFav: boolean;
  tooltipContent?: string;
  side?: 'top' | 'bottom' | 'left' | 'right';
};

export const FeatureMarker = ({
  isFav,
  addAction,
  removeAction,
  tooltipContent = 'Set or Remove from Featured list.',
  side = 'right',
}: FeatureMarkerProps): React.JSX.Element => {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        {isFav ? (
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
        )}
      </TooltipTrigger>

      <TooltipContent side={side}>
        <p>{tooltipContent}</p>
      </TooltipContent>
    </Tooltip>
  );
};
