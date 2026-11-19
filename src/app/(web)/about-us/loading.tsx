import { Bounded } from '@/components/shared/Bounded';
import { Skeleton } from '@/components/ui/skeleton';
import type React from 'react';

export default function Loading(): React.JSX.Element {
  return (
    <Bounded isCentered size="md" spacing="md">
      <div className="flex flex-col gap-y-4 md:flex-row md:gap-x-6">
        <div className="flex-1 space-y-2">
          <Skeleton className="h-10 w-50" />
          <Skeleton className="h-8 w-100" />
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-full" />

          <div className="flex gap-x-2">
            <Skeleton className="h-5 w-25" />
            <Skeleton className="h-5 w-25" />
          </div>
        </div>

        <div className="flex-1">
          <Skeleton className="h-64 w-full md:h-80" />
        </div>
      </div>

      <div className="flex flex-col gap-y-4 md:flex-row md:gap-x-6">
        <div className="grid grid-cols-2 grid-rows-2 gap-4 md:gap-6">
          <Skeleton className="h-25 w-50" />
          <Skeleton className="h-25 w-50" />
          <Skeleton className="h-25 w-50" />
          <Skeleton className="h-25 w-50" />
        </div>

        <div className="flex-1 space-y-2 self-center">
          <Skeleton className="h-5 w-100" />
          <Skeleton className="h-5 w-100" />
          <Skeleton className="h-5 w-100" />
          <Skeleton className="h-5 w-100" />
          <Skeleton className="h-5 w-100" />
        </div>
      </div>

      <div className="flex min-w-full flex-col items-center justify-center space-y-4">
        <Skeleton className="h-5 w-100" />
        <Skeleton className="h-5 w-150 md:w-200" />
        <Skeleton className="h-5 w-150 md:w-200" />
        <Skeleton className="h-5 w-150 md:w-200" />
        <Skeleton className="h-5 w-150 md:w-200" />
        <Skeleton className="h-5 w-150 md:w-200" />
      </div>

      <div className="flex min-w-full flex-col items-center justify-center space-y-4">
        <Skeleton className="h-5 w-100" />
        <Skeleton className="h-5 w-150 md:w-200" />
        <Skeleton className="h-5 w-150 md:w-200" />
        <Skeleton className="h-5 w-150 md:w-200" />
        <Skeleton className="h-5 w-150 md:w-200" />
        <Skeleton className="h-5 w-150 md:w-200" />
      </div>
    </Bounded>
  );
}
