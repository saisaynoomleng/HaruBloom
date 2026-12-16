'use client';

import { clsx, cn } from 'cn';
import { useState } from 'react';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { Button } from '@/components/ui/button';
import type { FAQS_PAGE_QUERY_RESULT } from '@/sanity/lib/types';

type FAQsTabsProps = {
  className?: string;
  faqs: NonNullable<FAQS_PAGE_QUERY_RESULT>['faqs'];
};

export const FAQsTabs = ({ className, faqs }: FAQsTabsProps) => {
  const [currentTab, setCurrentTab] = useState<number>(0);

  if (!faqs) return null;

  const currentFAQ = faqs[currentTab];

  return (
    <div className={cn('grid gap-6 md:grid-cols-[400px_1fr]', className)}>
      <div className="flex flex-col gap-y-2">
        {faqs.map((faq, i) => (
          <Button
            key={faq._id}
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
