import type { ALL_FAQS_QUERY_RESULT } from '@/sanity/lib/types';
import { clsx, twMerge } from 'cn';
import type React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../ui/accordion';

type FAQAccordion = {
  className?: string;
  faq: NonNullable<ALL_FAQS_QUERY_RESULT>[number];
  hasTitle?: boolean;
};

export const FAQAccordion = ({
  className,
  faq,
  hasTitle = true,
}: FAQAccordion): React.JSX.Element | null => {
  if (!faq) return null;

  const { name, faqs } = faq;

  return (
    <div className={twMerge(clsx('space-y-4', className))}>
      {hasTitle && <p className="font-header text-center font-bold">{name}</p>}

      <Accordion type="single" collapsible>
        {faqs?.map((faq) => (
          <AccordionItem key={faq._key} value={faq._key}>
            <AccordionTrigger>{faq.question}</AccordionTrigger>
            <AccordionContent>{faq.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
};
