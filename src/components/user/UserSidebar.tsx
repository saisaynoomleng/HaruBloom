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
  SidebarMenuBadge,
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
  { label: 'Flashcards', href: '/user/flashcards' },
  { label: 'Chat Histories', href: '/user/chat-histories' },
  { label: 'Badges', href: '/user/badges' },
  { label: 'Learning Goals', href: '/user/learning-goals' },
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
  const { open, isMobile } = useSidebar();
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
      className="accent-shadow rounded-lg border-2"
    >
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <Image
              src={userImageUrl}
              alt="user profile photo"
              width={75}
              height={75}
              className="rounded-full"
              loading="lazy"
              unoptimized={isPlacehold}
            />
            <SidebarMenuBadge className="overflow-hidde">24</SidebarMenuBadge>
          </SidebarMenuItem>

          <div className="flex flex-col gap-y-2">
            <p>{user?.username}</p>
            <p>{user.email}</p>
          </div>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Personal</SidebarGroupLabel>
          <SidebarMenu>
            {PERSONAL_LINKS.map((link) => (
              <SidebarMenuItem key={link.label}>
                <SidebarMenuButton asChild isActive={pathname === link.href}>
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
                  <Link href={link.href}>{link.label}</Link>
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
                <SidebarMenuButton asChild isActive={pathname === link.href}>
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
