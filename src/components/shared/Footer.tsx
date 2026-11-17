import { sanityFetch } from '@/sanity/lib/live';
import { FOOTER_QUERY } from '@/sanity/lib/queries';
import { clsx, twMerge } from 'cn';
import type React from 'react';
import { Logo } from './Logo';
import Link from 'next/link';

type FooterProps = {
  className?: string;
};

export const Footer = async ({
  className,
}: FooterProps): Promise<React.JSX.Element | null> => {
  const { data: footer } = await sanityFetch({
    query: FOOTER_QUERY,
    stega: false,
    perspective: 'published',
  });

  if (!footer) return null;

  const { footerText, socialLinks, columns } = footer;

  return (
    <footer
      className={twMerge(
        clsx(
          'bg-brand-neutral-800 text-background py-4 max-md:px-2 md:py-6',
          className,
        ),
      )}
    >
      <div className="mx-auto max-w-7xl space-y-4 md:space-y-6">
        <div className="flex flex-col gap-y-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-1 flex-col gap-y-2 md:gap-y-4">
            <Logo secondary className="hidden md:block" />
            <Logo secondary className="block md:hidden" size="sm" />

            <p>{footerText}</p>
          </div>

          <div className="flex-1">Newsletter</div>
        </div>

        <div className="grid gap-y-4 md:grid-cols-2 md:gap-x-6 lg:grid-cols-4">
          {columns?.map((column) => (
            <div key={column._key} className="flex flex-col gap-y-4">
              <p className="font-header! text-fs-500 text-primary font-semibold">
                {column.title}
              </p>

              <ul className="flex flex-col gap-y-2">
                {column.links?.map((link) => (
                  <li key={link._key}>
                    <Link href={link.href as string} className="block w-full">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-y-2 md:flex-row md:items-center md:justify-between">
          <p>
            copyright&copy; HaruBloom {new Date().getFullYear()}. All rights
            reserved.
          </p>
          <p>proudly made by sai say noom leng</p>
        </div>
      </div>
    </footer>
  );
};
