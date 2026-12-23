import type React from 'react';
import { Bounded } from '@/components/shared/Bounded';
import { Skeleton } from '@/components/ui/skeleton';

const VocabularyDetailSkeleton = (): React.JSX.Element => {
  return (
    <Bounded as={'main'} spacing="sm">
      <div className="space-y-2 rounded-lg border p-4">
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-5 w-full" />
      </div>

      <div className="space-y-2 rounded-lg border p-4">
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-5 w-full" />
      </div>

      <div className="space-y-2 rounded-lg border p-4">
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-5 w-full" />
      </div>

      <div className="space-y-2 rounded-lg border p-4">
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-5 w-full" />
      </div>

      <div className="space-y-2 rounded-lg border p-4">
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-5 w-full" />
      </div>
    </Bounded>
  );
};

export default VocabularyDetailSkeleton;
