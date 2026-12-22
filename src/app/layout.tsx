import type { Metadata } from 'next';
import {
  Archivo,
  Noto_Serif_Myanmar,
  Patrick_Hand,
  Patrick_Hand_SC,
} from 'next/font/google';
import './globals.css';
import { Toaster } from 'sonner';
import { cn } from '@/lib/utils';
import { SanityLive } from '@/sanity/lib/live';
import { TooltipProvider } from '@/components/ui/tooltip';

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

const myanmar_font = Noto_Serif_Myanmar({
  subsets: ['myanmar'],
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-myanmar',
});

export const metadata: Metadata = {
  title: {
    template: '%s | HaruBloom',
    default: 'HaruBloom: Learn English with Haru, your AI Tutor',
  },
  description:
    'Practice English by chatting with Haru, your AI tutor. Get instant corrections and explanations in English or Burmese, for every level from A1 to C2.',
  openGraph: {
    images: ['./bloom.svg'],
  },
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
        myanmar_font.variable,
        'antialiased',
      )}
      data-scroll-behavior="smooth"
    >
      <body>
        <TooltipProvider>{children}</TooltipProvider>

        <SanityLive />
        <Toaster richColors closeButton position="top-center" duration={3000} />
      </body>
    </html>
  );
}
