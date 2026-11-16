import type React from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { Button } from '../ui/button';
import { clsx, twMerge } from 'cn';
import { Loading } from './Loading';

type SubmitButton = {
  className?: string;
  children: React.ReactNode;
  isPending: boolean;
} & Omit<ComponentPropsWithoutRef<'button'>, 'className' | 'type' | 'disabled'>;

export const SubmitButton = ({
  className,
  isPending,
  children,
  ...props
}: SubmitButton): React.JSX.Element => {
  return (
    <Button
      type="submit"
      className={twMerge(
        clsx(
          'self-start',
          isPending
            ? 'pointer-events-none cursor-not-allowed'
            : 'pointer-events-auto cursor-pointer',
          className,
        ),
      )}
      {...props}
      disabled={isPending}
    >
      {isPending ? <Loading /> : <>{children}</>}
    </Button>
  );
};
