'use client';

import { clsx, twMerge } from 'cn';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Button } from '../ui/button';

export const ResetFilterButton = ({ className }: { className?: string }) => {
  const hasSearchParams = useSearchParams().size > 0;
  const pathname = usePathname();
  const router = useRouter();

  const handleReset = () => {
    if (!hasSearchParams) return;

    router.push(pathname, { scroll: false });
  };

  return (
    <Button
      variant={'destructive'}
      onClick={handleReset}
      className={twMerge(clsx(hasSearchParams ? 'block' : 'hidden', className))}
    >
      Reset Filters
    </Button>
  );
};
