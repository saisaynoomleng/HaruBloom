import { clsx, twMerge } from 'cn';
import type React from 'react';

type TextboxProps = {
  className?: string;
  secondary?: boolean;
  children: React.ReactNode;
};

export const Textbox = ({
  className,
  secondary,
  children,
}: TextboxProps): React.JSX.Element => {
  return secondary ? (
    <p
      className={twMerge(
        clsx('secondary-shadow rounded-lg border-[3px] px-4 py-2', className),
      )}
    >
      {children}
    </p>
  ) : (
    <p
      className={twMerge(
        clsx('primary-shadow rounded-lg border-[3px] px-4 py-2', className),
      )}
    >
      {children}
    </p>
  );
};
