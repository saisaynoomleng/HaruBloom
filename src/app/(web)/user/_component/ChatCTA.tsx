import { cn } from 'cn';
import Link from 'next/link';
import type React from 'react';
import { IoChatbubblesOutline } from 'react-icons/io5';
import { LuBookOpenCheck } from 'react-icons/lu';
import { MdQuiz } from 'react-icons/md';
import { PiUserSoundFill } from 'react-icons/pi';
import { SectionTitle } from '@/components/shared/SectionTitle';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

const CTA_LISTS = [
  {
    label: 'Chat with Haru',
    icon: <IoChatbubblesOutline aria-hidden />,
    desc: 'Practice English in a new Chat',
    href: '/chat',
  },
  {
    label: "Take this week's quiz",
    icon: <MdQuiz aria-hidden />,
    desc: "A quick quiz to test what you've learned once a week.",
    href: '/weekly-quiz',
  },
  {
    label: 'Check my level',
    icon: <LuBookOpenCheck aria-hidden />,
    desc: 'Find out where you are once a month.',
    href: '/placement-test',
  },
  {
    label: 'Simulate a role play',
    icon: <PiUserSoundFill aria-hidden />,
    desc: 'Practice a day-to-day real world conversation with your favorite topic.',
    href: '/role-play',
  },
];

const ChatCTA = ({ className }: { className?: string }): React.JSX.Element => {
  return (
    <Card className={cn('dashboard-section', className)}>
      <CardHeader>
        <CardTitle>
          <SectionTitle as="h2" className="capitalize">
            What would you like to learn today?
          </SectionTitle>
        </CardTitle>
        <CardDescription>
          <p>
            Pick one and jumpp right in. Even 10 minutes a day helps you bloom.
          </p>
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          {CTA_LISTS.map((list) => (
            <Link
              href={list.href}
              key={list.label}
              className="hover:accent-shadow primary-shadow flex flex-col items-center justify-center gap-y-2 rounded-lg border py-4"
            >
              <p className="text-fs-500 flex items-center gap-x-2 capitalize">
                <span>{list.icon}</span>
                <span>{list.label}</span>
              </p>
              <p>{list.desc}</p>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default ChatCTA;
