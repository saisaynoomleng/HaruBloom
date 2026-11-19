import { Bounded } from '@/components/shared/Bounded';
import { Skeleton } from '@/components/ui/skeleton';

const loading = () => {
  return (
    <Bounded
      as={'main'}
      spacing="lg"
      size="md"
      isCentered
      className="grid gap-4 md:grid-cols-2 md:gap-6"
    >
      <div className="col-span-full space-y-2 place-self-center">
        <Skeleton className="mx-auto h-10 w-50 md:w-80" />
        <Skeleton className="h-5 w-80 md:w-120" />
        <Skeleton className="h-5 w-80 md:w-120" />
      </div>

      <div className="space-y-2">
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
      </div>

      <div className="space-y-2">
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
      </div>
    </Bounded>
  );
};

export default loading;
