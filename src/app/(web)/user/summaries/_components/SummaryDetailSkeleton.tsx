import { Bounded } from '@/components/shared/Bounded';
import { Skeleton } from '@/components/ui/skeleton';
import React from 'react';

const SummaryDetailSkeleton = (): React.JSX.Element => {
  return (
    <Bounded as={'main'} size="md" isCentered spacing="md">
      <Skeleton className="h-50 w-full" />
      <Skeleton className="h-25 w-full" />
      <Skeleton className="h-40 w-full" />
      <Skeleton className="h-50 w-full" />
    </Bounded>
  );
};

export default SummaryDetailSkeleton;
