import { Bounded } from '@/components/shared/Bounded';
import { Skeleton } from '@/components/ui/skeleton';

const Loading = () => {
  return (
    <Bounded as={'main'} size="md" isCentered spacing="md">
      <div className="space-y-2">
        <Skeleton className="mx-auto h-5 w-50 md:w-75" />
        <Skeleton className="mx-auto h-5 w-60 md:w-100" />
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Skeleton className="h-50 w-full" />
        <Skeleton className="h-50 w-full" />
        <Skeleton className="h-50 w-full" />
      </div>

      <div className="space-y-2">
        <Skeleton className="mx-auto h-5 w-50 md:w-75" />
        <Skeleton className="mx-auto h-5 w-60 md:w-100" />
        <Skeleton className="mx-auto h-5 w-60 md:w-100" />
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Skeleton className="h-50 w-full" />
        <Skeleton className="h-50 w-full" />
        <Skeleton className="h-50 w-full" />
        <Skeleton className="h-50 w-full" />
        <Skeleton className="h-50 w-full" />
        <Skeleton className="h-50 w-full" />
      </div>

      <div className="grid gap-6 md:grid-cols-3">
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

export default Loading;
