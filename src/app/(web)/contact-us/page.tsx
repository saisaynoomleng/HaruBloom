import { handleContactUsForm } from '@/actions/handleContactUsForm';
import { ContactUsForm } from '@/components/forms/ContactUsForm';
import { Bounded } from '@/components/shared/Bounded';
import { SectionTitle } from '@/components/shared/SectionTitle';
import { sanityFetch } from '@/sanity/lib/live';
import { CONTACT_US_PAGE_QUERY } from '@/sanity/lib/queries';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export async function generateMetadata(): Promise<Metadata> {
  const { data: seo } = await sanityFetch({
    query: CONTACT_US_PAGE_QUERY,
    stega: false,
    perspective: 'published',
  });

  return {
    title: seo?.seoTitle ?? '',
    description: seo?.seoDescription ?? '',
  };
}

const ContactUsPage = () => {
  return (
    <Bounded
      as={'main'}
      size="md"
      isCentered
      spacing="lg"
      className="grid gap-6 md:grid-cols-2"
    >
      <div className="col-span-full space-y-2">
        <SectionTitle as="h1" size="lg">
          Get in touch
        </SectionTitle>
        <p>
          Have a question, feedback, or an idea to make HaruBloom better?
          We&apos;d love to hear from you.
        </p>
      </div>

      <ContactUsForm action={handleContactUsForm} />

      <div className="flex flex-col gap-y-4 md:gap-y-6">
        <div className="space-y-2">
          <p className="text-fs-500">Other way to reach us!</p>
          <Link
            href="mailto:saileng9723@gmail.com"
            className="text-accent block"
          >
            saileng9723@gmail.com
          </Link>
          <p>We usually reply within 5 business days.</p>
          <p>
            Looking for quick answers? Visit our{' '}
            <Link
              href="/faqs"
              className="text-accent underline underline-offset-2"
            >
              FAQs
            </Link>
          </p>
        </div>

        <div className="overflow-hidden">
          <Image
            src={'/contact-us.svg'}
            alt="two people talking to each other"
            width={800}
            height={800}
            className="mx-auto min-w-full"
            loading="lazy"
          />
        </div>
      </div>
    </Bounded>
  );
};

export default ContactUsPage;
