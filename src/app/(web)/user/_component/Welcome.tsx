'use client';

import { SectionTitle } from '@/components/shared/SectionTitle';
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { toTitleCase } from '@/lib/formatter';
import { cn } from 'cn';
import { useEffect, useState } from 'react';

type Quote = {
  title: string;
  author: string;
};

const QUOTES: Quote[] = [
  {
    title: 'Making mistakes simply means you are learning faster.',
    author: 'Weston H. Agor',
  },
  {
    title: 'Any fool can know. The point is to understand.',
    author: 'Albert Einstein',
  },
  {
    title:
      'Develop a passion for learning. If you do, you will never cease to grow.',
    author: ' Anthony J. D’Angelo',
  },
  {
    title:
      'You don’t learn to walk by following rules. You learn by doing, and by falling over.',
    author: ' Richard Branson',
  },
  {
    title: 'Learning is a treasure that will follow its owner everywhere.',
    author: 'Chinese Proverb',
  },
  {
    title:
      'The beautiful thing about learning is nobody can take it away from you.',
    author: 'B.B. King',
  },
  {
    title:
      'Live as if you were to die tomorrow. Learn as if you were to live forever.',
    author: 'Mahatma Gandhi',
  },
  {
    title:
      'Always walk through life as if you have something new to learn and you will.',
    author: 'Vernon Howard',
  },
  {
    title: 'Life is the art of drawing without an eraser.',
    author: 'John Gardner',
  },
  {
    title: 'A man may learn wisdom even from a foe.',
    author: 'Aristophanes',
  },
];

type WelcomeProps = {
  className?: string;
  username: string;
};

export const DashboardWelcome = ({ username, className }: WelcomeProps) => {
  const [currentQuote, setCurrentQuote] = useState<number>(0);

  const getRandomQuote = (previousIndex: number) => {
    if (QUOTES.length <= 1) return 0;

    let nextIndex = previousIndex;

    while (nextIndex === previousIndex) {
      nextIndex = Math.floor(Math.random() * QUOTES.length);
    }

    return nextIndex;
  };

  useEffect(() => {
    const timeout = setTimeout(() => {
      setCurrentQuote((previous) => getRandomQuote(previous));
    }, 5000);

    return () => clearTimeout(timeout);
  }, [currentQuote]);

  return (
    <Card className={cn('dashboard-section', className)}>
      <CardHeader>
        <CardTitle className="capitalize">
          <SectionTitle as="h2" size="sm">
            Welcome back {toTitleCase(username)}!
          </SectionTitle>
        </CardTitle>
        <CardDescription>
          <p>
            <span className="font-medium">{QUOTES[currentQuote].title}</span> —
            <span className="italic">{QUOTES[currentQuote].author}</span>
          </p>
        </CardDescription>
      </CardHeader>
    </Card>
  );
};
