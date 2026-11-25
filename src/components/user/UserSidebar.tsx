'use client';

import type React from 'react';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '../ui/sidebar';
import { useUserSessionContext } from '../UserSessionContextProvider';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SignOutButton } from '../shared/SignOutButton';

type SidebarLinkProps = {
  label: string;
  href: string;
};

const PERSONAL_LINKS: SidebarLinkProps[] = [
  { label: 'Dashboard', href: '/user' },
  { label: 'Profile', href: '/user/profile' },
  { label: 'Flashcards', href: '/user/flashcards' },
  { label: 'Chat Histories', href: '/user/chat-histories' },
  { label: 'Summaries', href: '/user/session-summaries' },
  { label: 'Badges', href: '/user/badges' },
  { label: 'Bloomlist', href: '/user/bloomlist' },
];

const FINANCIAL_LINKS: SidebarLinkProps[] = [
  { label: 'Usage', href: '/user/usage' },
  { label: 'Payment Histories', href: '/user/payment-histories' },
  { label: 'Subscription', href: '/user/subscription' },
];

const SUPPORT_LINKS: SidebarLinkProps[] = [
  { label: 'Testimonial', href: '/user/testimonial' },
  { label: 'Feature Requests', href: '/user/feature-requests' },
  { label: 'Report Issues', href: '/user/report-issues' },
];

export const UserSidebar = (): React.JSX.Element | null => {
  const { setOpenMobile, isMobile } = useSidebar();
  const { session } = useUserSessionContext();
  const pathname = usePathname();

  if (!session) return null;

  const { user } = session;

  const userImageUrl = user.image
    ? user.image
    : `https://placehold.co/100?text=${user?.username?.charAt(0).toUpperCase()}`;

  const isPlacehold = userImageUrl.includes('placehold.co');

  return (
    <Sidebar
      variant="floating"
      collapsible={isMobile ? 'offcanvas' : 'none'}
      className="accent-shadow rounded-lg border-2 md:mr-6"
    >
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <Image
              src={userImageUrl}
              alt="user profile photo"
              width={75}
              height={75}
              className="mx-auto rounded-full"
              loading="lazy"
              unoptimized={isPlacehold}
            />
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Personal</SidebarGroupLabel>
          <SidebarMenu>
            {PERSONAL_LINKS.map((link) => (
              <SidebarMenuItem key={link.label}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === link.href}
                  onClick={() => setOpenMobile(false)}
                >
                  <Link href={link.href}>{link.label}</Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Financial</SidebarGroupLabel>
          <SidebarMenu>
            {FINANCIAL_LINKS.map((link) => (
              <SidebarMenuItem key={link.label}>
                <SidebarMenuButton asChild isActive={pathname === link.href}>
                  <Link href={link.href} onClick={() => setOpenMobile(false)}>
                    {link.label}
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Support</SidebarGroupLabel>
          <SidebarMenu>
            {SUPPORT_LINKS.map((link) => (
              <SidebarMenuItem key={link.label}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === link.href}
                  onClick={() => setOpenMobile(false)}
                >
                  <Link href={link.href}>{link.label}</Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <SignOutButton />
      </SidebarFooter>
    </Sidebar>
  );
};
