import type React from 'react';
import { Bounded } from '@/components/shared/Bounded';
import { Skeleton } from '@/components/ui/skeleton';

const HomePageLoading = (): React.JSX.Element => {
  return (
    <Bounded
      as={'main'}
      size="md"
      isCentered
      className="flex flex-col items-center justify-center gap-y-6"
    >
      <Skeleton className="h-100 w-full" />

      <Skeleton className="mx-auto h-5 w-150" />
      <Skeleton className="mx-auto h-5 w-150" />

      <div className="flex items-center gap-x-2">
        <Skeleton className="h-10 w-100" />
        <Skeleton className="h-10 w-100" />
      </div>

      <Skeleton className="h-50 w-full" />
      <Skeleton className="h-50 w-full" />
      <Skeleton className="h-50 w-full" />
      <Skeleton className="h-50 w-full" />
      <Skeleton className="h-50 w-full" />
      <Skeleton className="h-50 w-full" />
    </Bounded>
  );
};

export default HomePageLoading;
