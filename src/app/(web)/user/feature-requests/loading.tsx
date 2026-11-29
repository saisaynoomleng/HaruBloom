import { Bounded } from '@/components/shared/Bounded';
import { Skeleton } from '@/components/ui/skeleton';

const Loading = () => {
  return (
    <Bounded as={'main'} spacing="lg">
      <Skeleton className="h-40 w-full" />
      <Skeleton className="h-60 w-full" />
      <Skeleton className="h-60 w-full" />
    </Bounded>
  );
};

export default Loading;
