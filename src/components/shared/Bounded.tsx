import { clsx, twMerge } from 'cn';
import type React from 'react';
import type { ComponentPropsWithoutRef } from 'react';

type BoundedProps<T extends React.ElementType> = {
  as?: T;
  className?: string;
  padding?: Padding;
  size?: Size;
  spacing?: Spacing;
  isCentered?: boolean;
  children: React.ReactNode;
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'className'>;

type Padding = 'none' | 'sm' | 'md' | 'lg';
type Size = 'sm' | 'md' | 'full';
type Spacing = 'none' | 'sm' | 'md' | 'lg';

const paddingVariant: Record<Padding, string> = {
  none: '',
  sm: 'px-4 md:px-6 lg:px-8',
  md: 'px-6 md:px-8 lg:px-10',
  lg: 'px-8 md:px-10 lg:px-12',
};

const sizeVariant: Record<Size, string> = {
  sm: 'max-w-4xl',
  md: 'max-w-7xl',
  full: 'max-w-none',
};

const spacingVariant: Record<Spacing, string> = {
  none: '',
  sm: 'space-y-6 md:space-y-8',
  md: 'space-y-8 md:space-y-10',
  lg: 'space-y-10 md:space-y-12',
};

export const Bounded = <T extends React.ElementType>({
  as,
  className,
  padding = 'none',
  size = 'full',
  spacing = 'none',
  isCentered = false,
  children,
  ...props
}: BoundedProps<T>): React.JSX.Element => {
  const Comp = as ?? 'section';

  return (
    <Comp
      className={twMerge(
        clsx(
          'py-4 max-md:px-4',
          paddingVariant[padding],
          sizeVariant[size],
          spacingVariant[spacing],
          isCentered && 'mx-auto',
          className,
        ),
      )}
      {...props}
    >
      {children}
    </Comp>
  );
};
