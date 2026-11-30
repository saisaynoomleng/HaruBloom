import type React from 'react';
import { Bounded } from '../shared/Bounded';
import { SectionTitle } from '../shared/SectionTitle';
import Image from 'next/image';
import { IoIosStar } from 'react-icons/io';
import { FaRegChartBar } from 'react-icons/fa';
import { GoCreditCard } from 'react-icons/go';
import { LuClock } from 'react-icons/lu';
import { BsChatLeftText } from 'react-icons/bs';
import { CiTextAlignJustify } from 'react-icons/ci';
import { AnimateSlideIn, AnimateSlideInGroup } from '../animations';

type UserFeatures = {
  icon: React.ReactNode;
  body: string;
};

const USER_FEATURES: UserFeatures[] = [
  {
    icon: <IoIosStar aria-hidden />,
    body: 'XP & Levels — Earn XP with every practice session and level up as you improve.',
  },
  {
    icon: <FaRegChartBar aria-hidden />,
    body: 'Daily Streaks — Track your daily practice and keep your learning streak alive.',
  },
  {
    icon: <GoCreditCard aria-hidden />,
    body: 'Flashcards — Save useful words and phrases to review and remember later.',
  },
  {
    icon: <LuClock aria-hidden />,
    body: 'Daily Reminders — Set email reminders at your preferred time to stay consistent.',
  },
  {
    icon: <BsChatLeftText aria-hidden />,
    body: 'Saved Conversations — Revisit your previous conversations whenever you need them. ',
  },
  {
    icon: <CiTextAlignJustify aria-hidden />,
    body: 'Session Summaries — Generate quick summaries with key vocabulary, grammar corrections, and takeaways.',
  },
];

export const HomeUserFeatures = (): React.JSX.Element => {
  return (
    <Bounded className="max-md:px-0" spacing="md">
      <AnimateSlideInGroup direction="top" className="space-y-4 text-center">
        <SectionTitle as="h2" size="md">
          Your progress in one place
        </SectionTitle>
        <p>
          Turn everyday practice into lasting progress. Build better habits,
          remember what you learn, and see how far you've come.
        </p>
      </AnimateSlideInGroup>

      <div className="flex flex-col gap-y-4 md:flex-row md:items-center md:justify-around md:gap-x-6">
        <AnimateSlideIn direction="left" className="flex-1 overflow-hidden">
          <Image
            src={'/home-page/girl-chatting.svg'}
            alt="girl chatting on a phone"
            width={600}
            height={600}
            className="mx-auto min-w-full"
          />
        </AnimateSlideIn>

        <AnimateSlideInGroup
          direction="top"
          className="flex-1 space-y-2 self-center"
        >
          {USER_FEATURES.map((f, i) => (
            <div key={i} className="flex items-center gap-x-4">
              <span className="accent-shadow rounded-sm border p-1">
                {f.icon}
              </span>
              <span>{f.body}</span>
            </div>
          ))}
        </AnimateSlideInGroup>
      </div>
    </Bounded>
  );
};
