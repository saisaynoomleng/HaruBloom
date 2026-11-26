import type { CallToAction } from '@/lib/types';
import { clsx, twMerge } from 'cn';
import { Button } from 'react-email';

export const EmailLinkButton = ({
  label,
  href,
  className,
}: CallToAction & { className?: string }) => {
  return (
    <Button
      className={twMerge(
        clsx(
          'bg-accent text-fs-400 block rounded-[3px] p-2.5 text-center font-bold text-black no-underline',
          className,
        ),
      )}
      href={href}
    >
      {label}
    </Button>
  );
};
