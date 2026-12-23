import { cn } from 'cn';
import { Button } from 'react-email';
import type { CallToAction } from '@/lib/types';

export const EmailLinkButton = ({
  label,
  href,
  className,
}: CallToAction & { className?: string }) => {
  return (
    <Button
      className={cn(
        'bg-accent text-fs-400 block rounded-[3px] p-2.5 text-center font-bold text-black no-underline',
        className,
      )}
      href={href}
    >
      {label}
    </Button>
  );
};
