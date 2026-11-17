import { CookieBanner } from '@/components/shared/CookieBanner';
import { Footer } from '@/components/shared/Footer';
import { Header } from '@/components/shared/Header';
import { cookies } from 'next/headers';

export const WebLayout = async ({ children }: LayoutProps<'/'>) => {
  const cookieHeader = await cookies();
  const consent = cookieHeader.get('cookieConsent')?.value;
  const hasConsent = Boolean(consent);

  return (
    <main className="relative">
      <Header />
      {children}
      <Footer />

      {!hasConsent && <CookieBanner />}
    </main>
  );
};

export default WebLayout;
