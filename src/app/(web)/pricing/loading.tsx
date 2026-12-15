import type React from 'react';
import { Bounded } from '@/components/shared/Bounded';
import { Skeleton } from '@/components/ui/skeleton';

const Loading = (): React.JSX.Element => {
  return (
    <Bounded
      as="main"
      spacing="lg"
      isCentered
      size="md"
      className="overflow-x-hidden"
    >
      <div className="mx-auto max-w-[50%] space-y-4">
        <Skeleton className="mx-auto h-10 w-50" />
        <Skeleton className="mx-auto h-5 w-50 md:w-70" />
        <Skeleton className="mx-auto h-5 w-60 md:w-150" />
        <Skeleton className="mx-auto h-5 w-60 md:w-150" />
      </div>

      <div className="flex flex-col gap-y-4 md:flex-row md:justify-between md:gap-x-6">
        <Skeleton className="h-100 w-90 md:w-100" />
        <Skeleton className="h-100 w-90 md:w-100" />
        <Skeleton className="h-100 w-90 md:w-100" />
      </div>
    </Bounded>
  );
};

export default Loading;
