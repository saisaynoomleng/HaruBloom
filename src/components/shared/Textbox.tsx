import { clsx, twMerge } from 'cn';
import type React from 'react';

type TextboxProps = {
  className?: string;
  accent?: boolean;
  children: React.ReactNode;
};

export const Textbox = ({
  className,
  accent,
  children,
}: TextboxProps): React.JSX.Element => {
  return accent ? (
    <div
      className={twMerge(
        clsx('accent-shadow rounded-lg border-[3px] px-4 py-2', className),
      )}
    >
      {children}
    </div>
  ) : (
    <div
      className={twMerge(
        clsx('primary-shadow rounded-lg border-[3px] px-4 py-2', className),
      )}
    >
      {children}
    </div>
  );
};
