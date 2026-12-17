'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type React from 'react';
import { AiOutlineTags } from 'react-icons/ai';
import { BsCardText, BsChatLeftHeart, BsChatLeftQuote } from 'react-icons/bs';
import { CiViewList } from 'react-icons/ci';
import { FaRegUserCircle } from 'react-icons/fa';
import { GoTasklist } from 'react-icons/go';
import { HiOutlineDocumentCurrencyDollar } from 'react-icons/hi2';
import { IoCashOutline, IoTrophyOutline } from 'react-icons/io5';
import { LuChartColumnStacked } from 'react-icons/lu';
import { MdOutlineDashboard, MdOutlineTextIncrease } from 'react-icons/md';
import { TbCards } from 'react-icons/tb';
import { VscChatSparkleError } from 'react-icons/vsc';
import { SignOutButton } from '../shared/SignOutButton';
import { useUserSessionContext } from '../UserSessionContextProvider';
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

type SidebarLinkProps = {
  label: string;
  href: string;
  icon: React.ReactNode;
};

const PERSONAL_LINKS: SidebarLinkProps[] = [
  {
    label: 'Dashboard',
    href: '/user',
    icon: <MdOutlineDashboard aria-hidden />,
  },
  {
    label: 'Profile',
    href: '/user/profile',
    icon: <FaRegUserCircle aria-hidden />,
  },
  {
    label: 'Bloom Tags',
    href: '/user/bloomtags',
    icon: <AiOutlineTags aria-hidden />,
  },
  {
    label: 'Flashcards',
    href: '/user/flashcards',
    icon: <TbCards aria-hidden />,
  },
  {
    label: 'Chat Histories',
    href: '/user/chat-histories',
    icon: <CiViewList aria-hidden />,
  },
  {
    label: 'Summaries',
    href: '/user/summaries',
    icon: <BsCardText aria-hidden />,
  },
  {
    label: 'Badges',
    href: '/user/badges',
    icon: <IoTrophyOutline aria-hidden />,
  },
  {
    label: 'Bloomlist',
    href: '/user/bloomlist',
    icon: <GoTasklist aria-hidden />,
  },
  {
    label: 'Vocab Lab',
    href: '/user/vocab-lab',
    icon: <MdOutlineTextIncrease aria-hidden />,
  },
];

const FINANCIAL_LINKS: SidebarLinkProps[] = [
  {
    label: 'Usage',
    href: '/user/usage',
    icon: <LuChartColumnStacked aria-hidden />,
  },
  {
    label: 'Payment Histories',
    href: '/user/payment-histories',
    icon: <HiOutlineDocumentCurrencyDollar aria-hidden />,
  },
  {
    label: 'Subscription',
    href: '/user/subscription',
    icon: <IoCashOutline aria-hidden />,
  },
];

const SUPPORT_LINKS: SidebarLinkProps[] = [
  {
    label: 'Testimonial',
    href: '/user/testimonial',
    icon: <BsChatLeftQuote aria-hidden />,
  },
  {
    label: 'Feature Requests',
    href: '/user/feature-requests',
    icon: <BsChatLeftHeart aria-hidden />,
  },
  {
    label: 'Report Issues',
    href: '/user/report-issues',
    icon: <VscChatSparkleError aria-hidden />,
  },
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
            <div className="accent-shadow mx-auto h-18.75 w-18.75 rounded-full border-3">
              <Image
                src={userImageUrl}
                alt="user profile photo"
                width={75}
                height={75}
                className="mx-auto aspect-square min-w-full rounded-full"
                loading="lazy"
                unoptimized={isPlacehold}
              />
            </div>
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
                  <Link href={link.href}>
                    <span>{link.icon}</span>
                    <span>{link.label}</span>
                  </Link>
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
                <SidebarMenuButton
                  asChild
                  isActive={pathname === link.href}
                  onClick={() => setOpenMobile(false)}
                >
                  <Link href={link.href}>
                    <span>{link.icon}</span>
                    <span>{link.label}</span>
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
                  <Link href={link.href}>
                    <span>{link.icon}</span>
                    <span>{link.label}</span>
                  </Link>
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
