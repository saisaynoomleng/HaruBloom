import { clsx, twMerge } from 'cn';
import React, { ComponentPropsWithoutRef } from 'react';

type Heading = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
type Size = 'sm' | 'md' | 'lg';

type SectionTitle<T extends Heading> = {
  as?: T;
  className?: string;
  size?: Size;
  children: React.ReactNode;
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'className'>;

const sizeVariants: Record<Size, string> = {
  sm: 'text-fs-500 md:text-fs-600 lg:text-fs-700',
  md: 'text-fs-600 md:text-fs-700 lg:text-fs-800',
  lg: 'text-fs-700 md:text-fs-800 lg:text-fs-900',
};

export const SectionTitle = <T extends Heading>({
  as,
  className,
  size = 'md',
  children,
  ...props
}: SectionTitle<T>): React.JSX.Element => {
  const Comp = as ?? 'h2';

  return (
    <Comp
      className={twMerge(
        clsx(
          'font-header font-bold text-red-400',
          sizeVariants[size],
          className,
        ),
      )}
      {...props}
    >
      {children}
    </Comp>
  );
};
