import type React from 'react';
import type { HOME_PAGE_QUERY_RESULT } from '@/sanity/lib/types';
import { AnimateSlideIn } from '../animations';
import { Bounded } from '../shared/Bounded';
import { FAQAccordion } from '../shared/FAQAccordion';
import { SectionTitle } from '../shared/SectionTitle';

type HomeFAQsProps = {
  faqs: NonNullable<HOME_PAGE_QUERY_RESULT>['faqs'];
};

export const HomeFAQs = ({ faqs }: HomeFAQsProps): React.JSX.Element | null => {
  if (!faqs) return null;

  return (
    <Bounded className="max-md:px-0" spacing="md">
      <AnimateSlideIn direction="top">
        <SectionTitle as="h2" size="md" className="text-center">
          Frequently Asked Questions
        </SectionTitle>
      </AnimateSlideIn>

      <AnimateSlideIn direction="bottom">
        <FAQAccordion faq={faqs} className="mx-auto max-w-150" />
      </AnimateSlideIn>
    </Bounded>
  );
};
