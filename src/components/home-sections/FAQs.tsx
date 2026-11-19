import type { HOME_PAGE_QUERY_RESULT } from '@/sanity/lib/types';
import type React from 'react';
import { Bounded } from '../shared/Bounded';
import { SectionTitle } from '../shared/SectionTitle';
import { FAQAccordion } from '../shared/FAQAccordion';

type HomeFAQsProps = {
  faqs: NonNullable<HOME_PAGE_QUERY_RESULT>['faqs'];
};

export const HomeFAQs = ({ faqs }: HomeFAQsProps): React.JSX.Element | null => {
  if (!faqs) return null;

  return (
    <Bounded className="max-md:px-0" spacing="md">
      <SectionTitle as="h2" size="md" className="text-center">
        Frequently Asked Questions
      </SectionTitle>

      <FAQAccordion faq={faqs} className="mx-auto max-w-150" hasTitle={false} />
    </Bounded>
  );
};
