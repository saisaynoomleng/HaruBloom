'use client';

import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { Button } from '@/components/ui/button';
import type { FAQS_PAGE_QUERY_RESULT } from '@/sanity/lib/types';
import { clsx } from 'cn';
import { useState } from 'react';

type FAQsTabsProps = {
  className?: string;
  faqs: NonNullable<FAQS_PAGE_QUERY_RESULT>['faqs'];
};

export const FAQsTabs = ({ className, faqs }: FAQsTabsProps) => {
  const [currentTab, setCurrentTab] = useState<number>(0);

  if (!faqs) return null;

  const currentFAQ = faqs[currentTab];

  return (
    <div className="grid gap-6 md:grid-cols-[400px_1fr]">
      <div className="flex flex-col gap-y-2">
        {faqs.map((faq, i) => (
          <Button
            key={i}
            onClick={() => setCurrentTab(i)}
            variant="outline"
            className={clsx(currentTab === i && 'bg-primary accent-shadow')}
          >
            {faq.name}
          </Button>
        ))}
      </div>

      <FAQAccordion faq={currentFAQ} />
    </div>
  );
};
