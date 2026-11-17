import { clsx, twMerge } from 'cn';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

type Logo = {
  className?: string;
  secondary?: boolean;
  size?: Size;
};

type Size = 'sm' | 'md';

export const Logo = ({
  className,
  secondary = false,
  size = 'md',
}: Logo): React.JSX.Element => {
  return (
    <Link
      href="/"
      className={twMerge(clsx('relative block', className))}
      style={{
        height: size === 'sm' ? '15px' : '32px',
        width: size === 'sm' ? '100px' : '200px',
      }}
    >
      {secondary ? (
        <Image
          src={'/secondary-logo.svg'}
          alt="haru bloom logo"
          fill
          sizes="(max-width: 200px) 10vw"
          loading="lazy"
          className="mx-auto object-contain"
        />
      ) : (
        <Image
          src={'/primary-logo.svg'}
          alt="haru bloom logo"
          fill
          sizes="(max-width: 200px) 10vw"
          loading="lazy"
          className="mx-auto object-contain"
        />
      )}
    </Link>
  );
};
