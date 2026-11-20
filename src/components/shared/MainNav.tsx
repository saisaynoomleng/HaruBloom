'use client';

import type { HEADER_QUERY_RESULT } from '@/sanity/lib/types';
import { clsx, twMerge } from 'cn';
import Link from 'next/link';
import type React from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import { IoIosArrowDropdown } from 'react-icons/io';
import { useState } from 'react';
import { Logo } from './Logo';
import { Separator } from '../ui/separator';
import { Button } from '../ui/button';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { authClient } from '@/lib/auth-client';
import { UserProfileButton } from './UserProfileButton';

type MainNavProps = {
  className?: string;
  menuLinks: NonNullable<HEADER_QUERY_RESULT>['navLinks'];
};

export const DesktopNav = ({
  className,
  menuLinks,
}: MainNavProps): React.JSX.Element | null => {
  const [open, setOpen] = useState<boolean>(false);
  const pathname = usePathname();
  const { data: session } = authClient.useSession();

  if (!menuLinks) return null;

  return (
    <div
      className={twMerge(
        clsx('text-fs-500 flex items-center justify-between', className),
      )}
    >
      <nav
        role="navigation"
        aria-label="Main Menu"
        className={twMerge(clsx('flex gap-x-4'))}
      >
        {menuLinks.map((menuLink) => {
          const isDropdown = menuLink._type === ('dropdown' as unknown);

          if (isDropdown) {
            return (
              <DropdownMenu
                key={menuLink._key}
                open={open}
                onOpenChange={(open) => setOpen(!!open)}
              >
                <DropdownMenuTrigger className="flex items-center gap-x-1">
                  <span>{menuLink.title}</span>
                  <span>
                    <IoIosArrowDropdown />
                  </span>
                </DropdownMenuTrigger>

                <DropdownMenuContent>
                  {menuLink.links?.map((link) => (
                    <DropdownMenuItem key={link._key}>
                      <Link
                        href={link.href as string}
                        className={clsx(
                          'text-fs-500 block w-full',
                          pathname === link.href && 'text-brand-accent',
                        )}
                        onClick={() => setOpen(false)}
                      >
                        {link.label}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            );
          }

          return (
            <Link
              href={menuLink.href as string}
              key={menuLink._key}
              className={clsx(
                pathname === menuLink.href && 'text-brand-accent',
              )}
            >
              {menuLink.label}
            </Link>
          );
        })}
      </nav>

      <Logo />

      <div className="flex items-center gap-x-4">
        {session?.user ? (
          <UserProfileButton />
        ) : (
          <Link href="/sign-in">Sign In</Link>
        )}
        <Separator orientation="vertical" />
        <Button asChild>
          <Link href="/chat">Bloom Now!</Link>
        </Button>
      </div>
    </div>
  );
};

export const MobileNav = ({
  className,
  menuLinks,
}: MainNavProps): React.JSX.Element | null => {
  const pathname = usePathname();
  const [open, setOpen] = useState<boolean>(false);
  const { data: session } = authClient.useSession();

  if (!menuLinks) return null;

  return (
    <div
      className={twMerge(clsx('flex items-center justify-between', className))}
    >
      <nav
        className="flex items-center gap-x-1"
        role="navigation"
        aria-label="Main Menu"
      >
        <DropdownMenu open={open} onOpenChange={(open) => setOpen(!!open)}>
          <DropdownMenuTrigger aria-label="Toggle main menu">
            <Image
              src="/hamburger.svg"
              alt="main menu icon"
              width={20}
              height={20}
              loading="lazy"
            />
          </DropdownMenuTrigger>

          <DropdownMenuContent>
            {menuLinks.map((menuLink) => {
              const isDropdown = menuLink._type === ('dropdown' as unknown);

              if (isDropdown) {
                return (
                  <DropdownMenuSub key={menuLink._key}>
                    <DropdownMenuSubTrigger>
                      <span className="text-fs-500">{menuLink.title}</span>
                    </DropdownMenuSubTrigger>

                    <DropdownMenuSubContent>
                      {menuLink.links?.map((link) => (
                        <DropdownMenuItem key={link._key}>
                          <Link
                            href={link.href as string}
                            className={clsx(
                              'text-fs-500 block w-full',
                              pathname === menuLink.href && 'text-accent',
                            )}
                            onClick={() => setOpen(false)}
                          >
                            {link.label}
                          </Link>
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuSubContent>
                  </DropdownMenuSub>
                );
              }

              return (
                <DropdownMenuItem key={menuLink._key}>
                  <Link
                    href={menuLink.href as string}
                    className={clsx(
                      'text-fs-500 block w-full',
                      pathname === menuLink.href && 'text-accent',
                    )}
                    onClick={() => setOpen(false)}
                  >
                    {menuLink.label}
                  </Link>
                </DropdownMenuItem>
              );
            })}
          </DropdownMenuContent>
        </DropdownMenu>

        <Logo size="sm" />
      </nav>

      <div className="flex items-center gap-x-1">
        {session?.user ? (
          <UserProfileButton />
        ) : (
          <Link href="/sign-in">Sign In</Link>
        )}
        <Separator orientation="vertical" />
        <Button asChild size={'xs'}>
          <Link href="/chat">Bloom Now!</Link>
        </Button>
      </div>
    </div>
  );
};
