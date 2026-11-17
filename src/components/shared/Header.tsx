import { sanityFetch } from '@/sanity/lib/live';
import { HEADER_QUERY } from '@/sanity/lib/queries';
import { clsx, twMerge } from 'cn';
import type React from 'react';
import { DesktopNav, MobileNav } from './MainNav';
import type { HEADER_QUERY_RESULT } from '@/sanity/lib/types';

type HeaderProps = {
  className?: string;
};

export const Header = async ({
  className,
}: HeaderProps): Promise<React.JSX.Element | null> => {
  const { data: navLinks } = await sanityFetch({
    query: HEADER_QUERY,
    stega: false,
    perspective: 'published',
  });

  if (!navLinks) return null;

  const { navLinks: menuLinks } = navLinks;

  return (
    <header
      className={twMerge(
        clsx(
          'primary-shadow mx-auto my-3 max-w-7xl rounded-lg border p-4 max-md:mx-2 md:my-6',
          className,
        ),
      )}
    >
      <DesktopNav
        menuLinks={menuLinks as NonNullable<HEADER_QUERY_RESULT>['navLinks']}
        className="hidden md:flex"
      />

      <MobileNav
        menuLinks={menuLinks as NonNullable<HEADER_QUERY_RESULT>['navLinks']}
        className="flex md:hidden"
      />
    </header>
  );
};
