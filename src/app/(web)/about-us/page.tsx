import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type React from 'react';
import { createContactUs } from '@/actions/marketing/contacts.action';
import { ContactUsForm } from '@/components/forms/ContactUsForm';
import { Bounded } from '@/components/shared/Bounded';
import { SectionTitle } from '@/components/shared/SectionTitle';
import { sanityFetch } from '@/sanity/lib/live';
import { ABOUT_PAGE_QUERY } from '@/sanity/lib/queries';
import { Features } from './_sections/Features';
import { Hero } from './_sections/Hero';
import { IoMdHeart } from 'react-icons/io';

const getData = async () => {
  const { data } = await sanityFetch({
    query: ABOUT_PAGE_QUERY,
    stega: false,
    perspective: 'published',
  });

  return data;
};

export async function generateMetadata(): Promise<Metadata> {
  const data = await getData();

  return {
    title: data.seo?.title ?? '',
    description: data.seo?.description ?? '',
  };
}

const AboutUsPage = async (): Promise<React.JSX.Element> => {
  const data = await getData();

  if (!data.page) return notFound();

  const { page } = data;

  return (
    <Bounded as="main" isCentered size="md" spacing="lg">
      <Hero />

      <Features page={page} />

      <div
        className="mx-auto flex max-w-[90%] flex-col items-center justify-center gap-y-4 text-center md:max-w-[50%] md:gap-y-6"
        id="story"
      >
        <SectionTitle as="h2">
          Why
          <span className="text-accent"> HaruBloom</span>?
        </SectionTitle>

        <p>
          HaruBloom is named after Haru, a dentist who wanted to improve her
          English. Watching her practice, the idea became clear: learners need a
          patient tutor that&apos;s always there, explains things in a language
          they&apos;re comfortable with, and lets them make mistakes without
          feeling embarrassed. Then we asked, why stop at one person? Now
          HaruBloom is for every Burmese speaker who wants to speak English with
          confidence.
        </p>

        <p>
          <span className="text-accent">“What does Bloom mean?” </span>
          Like a seed becoming a flower, every learner grows. A beginner today
          can be fluent tomorrow. Bloom is that journey, from your first words
          to confident English.
        </p>
      </div>

      <div className="mx-auto flex max-w-[70%] flex-col items-center justify-center gap-y-4 text-center md:max-w-[50%] md:gap-y-6">
        <SectionTitle as="h2" className="capitalize">
          Built By One Person, for many
        </SectionTitle>

        <p>
          Sai Say Noom Leng is an AI & DevOps Engineer who built
          <span className="text-accent"> HaruBloom </span>
          on his own. It started with a simple wish: to help someone he cares
          the most about
          <span className="text-accent"> &hearts;Haru&hearts; </span>
          learn English with less stress. It&apos;s grown into an app for every
          Burmese learner who wants the same thing.
        </p>
      </div>

      <ContactUsForm action={createContactUs} />
    </Bounded>
  );
};

export default AboutUsPage;
