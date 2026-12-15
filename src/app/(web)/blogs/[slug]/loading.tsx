import type React from 'react';
import { Bounded } from '@/components/shared/Bounded';
import { Skeleton } from '@/components/ui/skeleton';

const loading = (): React.JSX.Element => {
  return (
    <Bounded size="md" isCentered spacing="lg" as={'main'}>
      <Skeleton className="h-80 w-full" />

      <div className="grid grid-cols-3 place-items-center justify-center gap-6">
        <Skeleton className="col-span-full mx-auto h-10 w-[70%]" />

        <Skeleton className="h-5 w-50" />
        <Skeleton className="h-5 w-50" />
        <Skeleton className="h-5 w-50" />
      </div>

      <Skeleton className="mx-auto h-5 w-full md:w-[60%]" />
      <Skeleton className="mx-auto h-5 w-full md:w-[60%]" />
      <Skeleton className="mx-auto h-5 w-full md:w-[60%]" />
      <Skeleton className="mx-auto h-5 w-full md:w-[60%]" />
      <Skeleton className="mx-auto h-5 w-full md:w-[60%]" />
      <Skeleton className="mx-auto h-5 w-full md:w-[60%]" />
      <Skeleton className="mx-auto h-5 w-full md:w-[60%]" />
      <Skeleton className="mx-auto h-5 w-full md:w-[60%]" />
      <Skeleton className="mx-auto h-5 w-full md:w-[60%]" />
      <Skeleton className="mx-auto h-5 w-full md:w-[60%]" />
      <Skeleton className="mx-auto h-5 w-full md:w-[60%]" />
      <Skeleton className="mx-auto h-5 w-full md:w-[60%]" />
      <Skeleton className="mx-auto h-5 w-full md:w-[60%]" />
      <Skeleton className="mx-auto h-5 w-full md:w-[60%]" />
      <Skeleton className="mx-auto h-5 w-full md:w-[60%]" />
    </Bounded>
  );
};

export default loading;
