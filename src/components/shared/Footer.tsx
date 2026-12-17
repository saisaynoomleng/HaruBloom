import { clsx, twMerge } from 'cn';
import Link from 'next/link';
import type React from 'react';
import { handleAdjustCookieConsent } from '@/actions/handleConsentCookie';
import { createNewsletter } from '@/actions/marketing/newsletters.action';
import { sanityFetch } from '@/sanity/lib/live';
import { FOOTER_QUERY } from '@/sanity/lib/queries';
import { NewsletterForm } from '../forms/NewsletterForm';
import { Button } from '../ui/button';
import { Logo } from './Logo';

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
          'bg-brand-neutral-800 text-background px-2 py-4 md:py-6 lg:px-0',
          className,
        ),
      )}
    >
      <div className="mx-auto max-w-7xl space-y-4 md:space-y-6">
        <div className="flex flex-col gap-y-4 md:flex-row md:justify-between">
          <div className="flex flex-1 flex-col gap-y-2 md:gap-y-4">
            <Logo secondary />

            <p>{footerText}</p>

            {socialLinks &&
              socialLinks.map((link) => (
                <Link href={link.url as string} target="_blank" rel="nofollow">
                  {link.platform}
                </Link>
              ))}
          </div>

          <NewsletterForm
            action={createNewsletter}
            className="bg-background text-foreground flex-1"
          />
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
                    <Link
                      href={link.href as string}
                      className="hover:text-primary block w-fit"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <form action={handleAdjustCookieConsent}>
          <Button size={'xs'}>Cookie consent setting</Button>
        </form>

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
