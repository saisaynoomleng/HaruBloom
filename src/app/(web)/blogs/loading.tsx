import { Bounded } from '@/components/shared/Bounded';
import { Skeleton } from '@/components/ui/skeleton';

const loading = () => {
  return (
    <Bounded size="md" isCentered spacing="lg" className="overflow-x-hidden!">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2 place-self-center">
          <Skeleton className="h-5 w-80 md:w-120" />
          <Skeleton className="h-5 w-80 md:w-120" />
          <Skeleton className="h-5 w-80 md:w-120" />
        </div>

        <Skeleton className="h-100 w-full" />
      </div>

      <div className="flex items-center justify-between gap-x-4 md:justify-end">
        <Skeleton className="h-5 w-30" />
        <Skeleton className="h-5 w-30" />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Skeleton className="h-50 w-full" />
        <Skeleton className="h-50 w-full" />
        <Skeleton className="h-50 w-full" />
        <Skeleton className="h-50 w-full" />
        <Skeleton className="h-50 w-full" />
        <Skeleton className="h-50 w-full" />
      </div>
    </Bounded>
  );
};

export default loading;
