import type { Metadata } from 'next';
import { Archivo, Patrick_Hand, Patrick_Hand_SC } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';
import { SanityLive } from '@/sanity/lib/live';
import { Toaster } from 'sonner';
import { Header } from '@/components/shared/Header';

const archivo = Archivo({
  subsets: ['latin'],
  variable: '--font-header',
});

const patrick_hand = Patrick_Hand({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-body',
});

const partick_hand_sc = Patrick_Hand_SC({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-body-cap',
});

export const metadata: Metadata = {
  title: {
    template: '%s | HaruBloom',
    default: 'HaruBloom: Learn English with Your AI Tutor',
  },
  description:
    'Practice English by chatting with Haru, your AI tutor. Get instant corrections and explanations in English or Burmese, for every level from A1 to C2.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={cn(
        'h-full',
        archivo.variable,
        patrick_hand.variable,
        partick_hand_sc.variable,
        'antialiased',
      )}
      data-scroll-behavior="smooth"
    >
      <body>
        {children}

        <SanityLive />
        <Toaster richColors closeButton position="top-center" duration={3000} />
      </body>
    </html>
  );
}
