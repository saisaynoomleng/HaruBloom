import { notFound } from 'next/navigation';
import { createContactUs } from '@/actions/marketing/contact-us.action';
import { AnimateSlideIn } from '@/components/animations';
import { ContactUsForm } from '@/components/forms/ContactUsForm';
import { HomeFAQs } from '@/components/home-sections/FAQs';
import { HomeFeatures } from '@/components/home-sections/Features';
import { HomeHero } from '@/components/home-sections/Hero';
import { HomeLanguageBanner } from '@/components/home-sections/LanguageBanner';
import { HomeMarketingText } from '@/components/home-sections/MarketingText';
// import { HomePricing } from '@/components/home-sections/Pricing';
import { HomeSetupStep } from '@/components/home-sections/SetupStep';
import { HomeUserFeatures } from '@/components/home-sections/UserFeatures';
import { Bounded } from '@/components/shared/Bounded';
import { sanityFetch } from '@/sanity/lib/live';
import { HOME_PAGE_QUERY } from '@/sanity/lib/queries';

export default async function Home() {
  const { data } = await sanityFetch({
    query: HOME_PAGE_QUERY,
    stega: false,
    perspective: 'published',
  });

  if (!data) return notFound();

  const { step, faqs } = data;

  return (
    <Bounded as="main" isCentered size="md" spacing="lg">
      <HomeHero />
      <HomeLanguageBanner />
      <HomeMarketingText />
      <HomeSetupStep step={step} />
      <HomeFeatures />
      <HomeUserFeatures />
      {/* add pricing in v2 */}
      {/* <HomePricing pricing={pricing} /> */}
      <HomeFAQs faqs={faqs} />

      <AnimateSlideIn direction="bottom">
        <ContactUsForm action={createContactUs} />
      </AnimateSlideIn>
    </Bounded>
  );
}
